"use client";

import { businessPhone, businessPhoneHref } from "@/data/contact";
import Link from "next/link";
import type { PointerEvent } from "react";
import { ArrowUp, ArrowUpRight, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { footerSocial, quickLinks, serviceLinks, sisterCompanyUrl } from "@/data/footer";
import { cn } from "@/lib/utils";
import styles from "./HomepageFooter.module.css";

const contactDetails = [
  { icon: Mail, label: "Email", value: "info@rhinternationalsc.com", href: "mailto:info@rhinternationalsc.com" },
  { icon: Phone, label: "Phone", value: businessPhone, href: businessPhoneHref },
  { icon: MapPin, label: "Dhaka office", value: "NVB Tower, Banani, Dhaka", href: "/global-presence" },
];

const socialLinks = [
  { name: "LinkedIn", href: footerSocial.linkedIn, icon: Linkedin },
  { name: "Facebook", href: footerSocial.facebook, icon: Facebook },
];

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

function FooterLinks({ title, links }: { title: string; links: typeof quickLinks }) {
  return (
    <nav aria-label={title} className="min-w-0">
      <h2 className="mb-2 text-sm font-bold tracking-wide text-foreground">{title}</h2>
      <ul className="space-y-0.5">
        {links.map(({ label, path }) => (
          <li key={path}>
            <Link href={path} className={cn("flex min-h-11 w-fit max-w-full items-center rounded-md py-1.5 text-sm leading-snug text-muted-foreground transition-colors hover:text-primary motion-reduce:transition-none lg:min-h-9", focus)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function trackWordmark(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;

  const wordmark = event.currentTarget;
  const bounds = wordmark.getBoundingClientRect();
  const x = Math.min(100, Math.max(0, ((event.clientX - bounds.left) / bounds.width) * 100));
  const y = Math.min(100, Math.max(0, ((event.clientY - bounds.top) / bounds.height) * 100));

  const start = x < 50 ? "--rh-blue" : "--rh-green";
  const end = x < 50 ? "--rh-green" : "--rh-orange";
  const weight = (x < 50 ? x : x - 50) * 2;
  wordmark.style.setProperty("--wordmark-x", x + "%");
  wordmark.style.setProperty("--wordmark-y", y + "%");
  wordmark.style.setProperty(
    "--wordmark-highlight",
    "color-mix(in srgb, hsl(var(" + start + ")), hsl(var(" + end + ")) " + weight + "%)",
  );
}

export default function HomepageFooter({ topHref = "#homepage-top" }: { topHref?: string }) {
  return (
    <footer className={cn(styles.surface, "relative isolate z-10")}>
      <div className="mx-auto max-w-6xl px-5 pb-7 pt-9 sm:px-8 sm:pb-20 lg:pb-7 lg:pt-12">
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-[0.85fr_1.05fr_1.25fr]">
          <div className="min-w-0">
            <Link href="/" className={cn("inline-flex min-h-11 items-center rounded-md text-2xl font-bold leading-tight tracking-tight text-foreground [font-family:'Space_Grotesk',sans-serif] sm:text-[1.65rem]", focus)}>
              <span><span className="text-gradient-cyan">RH</span> International</span>
            </Link>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Sourcing Center</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A global business group supporting government tenders, technology, travel consultation, and digital solutions.
            </p>
          </div>

          <div className="min-w-0">
            <h2 className="mb-2.5 text-sm font-bold tracking-wide text-foreground">Contact</h2>
            <address className="not-italic">
              <ul className="space-y-2">
                {contactDetails.map(({ icon: Icon, label, value, href }) => {
                  const ContactLink = href.startsWith("/") ? Link : "a";

                  return (
                    <li key={label}>
                      <ContactLink href={href} data-home-card="" className={cn("group flex min-h-14 items-center gap-2.5 rounded-[11px_4px_11px_4px] border border-border bg-card px-2.5 py-2 dark:border-[#2b4052] dark:bg-[#122235]", focus)}>
                        <span data-home-card-icon="" className="grid size-8 shrink-0 place-items-center rounded-[8px_3px_8px_3px] border border-primary/25 bg-primary/10">
                          <Icon aria-hidden="true" size={15} className="text-primary" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-muted-foreground">{label}</span>
                          <span className="mt-0.5 block break-words text-sm font-semibold leading-tight text-foreground [overflow-wrap:anywhere]">{value}</span>
                        </span>
                      </ContactLink>
                    </li>
                  );
                })}
              </ul>
            </address>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-x-4 border-t border-border pt-5 dark:border-white/10 sm:col-span-2 sm:gap-x-8 lg:col-span-1 lg:border-t-0 lg:pt-0">
            <FooterLinks title="Quick Links" links={quickLinks} />
            <FooterLinks title="Services" links={serviceLinks} />
          </div>
        </div>

        <div className="mt-7 grid gap-3 border-t border-border pt-4 dark:border-white/10 sm:grid-cols-[auto_1fr] sm:items-center">
          <a
            href={sisterCompanyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("group flex min-h-12 w-fit max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-md py-1.5 text-sm", focus)}
          >
            <span className="text-muted-foreground">Our Sister Concern</span>
            <span className="font-bold text-foreground"><span className="text-gradient-cyan">Net Bangla</span> Limited</span>
            <ArrowUpRight aria-hidden="true" size={15} className="text-primary" />
          </a>
          <div className="flex gap-2 sm:justify-end">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a key={name} href={href} aria-label={name} data-home-control="" className={cn("grid size-11 place-items-center rounded-[10px_4px_10px_4px] border border-border bg-card text-muted-foreground transition-colors hover:border-primary/55 hover:text-primary motion-reduce:transition-none dark:border-[#2b4052] dark:bg-[#122235]", focus)}>
                <Icon aria-hidden="true" size={17} />
              </a>
            ))}
          </div>
        </div>

        <a href={topHref} className={cn("mt-3 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-muted-foreground hover:text-primary lg:hidden", focus)}>
          <ArrowUp aria-hidden="true" size={16} className="text-primary" /> Back to top
        </a>

        <div aria-hidden="true" className={styles.wordmarkFrame}>
          <div className={styles.wordmark} onPointerEnter={trackWordmark} onPointerMove={trackWordmark}>
            RH International
          </div>
        </div>

        <p className="mt-5 border-t border-border pt-4 text-xs font-medium leading-relaxed text-muted-foreground dark:border-white/10">
          © {new Date().getFullYear()} RH International Sourcing Center. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
