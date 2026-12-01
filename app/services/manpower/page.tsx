"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Users } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const description = "Recruitment and candidate preparation for employers and skilled professionals interested in opportunities in Denmark, Spain, and Portugal.";

const services = [
  {
    title: "Role Definition & Candidate Screening",
    description: "We review the employer’s requirements and screen candidates against the skills and experience needed for the role.",
  },
  {
    title: "Shortlisting & Interview Coordination",
    description: "We coordinate interviews and skills assessments for shortlisted candidates and keep both sides informed about the next step.",
  },
  {
    title: "Candidate Documentation",
    description: "We help candidates organize their CV, experience records, and supporting documents and explain what to prepare if an employer selects them.",
  },
  {
    title: "Onboarding Coordination",
    description: "After selection and any required approvals, we help coordinate travel planning, arrival arrangements, and handover to the employer.",
  },
];

const audiences = [
  {
    title: "Employers",
    description: "Share the role, required skills, headcount, and expected start date so we can discuss screening, shortlisting, and interview coordination.",
    action: "Discuss Hiring Needs",
  },
  {
    title: "Candidates",
    description: "Tell us about your trade, work experience, and preferred destination. Ask about current vacancies and how to send your CV.",
    action: "Ask About Opportunities",
  },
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

export default function ManpowerSolutions() {
  return (
    <div id="manpower-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="manpower-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0" />
              <span aria-current="page" className="font-medium text-foreground">Global Manpower Solutions</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image src="/images/manpower/candidate-interview.webp" alt="A recruiter interviewing a logistics candidate" fill preload sizes="(min-width: 1150px) 1088px, 100vw" className="-z-20 object-cover object-right" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-44 pt-7 sm:px-8 md:w-[64%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Users aria-hidden="true" size={17} className="shrink-0" /> Denmark · Spain · Portugal
                </p>
                <h1 id="manpower-heading" className={cn(typeface, "text-pretty text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  Global <span className="text-gradient-cyan">Manpower Solutions</span>
                </h1>
                <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, "mt-6 w-full sm:w-auto")}>
                  Contact Our Recruitment Team <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="manpowers-heading" className={section}>
          <div className={container}>
            <h2 id="manpowers-heading" className={cn(heading, "mb-5 lg:mb-7")}>How We Can <span className="text-gradient-cyan">Help</span></h2>
            <ServiceSupportAccordion
              name="manpowers"
              image={{ src: "/images/manpower/skills-review.webp", alt: "A recruiter and candidate reviewing a CV and skills checklist" }}
              features={services}
              className={panel}
            />
          </div>
        </section>

        <section aria-labelledby="manpower-audiences-heading" className={section}>
          <div className={container}>
            <h2 id="manpower-audiences-heading" className={cn(heading, "mb-5 lg:mb-7")}>Support for <span className="text-gradient-cyan">Employers &amp; Candidates</span></h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {audiences.map(({ title, description, action }) => (
                <article key={title} data-home-card="" className={cn(panel, "flex flex-col items-start p-6 sm:p-8")}>
                  <h3 className={cn(typeface, "text-2xl font-bold text-foreground")}>
                    <span className="text-gradient-cyan">{title}</span>
                  </h3>
                  <p className="mb-5 mt-3 flex-1 leading-relaxed text-muted-foreground">{description}</p>
                  <Link href="/contact" data-home-button="" className={cn(button, secondary)}>
                    {action} <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="manpower-contact-heading" className={section}>
          <div className={container}>
            <div className={cn(panel, "p-6 sm:p-9 lg:p-12")}>
              <h2 id="manpower-contact-heading" className={heading}>Start Your <span className="text-gradient-cyan">Recruitment Inquiry</span></h2>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">
                Tell us whether you’re hiring or looking for work and which country you’re interested in. Our team can explain the next steps and confirm which opportunities are open.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" data-home-button="" className={cn(button, primary)}>
                  Contact Our Recruitment Team <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
                <Link href="/services" data-home-button="" className={cn(button, secondary)}>View All Services</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#manpower-top" />
    </div>
  );
}
