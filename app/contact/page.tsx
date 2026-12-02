"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Globe, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { z } from "zod";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";
import {
  businessPhone,
  businessPhoneHref,
  businessWhatsAppHref,
  internationalWeChat,
  internationalWeChatHref,
} from "@/data/contact";
import { WeChatIcon } from "@/components/icons/WeChatIcon";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(200),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const contactInfo = [
  { icon: Mail, label: "Email Us", value: "info@rhinternationalsc.com", href: "mailto:info@rhinternationalsc.com" },
  { icon: MessageCircle, label: "WhatsApp", value: businessPhone, href: businessWhatsAppHref + "?text=" + encodeURIComponent("Hi, I am interested in your services.") },
  { icon: Phone, label: "Call Us", value: businessPhone, href: businessPhoneHref },
  { icon: Globe, label: "Website", value: "www.rhinternationalsc.com", href: "https://www.rhinternationalsc.com" },
];

const globalOffices = [
  {
    city: "Austin, USA",
    label: "Corporate Office",
    address: "815 Brazos St Ste 500 Austin TX 78701, USA",
    contactType: "wechat" as const,
    phone: internationalWeChat,
    phoneHref: internationalWeChatHref,
    email: "info@rhinternationalsc.com",
    timezone: "CST / GMT-6",
    image: "/images/offices/austin.png",
  },
  {
    city: "Dubai, UAE",
    label: "Branch Office",
    address: "57QQ+MJX, Business Bay, Dubai",
    contactType: "wechat" as const,
    phone: internationalWeChat,
    phoneHref: internationalWeChatHref,
    email: "info@rhinternationalsc.com",
    timezone: "GMT+4",
    image: "/images/offices/dubai.png",
  },
  {
    city: "Dhaka, Bangladesh",
    label: "Head Office",
    address: "NVB Tower, 66 Rd No-9, Banani, Dhaka 1213",
    contactType: "phone" as const,
    phone: businessPhone,
    phoneHref: businessPhoneHref,
    email: "info@rhinternationalsc.com",
    timezone: "GMT+6",
    image: "/images/offices/dhaka.png",
  },
  {
    city: "Gazipur, Bangladesh",
    label: "Zone Office",
    address: "Mirer Bazar, Tongi - Kaliganj - Gorashal - Pachdona Rd.",
    contactType: "phone" as const,
    phone: businessPhone,
    phoneHref: businessPhoneHref,
    email: "info@rhinternationalsc.com",
    timezone: "GMT+6",
    image: "/images/offices/gazipur.png",
  },
];

const initialForm = { name: "", email: "", subject: "", message: "" };
type Field = keyof typeof initialForm;

const fields = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", maxLength: 255 },
  { name: "subject", label: "Subject", type: "text", maxLength: 200 },
  { name: "message", label: "Message", maxLength: 2000 },
] satisfies { name: Field; label: string; type?: string; autoComplete?: string; maxLength: number }[];

const container = "mx-auto w-full max-w-[68rem]";
const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const input = "w-full rounded-lg border bg-background px-3.5 py-3 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const officeLink = cn("min-w-0 break-words rounded-sm text-sm text-muted-foreground hover:text-primary hover:underline", focus);

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const submitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        subject: fieldErrors.subject?.[0],
        message: fieldErrors.message?.[0],
      });
      setStatus("idle");
      const first = fields.find(({ name }) => fieldErrors[name]?.length);
      if (first) {
        const control = event.currentTarget.elements.namedItem(first.name);
        if (control instanceof HTMLElement) control.focus();
      }
      return;
    }

    setErrors({});
    submitting.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      if (!response.ok) throw new Error("Contact submission failed");
      setStatus("sent");
      setForm(initialForm);
    } catch {
      setStatus("failed");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <div id="contact-top" className={cn(cardStyles.cards, "relative isolate min-h-screen overflow-x-clip bg-background")}>
      <Navbar />
      <main>
        <section aria-labelledby="contact-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.12),transparent_65%)] px-5 pb-8 pt-28 sm:px-8 lg:pb-12 lg:pt-32">
          <div className={container}>
            <h1 id="contact-heading" className={cn(heading, "text-[clamp(2.6rem,6vw,4.75rem)] text-foreground")}>
              Let’s Talk <span className="text-gradient-cyan">Business</span>
            </h1>
            <p className="mt-4 max-w-[54ch] leading-relaxed text-muted-foreground sm:text-lg">
              Tell us what you’re working on and where you need help. Our team will direct your inquiry to the right person.
            </p>
          </div>
        </section>

        <div className="px-5 pb-10 sm:px-8 lg:pb-14">
          <div className={cn(container, "grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]")}>
            <section aria-labelledby="contact-form-heading" className={cn(panel, "min-w-0 p-5 sm:p-8")}>
              <h2 id="contact-form-heading" className={cn(heading, "mb-6 text-3xl")}>Send Us a <span className="text-gradient-cyan">Message</span></h2>
              <form onSubmit={handleSubmit} noValidate aria-busy={status === "sending"} className="space-y-5">
                <fieldset disabled={status === "sending"} className="grid min-w-0 gap-4 sm:grid-cols-2">
                  {fields.map(({ name, label, type, autoComplete, maxLength }) => {
                    const id = "contact-" + name;
                    const props = {
                      id, name, required: true, maxLength,
                      value: form[name],
                      "aria-invalid": Boolean(errors[name]),
                      "aria-describedby": errors[name] ? id + "-error" : undefined,
                      className: cn(input, errors[name] ? "border-destructive" : "border-border"),
                      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                        const value = event.target.value;
                        setForm((current) => ({ ...current, [name]: value }));
                        setErrors((current) => ({ ...current, [name]: undefined }));
                        if (status !== "idle") setStatus("idle");
                      },
                    };
                    return (
                      <div key={name} className={cn("min-w-0", (name === "subject" || name === "message") && "sm:col-span-2")}>
                        <label htmlFor={id} className="mb-2 block text-sm font-semibold text-foreground">{label}</label>
                        {name === "message"
                          ? <textarea {...props} rows={5} className={cn(props.className, "resize-y")} />
                          : <input {...props} type={type} autoComplete={autoComplete} />}
                        {errors[name] && <p id={id + "-error"} className="mt-2 text-sm text-destructive">{errors[name]}</p>}
                      </div>
                    );
                  })}
                </fieldset>

                <button type="submit" disabled={status === "sending"} data-home-button="" className={cn("inline-flex min-h-11 items-center gap-2 rounded-[12px_5px_12px_5px] bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-70", focus)}>
                  {status === "sending" ? "Sending…" : "Send Message"} <Send aria-hidden="true" size={16} />
                </button>
                {status === "sent" && <p role="status" className="text-sm font-medium text-foreground">Message sent. Our team will get back to you.</p>}
                {status === "failed" && <p role="alert" className="text-sm font-medium text-destructive">We couldn’t send your message. Please try again or contact us directly.</p>}
              </form>
            </section>

            <section aria-labelledby="contact-direct-heading" className={cn(panel, "min-w-0 p-5 sm:p-8")}>
              <h2 id="contact-direct-heading" className={cn(heading, "mb-6 text-3xl")}>Contact Us <span className="text-gradient-cyan">Directly</span></h2>
              <ul className="grid gap-3">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a href={href} data-home-card="" className={cn("group flex min-h-16 items-center gap-3 rounded-[12px_5px_12px_5px] border border-border bg-background px-3 py-2.5", focus)}>
                      <span data-home-card-icon="" className="grid size-9 shrink-0 place-items-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold text-muted-foreground">{label}</span>
                        <span className="block break-words text-sm font-semibold text-foreground">{value}</span>
                      </span>
                      <ArrowRight size={16} className="shrink-0 text-primary" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section aria-labelledby="contact-offices-heading" className="px-5 pb-12 sm:px-8 lg:pb-16">
          <div className={container}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2 id="contact-offices-heading" className={cn(heading, "text-3xl lg:text-4xl")}>Our <span className="text-gradient-cyan">Offices</span></h2>
              <Link href="/global-presence" className={cn("inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary hover:underline", focus)}>
                Explore Our Global Presence <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {globalOffices.map((office) => (
                <article key={office.city} data-home-card="" className={cn(panel, "flex min-w-0 flex-col overflow-hidden")}>
                  <div className="relative aspect-[2/1] bg-muted">
                    <Image src={office.image} alt="" fill sizes="(min-width: 1150px) 260px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-semibold text-muted-foreground">{office.label} · {office.timezone}</p>
                    <h3 className={cn(heading, "mb-3 mt-1 text-xl")}><span className="text-gradient-cyan">{office.city}</span></h3>
                    <p className="mb-3 flex items-start gap-2 text-sm text-muted-foreground"><MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />{office.address}</p>
                    <div className="mt-auto grid gap-2">
                      <div className="flex items-center gap-2">
                        {office.contactType === "wechat" ? (
                          <WeChatIcon className="h-[15px] w-[15px] shrink-0 text-primary" />
                        ) : (
                          <Phone size={15} aria-hidden="true" className="shrink-0 text-primary" />
                        )}
                        <a
                          href={office.phoneHref}
                          className={officeLink}
                          aria-label={office.contactType === "wechat" ? `WeChat ${office.phone}` : `Phone ${office.phone}`}
                          title={office.contactType === "wechat" ? `WeChat: ${office.phone}` : undefined}
                        >
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2"><Mail size={15} aria-hidden="true" className="shrink-0 text-primary" /><a href={"mailto:" + office.email} className={officeLink}>{office.email}</a></div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#contact-top" />
    </div>
  );
}
