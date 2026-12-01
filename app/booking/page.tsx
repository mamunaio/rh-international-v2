"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { format, startOfDay } from "date-fns";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import { Calendar } from "@/components/ui/calendar";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";
import { businessPhone, businessPhoneHref } from "@/data/contact";

const bookingSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  company: z.string().trim().min(1, "Company name is required").max(100),
  phone: z.string().trim().min(1, "Phone/WhatsApp is required").max(20),
  website: z.string().trim().max(255).optional(),
  service: z.string().trim().min(1, "Service type is required"),
  expert: z.string().trim().optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const experts = [
  { id: "abu-sama-kias", name: "MD ABU SAMA KIAS", role: "CEO & CO- FOUNDER" },
  { id: "abm-reza", name: "A.B.M. REZA ISLAM", role: "MANAGING DIRECTOR", hidden: true },
  { id: "any", name: "Any Available Expert", role: "Consulting Team" },
];

const services = [
  "Government e-GP Tenders",
  "Solar Panel Service",
  "IT & Web Application Solutions",
  "Cyber Security & Auditing",
  "European Visa & Travel Advisory",
  "Global Manpower Solutions",
  "Digital Marketing & E-Commerce",
  "General Business Consultation",
];

const timeSlots = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM"
];


const inputs = [
  { name: "name", label: "Full Name", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 255 },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel", maxLength: 20 },
  { name: "company", label: "Company", autoComplete: "organization", maxLength: 100 },
  { name: "website", label: "Website / LinkedIn (Optional)", maxLength: 255 },
] as const;

const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const button = cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-4 py-2.5 text-sm font-bold disabled:opacity-60", focus);
const primary = "bg-primary text-primary-foreground hover:bg-primary/90";
const secondary = "border border-border bg-background text-foreground hover:border-primary/60 hover:bg-primary/5";

function BookingContent() {
  const expertParam = useSearchParams().get("expert");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", website: "", service: "", message: "",
    expert: experts.find((expert) => expert.id === expertParam && !expert.hidden)?.id ?? "any",
  });
  type Field = keyof typeof form;
  const [date, setDate] = useState<Date | undefined>(() => {
    const today = startOfDay(new Date());
    return today.getDay() === 5 ? undefined : today;
  });
  const [time, setTime] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [availability, setAvailability] = useState<{ key: string; slots: string[]; failed: boolean }>();
  const [retry, setRetry] = useState(0);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const submitting = useRef(false);
  const stepHeading = useRef<HTMLHeadingElement>(null);

  const expert = experts.find(({ id }) => id === form.expert) ?? experts[2];
  const dateKey = date ? format(date, "yyyy-MM-dd") : "";
  const slotKey = [dateKey, expert.id, retry].join(":");
  const currentAvailability = availability?.key === slotKey ? availability : undefined;
  const loading = step === 2 && Boolean(dateKey) && !currentAvailability;
  const bookedSlots = currentAvailability?.slots ?? [];

  useEffect(() => {
    if (step !== 2 || !dateKey) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ date: dateKey });
    if (expert.id !== "any") params.set("expert", expert.name);

    async function checkAvailability() {
      try {
        const response = await fetch("/api/booking?" + params, { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Availability check failed");
        const data = await response.json();
        if (!Array.isArray(data.bookedSlots)) throw new Error("Invalid availability");
        if (controller.signal.aborted) return;
        const slots: string[] = data.bookedSlots;
        setAvailability({ key: slotKey, slots, failed: false });
        setTime((selected) => selected && slots.includes(selected) ? null : selected);
      } catch {
        if (!controller.signal.aborted) setAvailability({ key: slotKey, slots: [], failed: true });
      }
    }
    void checkAvailability();
    return () => controller.abort();
  }, [step, dateKey, expert.id, expert.name, slotKey]);

  function updateField(name: Field, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (name === "expert") {
      setTime(null);
      setAvailability(undefined);
    }
  }

  function goToStep(next: number) {
    setStep(next);
    requestAnimationFrame(() => stepHeading.current?.focus());
  }

  function reviewDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = bookingSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors(Object.fromEntries(Object.entries(fieldErrors).map(([field, messages]) => [field, messages[0]])));
      const first = Object.keys(fieldErrors)[0];
      const control = event.currentTarget.elements.namedItem(first);
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    setErrors({});
    setSubmitError("");
    setAvailability(undefined);
    goToStep(2);
  }

  async function confirmBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !dateKey || !time || !currentAvailability || currentAvailability.failed || bookedSlots.includes(time)) return;
    submitting.current = true;
    setSending(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, date: dateKey, time, expert: expert.name }),
      });
      const data = await response.json();
      if (response.status === 409) {
        setTime(null);
        setRetry((attempt) => attempt + 1);
        setSubmitError("That time is no longer available. Please choose another.");
      } else if (response.ok && data.success) {
        setPreviewUrl(typeof data.previewUrl === "string" ? data.previewUrl : null);
        goToStep(3);
      } else {
        setSubmitError(typeof data.error === "string" ? data.error : "We couldn’t send your booking request. Please try again.");
      }
    } catch {
      setSubmitError("We couldn’t send your booking request. Please try again.");
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }

  function fieldProps(name: Field) {
    const id = "booking-" + name;
    return {
      id, name, value: form[name],
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? id + "-error" : undefined,
      className: cn("w-full min-w-0 rounded-lg border bg-background px-3.5 py-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary", errors[name] ? "border-destructive" : "border-border"),
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => updateField(name, event.target.value),
    };
  }

  function fieldError(name: Field) {
    return errors[name] && <p id={"booking-" + name + "-error"} className="mt-2 text-sm text-destructive">{errors[name]}</p>;
  }

  const label = "mb-2 block text-sm font-semibold text-foreground";

  return (
    <div id="booking-top" className={cn(cardStyles.cards, "relative isolate min-h-screen overflow-x-clip bg-background")}>
      <Navbar />
      <main className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.12),transparent_65%)] px-5 pb-12 pt-28 sm:px-8 lg:pb-16 lg:pt-32">
        <div className="mx-auto max-w-[68rem]">
          <h1 className={cn(heading, "text-[clamp(2.6rem,6vw,4.75rem)]")}>Book a <span className="text-gradient-cyan">Consultation</span></h1>
          <p className="mb-7 mt-4 max-w-[56ch] leading-relaxed text-muted-foreground">Tell us what you’d like to discuss, then choose an available date and time.</p>
          <ol aria-label="Booking progress" className="mb-5 grid grid-cols-3 gap-2">
            {["Your details", "Date & time", "Confirmation"].map((text, index) => (
              <li key={text} aria-current={step === index + 1 ? "step" : undefined} className={cn("rounded-lg border px-2 py-2.5 text-center text-xs font-semibold sm:text-sm", step === index + 1 ? "border-primary/60 bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground")}>{text}</li>
            ))}
          </ol>

          <div className={cn(panel, "p-4 sm:p-7 lg:p-9")}>
            {step === 1 && (
              <form noValidate onSubmit={reviewDetails}>
                <h2 ref={stepHeading} tabIndex={-1} className={cn(heading, "mb-5 text-2xl")}>Your <span className="text-gradient-cyan">Details</span></h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {inputs.map(({ name, label: text, maxLength, ...attributes }) => (
                    <div key={name} className="min-w-0">
                      <label htmlFor={"booking-" + name} className={label}>{text}</label>
                      <input {...fieldProps(name)} {...attributes} maxLength={maxLength} required={name !== "website"} />
                      {fieldError(name)}
                    </div>
                  ))}
                  <div className="min-w-0">
                    <label htmlFor="booking-expert" className={label}>Expert Preference</label>
                    <select {...fieldProps("expert")}>
                      {experts.filter(({ hidden }) => !hidden).map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                    </select>
                  </div>
                  <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="booking-service" className={label}>Service Type</label>
                    <select {...fieldProps("service")} required>
                      <option value="">Select a service</option>
                      {services.map((service) => <option key={service}>{service}</option>)}
                    </select>
                    {fieldError("service")}
                  </div>
                  <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="booking-message" className={label}>Short Message</label>
                    <textarea {...fieldProps("message")} required rows={4} maxLength={2000} />
                    {fieldError("message")}
                  </div>
                </div>
                <div className="mt-5 flex justify-end">
                  <button type="submit" data-home-button="" className={cn(button, primary)}>Continue to Scheduling <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} /></button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={confirmBooking} aria-busy={sending}>
                <h2 ref={stepHeading} tabIndex={-1} className={cn(heading, "mb-5 text-2xl")}>Choose a <span className="text-gradient-cyan">Date &amp; Time</span></h2>
                <fieldset disabled={sending} className="grid min-w-0 gap-6 md:grid-cols-[auto_1fr] lg:gap-10">
                  <div className="min-w-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={(next) => { setDate(next); setTime(null); setSubmitError(""); }}
                      disabled={(day) => day < startOfDay(new Date()) || day.getDay() === 5}
                      className="w-fit max-w-full rounded-lg border border-border bg-background p-0 sm:p-3"
                      classNames={{ head_cell: "w-8 text-xs text-muted-foreground sm:w-9", cell: "relative size-8 p-0 text-center focus-within:z-10 sm:size-9", day: cn("size-8 rounded-md text-sm hover:bg-primary/10 sm:size-9", focus) }}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="mb-3 font-semibold">{date ? format(date, "EEEE, MMMM d") : "Select a date to see available times."}</p>
                    {loading && <p role="status" className="mb-3 text-sm text-muted-foreground">Checking availability…</p>}
                    {currentAvailability?.failed && (
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <p role="alert" className="text-sm text-destructive">Availability couldn’t be loaded.</p>
                        <button type="button" data-home-control="" className={cn(button, secondary)} onClick={() => setRetry((attempt) => attempt + 1)}>Retry</button>
                      </div>
                    )}
                    {currentAvailability && !currentAvailability.failed && (
                      <div role="group" aria-label="Available times" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {timeSlots.map((slot) => {
                          const booked = bookedSlots.includes(slot);
                          return (
                            <button key={slot} type="button" data-home-control="" disabled={booked} aria-pressed={time === slot} aria-label={booked ? slot + " (booked)" : slot} onClick={() => { setTime(slot); setSubmitError(""); }} className={cn(button, "px-2", time === slot ? primary : secondary, booked && "line-through")}>{slot}</button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </fieldset>
                {submitError && <p role="alert" className="mt-4 text-sm text-destructive">{submitError}</p>}
                <div className="mt-6 flex flex-wrap justify-between gap-3">
                  <button type="button" disabled={sending} data-home-button="" className={cn(button, secondary)} onClick={() => goToStep(1)}>Back</button>
                  <button type="submit" disabled={sending || !time || !currentAvailability || currentAvailability.failed} data-home-button="" className={cn(button, primary)}>
                    {sending ? "Sending…" : "Confirm Booking"} <CheckCircle2 aria-hidden="true" size={17} />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <section aria-labelledby="booking-confirmation-heading">
                <CheckCircle2 aria-hidden="true" className="mb-4 size-9 text-primary" />
                <h2 id="booking-confirmation-heading" ref={stepHeading} tabIndex={-1} className={cn(heading, "text-3xl")}>Booking Request <span className="text-gradient-cyan">Sent</span></h2>
                <p className="mt-3 max-w-[56ch] leading-relaxed text-muted-foreground">
                  Thank you, {form.name}. We received your request for {date && format(date, "MMMM d")} at {time}. Our team will follow up with you.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" data-home-button="" className={cn(button, primary)} onClick={() => {
                    setForm((current) => ({ ...current, name: "", message: "", company: "" }));
                    setTime(null);
                    setPreviewUrl(null);
                    setAvailability(undefined);
                    goToStep(1);
                  }}>Book Another Meeting</button>
                  {previewUrl && <a href={previewUrl} target="_blank" rel="noreferrer" data-home-button="" className={cn(button, secondary)}><Mail aria-hidden="true" size={17} /> Preview Email Design</a>}
                </div>
              </section>
            )}
          </div>
          <p className="mt-5 text-sm text-muted-foreground">Need help scheduling? <a href={businessPhoneHref} className={cn("rounded-sm font-semibold text-primary hover:underline", focus)}>Call {businessPhone}</a> or <Link href="/contact" className={cn("rounded-sm font-semibold text-primary hover:underline", focus)}>contact our team</Link>.</p>
        </div>
      </main>
      <HomepageFooter topHref="#booking-top" />
    </div>
  );
}

export default function BookingPage() {
  return <Suspense fallback={<p className="p-8" role="status">Loading booking…</p>}><BookingContent /></Suspense>;
}
