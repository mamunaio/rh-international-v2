"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const description = "Review the security of your website, applications, and infrastructure. Get a prioritized report, practical remediation recommendations, and follow-up verification.";

const services = [
  {
    title: "Website, Application & Code Review",
    description: "Review in-scope applications, APIs, and source code for weaknesses in authentication, access controls, and handling of sensitive data.",
  },
  {
    title: "Infrastructure & Configuration Review",
    description: "Review in-scope cloud services, server settings, and software inventories for configuration gaps, unnecessary exposure, and outdated components.",
  },
  {
    title: "Risk Reporting & Remediation",
    description: "Receive a prioritized summary of findings, affected systems, business impact, and recommended fixes so your team can plan the work.",
  },
  {
    title: "Remediation Verification",
    description: "After your team applies fixes, agree which findings to recheck and receive an updated record of what was resolved and what remains open.",
  },
];

const auditStages = [
  { title: "Agree on Scope", description: "Define the systems, review objectives, written authorization, and any operational constraints before work begins." },
  { title: "Review the Findings", description: "Walk through priority issues and agree which fixes your team should address first." },
  { title: "Verify the Fixes", description: "Recheck agreed findings after remediation and record the result for handover." },
];

const container = "mx-auto w-full max-w-[68rem]";
const section = "px-5 py-9 sm:px-8 lg:py-13";
const typeface = "[font-family:'Space_Grotesk',sans-serif]";
const heading = cn(typeface, "text-balance text-3xl font-bold leading-tight tracking-tight text-foreground lg:text-4xl");
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const button = cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-5 py-2.5 text-center text-sm font-bold", focus);
const primary = "bg-primary text-primary-foreground hover:bg-primary/90";
const secondary = "border border-border bg-card text-foreground hover:border-primary/60 hover:bg-primary/5";

export default function CyberSecurity() {
  return (
    <div id="cyber-security-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="cyber-security-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0" />
              <span aria-current="page" className="font-medium text-foreground">Cyber Security &amp; Auditing</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image src="/images/services/security-audit-scope.webp" alt="A security auditor reviewing the audit scope with an IT lead" fill preload sizes="(min-width: 1150px) 1088px, 100vw" className="-z-20 object-cover object-right" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-44 pt-7 sm:px-8 md:w-[64%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <ShieldCheck aria-hidden="true" size={17} className="shrink-0" /> Defensive Security Review
                </p>
                <h1 id="cyber-security-heading" className={cn(typeface, "text-pretty text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  Cyber Security &amp; <span className="text-gradient-cyan">Auditing</span>
                </h1>
                <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, "mt-6 w-full sm:w-auto")}>
                  Request a Security Audit <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="cyber-security-review-heading" className={section}>
          <div className={container}>
            <h2 id="cyber-security-review-heading" className={cn(heading, "mb-5 lg:mb-7")}>What We <span className="text-gradient-cyan">Review</span></h2>
            <ServiceSupportAccordion
              name="cyber-security-review"
              image={{ src: "/images/services/security-remediation-review.webp", alt: "Security auditors reviewing a risk register and remediation checklist" }}
              features={services}
              className={panel}
            />
          </div>
        </section>

        <section aria-labelledby="cyber-security-process-heading" className={section}>
          <div className={container}>
            <h2 id="cyber-security-process-heading" className={cn(heading, "mb-5 lg:mb-7")}>From Scope to <span className="text-gradient-cyan">Verification</span></h2>
            <ol className="grid gap-5 md:grid-cols-3">
              {auditStages.map(({ title, description }) => (
                <li key={title} data-home-card="" className={cn(panel, "p-6 sm:p-8")}>
                  <h3 className={cn(typeface, "text-xl font-bold text-foreground")}>
                    <span className="text-gradient-cyan">{title}</span>
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="cyber-security-contact-heading" className={section}>
          <div className={container}>
            <div className={cn(panel, "p-6 sm:p-9 lg:p-12")}>
              <h2 id="cyber-security-contact-heading" className={heading}>Plan Your <span className="text-gradient-cyan">Security Audit</span></h2>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">
                Tell us which systems you want reviewed and what you need to learn. We’ll discuss scope, timing, and the deliverables your team needs.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" data-home-button="" className={cn(button, primary)}>
                  Request a Security Audit <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
                <Link href="/services" data-home-button="" className={cn(button, secondary)}>View All Services</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#cyber-security-top" />
    </div>
  );
}
