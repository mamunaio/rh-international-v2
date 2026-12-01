import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { format } from 'date-fns';
import connectToDatabase from '@/lib/db';
import Booking from '@/models/Booking';
import {
  escapeHtml,
  escapeHtmlMultiline,
  hasHeaderInjection,
  sanitizeHeader,
  isValidEmail,
  sanitizeUrl,
  isValidCalendarDate,
} from '@/lib/email-security';
import { checkRateLimit, getClientIp } from '@/lib/rate-limiter';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const bookingUnavailable = "Online booking is temporarily unavailable. Please contact our team to schedule.";

interface BookingRequestBody {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  phone?: unknown;
  website?: unknown;
  service?: unknown;
  expert?: unknown;
  date?: unknown;
  time?: unknown;
  message?: unknown;
}

export async function GET(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit('booking-get', clientIp, 30, 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfter),
          },
        }
      );
    }

    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    const expert = searchParams.get('expert');

    if (!date) {
      return NextResponse.json({ error: 'Date is required' }, { status: 400 });
    }

    const dateOnly = date.split('T')[0];
    if (!isValidCalendarDate(dateOnly)) {
      return NextResponse.json({ error: 'Invalid calendar date. Expected YYYY-MM-DD' }, { status: 400 });
    }

    await connectToDatabase();

    const filter: Record<string, string> = { date: dateOnly };
    if (expert && typeof expert === 'string' && expert.trim()) {
      filter.expert = expert.trim();
    }

    // Find all bookings for this date (and expert, if specified)
    const bookings = await Booking.find(filter).select('time -_id');
    const bookedSlots = bookings.map(b => b.time);

    return NextResponse.json({ bookedSlots });
  } catch (error: unknown) {
    console.error('Error fetching booked slots:', error);
    return NextResponse.json({ error: 'Failed to fetch booked slots' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit('booking-post', clientIp, 3, 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many booking requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(rateLimit.retryAfter),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body' },
        { status: 400 }
      );
    }

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    const data = body as BookingRequestBody;

    // Validate required fields and types
    if (
      typeof data.name !== 'string' ||
      typeof data.email !== 'string' ||
      typeof data.company !== 'string' ||
      typeof data.phone !== 'string' ||
      typeof data.service !== 'string' ||
      typeof data.date !== 'string' ||
      typeof data.time !== 'string'
    ) {
      return NextResponse.json(
        { success: false, error: 'Required fields are missing or invalid' },
        { status: 400 }
      );
    }

    const trimmedName = data.name.trim();
    const trimmedEmail = data.email.trim();
    const trimmedCompany = data.company.trim();
    const trimmedPhone = data.phone.trim();
    const trimmedService = data.service.trim();
    const trimmedTime = data.time.trim();
    const trimmedExpert = typeof data.expert === 'string' && data.expert.trim() ? data.expert.trim() : 'Any Available Expert';
    const trimmedWebsite = typeof data.website === 'string' ? data.website.trim() : '';
    const trimmedMessage = typeof data.message === 'string' ? data.message.trim() : '';

    if (!trimmedName || !trimmedEmail || !trimmedCompany || !trimmedPhone || !trimmedService || !trimmedTime) {
      return NextResponse.json(
        { success: false, error: 'Required fields must not be empty' },
        { status: 400 }
      );
    }

    // Length caps
    if (trimmedName.length > 200 || trimmedCompany.length > 200 || trimmedService.length > 200) {
      return NextResponse.json(
        { success: false, error: 'Field length exceeds maximum limit of 200 characters' },
        { status: 400 }
      );
    }

    if (trimmedPhone.length > 50) {
      return NextResponse.json(
        { success: false, error: 'Phone number exceeds maximum limit of 50 characters' },
        { status: 400 }
      );
    }

    if (trimmedWebsite.length > 500) {
      return NextResponse.json(
        { success: false, error: 'Website URL exceeds maximum limit of 500 characters' },
        { status: 400 }
      );
    }

    if (trimmedMessage.length > 5000) {
      return NextResponse.json(
        { success: false, error: 'Message exceeds maximum limit of 5000 characters' },
        { status: 400 }
      );
    }

    // Date validation
    const dateOnly = data.date.split('T')[0];
    if (!isValidCalendarDate(dateOnly)) {
      return NextResponse.json(
        { success: false, error: 'Invalid calendar date. Expected YYYY-MM-DD' },
        { status: 400 }
      );
    }

    const [year, month, day] = dateOnly.split('-').map(Number);
    const dateStr = format(new Date(year, month - 1, day), 'EEEE, MMMM do, yyyy');

    // Email validation
    if (!isValidEmail(trimmedEmail)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    // Header injection protection
    if (
      hasHeaderInjection(trimmedName) ||
      hasHeaderInjection(trimmedService) ||
      hasHeaderInjection(trimmedExpert)
    ) {
      return NextResponse.json(
        { success: false, error: 'Invalid characters detected in booking fields' },
        { status: 400 }
      );
    }

    // Validate SMTP configuration before proceeding to prevent unnotified bookings
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error('Booking email dispatch failed: SMTP configuration is missing or incomplete');
      return NextResponse.json(
        { success: false, error: bookingUnavailable },
        { status: 503 }
      );
    }

    await connectToDatabase();

    // Check if slot is already booked for the selected consultant
    const existingBooking = await Booking.findOne({
      date: dateOnly,
      time: trimmedTime,
      expert: trimmedExpert,
    });
    if (existingBooking) {
      return NextResponse.json(
        { success: false, error: 'This time slot is already booked for the selected consultant' },
        { status: 409 }
      );
    }

    // Save the new booking with database-enforced compound index protection
    let reservation;
    try {
      reservation = await Booking.create({
        name: trimmedName,
        email: trimmedEmail,
        company: trimmedCompany,
        phone: trimmedPhone,
        website: trimmedWebsite,
        service: trimmedService,
        expert: trimmedExpert,
        date: dateOnly,
        time: trimmedTime,
        message: trimmedMessage || 'No additional message provided.'
      });
    } catch (err: unknown) {
      const mongoErr = err as { code?: number };
      if (mongoErr && mongoErr.code === 11000) {
        return NextResponse.json(
          { success: false, error: 'This time slot is already booked for the selected consultant' },
          { status: 409 }
        );
      }
      throw err;
    }

    const port = Number(process.env.SMTP_PORT) || 465;
    const secure = port === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const senderEmail = smtpUser;

    // Safely escape all fields for HTML template
    const safeName = escapeHtml(trimmedName);
    const safeEmail = escapeHtml(trimmedEmail);
    const safeCompany = escapeHtml(trimmedCompany);
    const safePhone = escapeHtml(trimmedPhone);
    const safeService = escapeHtml(trimmedService);
    const safeExpert = escapeHtml(trimmedExpert);
    const safeTime = escapeHtml(trimmedTime);
    const safeDateStr = escapeHtml(dateStr);
    const safeMessage = escapeHtmlMultiline(trimmedMessage || 'No additional message provided.');

    // Safe URL sanitization for website link
    let websiteHtml = '<span style="color: #64748b; font-weight: 400;">Not provided</span>';
    if (trimmedWebsite) {
      const safeUrl = sanitizeUrl(trimmedWebsite);
      const safeDisplay = escapeHtml(trimmedWebsite);
      if (safeUrl) {
        websiteHtml = `<a href="${escapeHtml(safeUrl)}" style="color: #5A96E3; text-decoration: none;" rel="noopener noreferrer">${safeDisplay}</a>`;
      } else {
        websiteHtml = safeDisplay;
      }
    }

    const htmlTemplate = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
          body { font-family: 'Space Grotesk', -apple-system, sans-serif; background-color: #020617; margin: 0; padding: 40px 20px; color: #f8fafc; -webkit-font-smoothing: antialiased; }
          .wrapper { max-width: 600px; margin: 0 auto; background-color: #0f172a; border-radius: 24px; overflow: hidden; border: 1px solid rgba(90, 150, 227, 0.2); box-shadow: 0 10px 40px -10px rgba(90, 150, 227, 0.15); }
          .header { background: #020617; padding: 48px 40px; text-align: center; border-bottom: 1px solid rgba(90, 150, 227, 0.2); }
          .header h1 { color: #f8fafc; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
          .header h1 span { background: linear-gradient(to right, #5A96E3, #40BF40, #F29633); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; color: #5A96E3; }
          .header p { color: #94a3b8; margin: 12px 0 0 0; font-size: 14px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; }
          .content { padding: 40px; }
          .greeting { font-size: 24px; font-weight: 700; color: #f8fafc; margin: 0 0 8px 0; }
          .subtitle { color: #94a3b8; font-size: 15px; margin: 0 0 32px 0; line-height: 1.5; }
          .section-title { font-size: 13px; font-weight: 700; color: #5A96E3; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px 0; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 8px; }
          
          .grid { display: table; width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 32px; background: rgba(2, 6, 23, 0.5); border-radius: 16px; border: 1px solid rgba(255,255,255,0.05); overflow: hidden; }
          .row { display: table-row; }
          .row:not(:last-child) .cell { border-bottom: 1px solid rgba(255,255,255,0.05); }
          .cell { display: table-cell; padding: 16px 20px; vertical-align: top; }
          .cell-label { width: 35%; color: #94a3b8; font-size: 14px; font-weight: 500; }
          .cell-value { width: 65%; color: #f8fafc; font-size: 15px; font-weight: 600; text-align: right; }
          
          .highlight-card { background: linear-gradient(145deg, rgba(90, 150, 227, 0.1), rgba(2, 6, 23, 1)); border-radius: 16px; padding: 24px; margin-bottom: 32px; border: 1px solid rgba(90, 150, 227, 0.3); }
          .highlight-card .section-title { color: #f8fafc; border-bottom-color: rgba(90, 150, 227, 0.2); }
          .hc-row { margin-bottom: 12px; display: table; width: 100%; }
          .hc-row:last-child { margin-bottom: 0; }
          .hc-label { display: table-cell; color: #94a3b8; font-size: 14px; width: 35%; }
          .hc-value { display: table-cell; color: #5A96E3; font-size: 15px; font-weight: 600; text-align: right; width: 65%; }
          
          .message-box { background: rgba(2, 6, 23, 0.5); border: 1px solid rgba(255,255,255,0.05); border-left: 4px solid #5A96E3; padding: 24px; border-radius: 0 12px 12px 0; margin-bottom: 32px; }
          .message-content { color: #cbd5e1; font-size: 15px; line-height: 1.6; margin: 0; font-style: italic; }
          
          .next-steps { background: rgba(16, 185, 129, 0.1); border: 1px dashed rgba(16, 185, 129, 0.3); border-radius: 12px; padding: 20px; text-align: center; }
          .next-steps p { color: #34d399; margin: 0; font-size: 14px; font-weight: 500; }

          .footer { text-align: center; padding: 32px 40px; background-color: #020617; border-top: 1px solid rgba(255,255,255,0.05); }
          .footer p { margin: 0; color: #64748b; font-size: 13px; line-height: 1.5; }
          .footer .logo-small { font-weight: 800; color: #f8fafc; margin-bottom: 8px; font-size: 14px; letter-spacing: 2px; }
        </style>
      </head>
      <body>
        <div class="wrapper">
          <!-- Header -->
          <div class="header">
            <h1>RH <span>INTERNATIONAL</span></h1>
            <p>Sourcing Center</p>
          </div>
          
          <!-- Content -->
          <div class="content">
            <h2 class="greeting">New Consultation Request</h2>
            <p class="subtitle">A new booking request has been successfully submitted. Below are the finalized details.</p>
            
            <!-- Lead Details (Dark Card) -->
            <div class="section-title">Client Profile</div>
            <div class="grid">
              <div class="row">
                <div class="cell cell-label">Full Name</div>
                <div class="cell cell-value">${safeName}</div>
              </div>
              <div class="row">
                <div class="cell cell-label">Email Address</div>
                <div class="cell cell-value"><a href="mailto:${safeEmail}" style="color: #5A96E3; text-decoration: none;">${safeEmail}</a></div>
              </div>
              <div class="row">
                <div class="cell cell-label">Phone / WhatsApp</div>
                <div class="cell cell-value">${safePhone}</div>
              </div>
              <div class="row">
                <div class="cell cell-label">Company Name</div>
                <div class="cell cell-value">${safeCompany}</div>
              </div>
              <div class="row">
                <div class="cell cell-label">Website / LinkedIn</div>
                <div class="cell cell-value">${websiteHtml}</div>
              </div>
            </div>
            
            <!-- Schedule Details (Cyan Glow Card) -->
            <div class="highlight-card">
              <div class="section-title">Meeting Schedule</div>
              <div class="hc-row">
                <div class="hc-label">Service Type</div>
                <div class="hc-value">${safeService}</div>
              </div>
              <div class="hc-row">
                <div class="hc-label">Assigned Expert</div>
                <div class="hc-value" style="color: #f8fafc;">${safeExpert}</div>
              </div>
              <div class="hc-row" style="padding-top: 16px; margin-top: 16px; border-top: 1px dashed rgba(90, 150, 227, 0.2);">
                <div class="hc-label">Date</div>
                <div class="hc-value" style="color: #f8fafc;">${safeDateStr}</div>
              </div>
              <div class="hc-row">
                <div class="hc-label">Time Slot</div>
                <div class="hc-value" style="font-size: 18px; color: #5A96E3;">${safeTime}</div>
              </div>
            </div>
            
            <!-- Client Message -->
            <div class="section-title">Client Message</div>
            <div class="message-box">
              <p class="message-content">"${safeMessage}"</p>
            </div>

            <!-- Next Steps -->
            <div class="next-steps">
              <p>Status: Pending Review. Our team will verify this request and send a Google Meet invite shortly.</p>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="footer">
            <div class="logo-small">RH INTERNATIONAL</div>
            <p>This is an automated notification from your secure booking system.<br>Please do not reply directly to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    let toEmail = 'info@rhinternationalsc.com';
    if (trimmedExpert === 'MD ABU SAMA KIAS') {
      toEmail = 'a.kias@rhinternationalsc.com';
    } else if (trimmedExpert === 'A.B.M. REZA ISLAM') {
      toEmail = 'abm@rhinternationalsc.com';
    }

    const safeHeaderSubject = `New Booking Request: ${sanitizeHeader(trimmedName)} - ${sanitizeHeader(trimmedService)}`;

    try {
      await transporter.sendMail({
        from: `"RH Booking System" <${senderEmail}>`,
        to: toEmail,
        replyTo: trimmedEmail,
        subject: safeHeaderSubject,
        html: htmlTemplate,
      });
    } catch (deliveryError) {
      try {
        await Booking.deleteOne({ _id: reservation._id, status: 'pending' });
      } catch (cleanupError) {
        console.error('Failed to release booking reservation after email failure:', cleanupError);
      }
      const error = deliveryError as { code?: string; responseCode?: number } | null;
      console.error("Booking email delivery failed:", { code: error?.code, responseCode: error?.responseCode });
      return NextResponse.json({ success: false, error: bookingUnavailable }, { status: 503 });
    } finally {
      transporter.close();
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error('Error in booking POST:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process booking request. Please try again later.' },
      { status: 500 }
    );
  }
}
