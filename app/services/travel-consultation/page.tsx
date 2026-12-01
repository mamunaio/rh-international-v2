"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Plane } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const description = "Get help planning personal and business trips to Portugal, Spain, and Denmark, from reviewing your travel plans and documents to preparing for an appointment.";

const services = [
  {
    title: "Profile Assessment",
    description: "Discuss your destination, travel purpose, and estimated dates. We’ll review your plans and identify the next steps and information to prepare.",
  },
  {
    title: "Document Preparation",
    description: "Organize your supporting documents, review your cover letter, and check that your itinerary, accommodation plans, and other records tell a consistent story.",
  },
  {
    title: "Corporate & Business Travel",
    description: "Plan team travel for meetings, trade fairs, and other business events, including itinerary coordination and accommodation and transfer options.",
  },
  {
    title: "Appointment & Interview Preparation",
    description: "Get help navigating the relevant appointment portal, organizing what to bring, and preparing to explain your travel plans if an interview is needed.",
  },
];

const destinations = [
  { country: "Portugal", image: "/portfolio/countries/portugal.png" },
  { country: "Spain", image: "/portfolio/countries/spain.png" },
  { country: "Denmark", image: "/portfolio/countries/denmark.png" },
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

export default function TravelConsultation() {
  return (
    <div id="travel-consultation-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="travel-consultation-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0" />
              <span aria-current="page" className="font-medium text-foreground">Travel Consultation</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image src="/services/travel-consultation/trip-planning-session.webp" alt="A travel adviser reviewing trip plans with a client" fill preload sizes="(min-width: 1150px) 1088px, 100vw" className="-z-20 object-cover object-right" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-44 pt-7 sm:px-8 md:w-[64%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Plane aria-hidden="true" size={17} className="shrink-0" /> Portugal · Spain · Denmark
                </p>
                <h1 id="travel-consultation-heading" className={cn(typeface, "text-pretty text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  Travel <span className="text-gradient-cyan">Consultation</span>
                </h1>
                <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, "mt-6 w-full sm:w-auto")}>
                  Request a Free Profile Assessment <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="travel-consultations-heading" className={section}>
          <div className={container}>
            <h2 id="travel-consultations-heading" className={cn(heading, "mb-5 lg:mb-7")}>How We Can <span className="text-gradient-cyan">Help</span></h2>
            <ServiceSupportAccordion
              name="travel-consultations"
              image={{ src: "/services/travel-consultation/document-review.webp", alt: "A passport and itinerary being reviewed during a travel consultation" }}
              features={services}
              className={panel}
            />
          </div>
        </section>

        <section aria-labelledby="travel-destinations-heading" className={section}>
          <div className={container}>
            <h2 id="travel-destinations-heading" className={cn(heading, "mb-5 lg:mb-7")}>Our <span className="text-gradient-cyan">Destinations</span></h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map(({ country, image }) => (
                <article key={country} data-home-card="" className={cn(panel, "overflow-hidden")}>
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image src={image} alt="" fill sizes="(min-width: 1150px) 350px, (min-width: 640px) 46vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className={cn(typeface, "text-xl font-bold text-foreground")}>
                      <span className="text-gradient-cyan">{country}</span>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="travel-contact-heading" className={section}>
          <div className={container}>
            <div className={cn(panel, "p-6 sm:p-9 lg:p-12")}>
              <h2 id="travel-contact-heading" className={heading}>Plan Your <span className="text-gradient-cyan">Trip</span></h2>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">
                Share your destination, expected travel dates, and whether you’re planning a personal visit or a business trip. We’ll help you identify what to prepare first.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" data-home-button="" className={cn(button, primary)}>
                  Request a Free Profile Assessment <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
                <Link href="/services" data-home-button="" className={cn(button, secondary)}>View All Services</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#travel-consultation-top" />
    </div>
  );
}
