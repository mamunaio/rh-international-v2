"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Sun } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const description = "Solar panel supply, installation, and repair for homes, businesses, and industrial properties. We can help plan a new system or maintain your existing equipment.";

const services = [
  {
    title: "System Design & Consultation",
    description: "Review your site, energy usage, and backup needs to plan a system sized for your property.",
  },
  {
    title: "Solar Panel & Equipment Supply",
    description: "Source solar panels, inverters, and mounting equipment suited to your system. We can help compare specifications and manufacturer warranty terms.",
  },
  {
    title: "Installation & Commissioning",
    description: "Assess the site, plan panel placement and mounting, coordinate electrical integration, and check the system before handover.",
  },
  {
    title: "Maintenance & Repair",
    description: "Arrange panel cleaning, performance checks, fault diagnosis, and component replacement or system upgrades as needed.",
  },
  {
    title: "Battery Storage & Backup",
    description: "Evaluate compatible battery and inverter options based on the equipment you need to keep running during an outage.",
  },
];

const gallery = [
  {
    "src": "/portfolio/solar/user-1.jpg",
    "alt": "Residential Solar Installation",
    "title": "Residential Excellence",
    "description": "Modern home installations maximizing roof efficiency."
  },
  {
    "src": "/portfolio/solar/user-2.jpg",
    "alt": "Commercial Solar Farm",
    "title": "Commercial Scale",
    "description": "High-yield industrial and commercial solar farms."
  },
  {
    "src": "/portfolio/solar/user-3.jpg",
    "alt": "Solar Maintenance",
    "title": "Professional Maintenance",
    "description": "Ongoing support and high-tech diagnostics."
  },
  {
    "src": "/portfolio/solar/user-4.jpg",
    "alt": "House Roof Solar",
    "title": "House Roof Solar",
    "description": "Elegant solar setups on modern home roofs."
  },
  {
    "src": "/portfolio/solar/user-5.jpg",
    "alt": "Office Roof Solar",
    "title": "Office Roof Solar",
    "description": "Corporate office energy independence solutions."
  },
  {
    "src": "/portfolio/solar/pexels-6.jpg",
    "alt": "Industrial Roof Solar",
    "title": "Industrial Roof Solar",
    "description": "Large-scale solar integrations for factory buildings."
  }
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

export default function SolarPanelService() {
  return (
    <div id="solar-panel-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="solar-panel-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0" />
              <span aria-current="page" className="font-medium text-foreground">Solar Panel Service</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image src="/services/solar-panel/rooftop-technicians.webp" alt="Technicians inspecting a rooftop solar installation" fill preload sizes="(min-width: 1150px) 1088px, 100vw" className="-z-20 object-cover object-right" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-44 pt-7 sm:px-8 md:w-[64%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Sun aria-hidden="true" size={17} className="shrink-0" /> Solar Energy
                </p>
                <h1 id="solar-panel-heading" className={cn(typeface, "text-pretty text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  Solar Panel <span className="text-gradient-cyan">Service</span>
                </h1>
                <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, "mt-6 w-full sm:w-auto")}>
                  Request a Solar Quote <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="solar-panels-heading" className={section}>
          <div className={container}>
            <h2 id="solar-panels-heading" className={cn(heading, "mb-5 lg:mb-7")}>Our <span className="text-gradient-cyan">Solar Services</span></h2>
            <ServiceSupportAccordion
              name="solar-panels"
              image={{ src: "/services/solar-panel/system-diagnostics.webp", alt: "A technician checking rooftop solar equipment" }}
              features={services}
              className={panel}
            />
          </div>
        </section>

        <section aria-labelledby="solar-work-heading" className={section}>
          <div className={container}>
            <h2 id="solar-work-heading" className={cn(heading, "mb-5 lg:mb-7")}>Solar <span className="text-gradient-cyan">Installation Examples</span></h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map(({ src, alt, title, description }) => (
                <article key={src} data-home-card="" className={cn(panel, "overflow-hidden")}>
                  <div className="relative aspect-[4/3] bg-muted">
                    <Image src={src} alt={alt} fill sizes="(min-width: 1150px) 350px, (min-width: 640px) 46vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className={cn(typeface, "text-xl font-bold text-foreground")}>
                      <span className="text-gradient-cyan">{title}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="solar-contact-heading" className={section}>
          <div className={container}>
            <div className={cn(panel, "p-6 sm:p-9 lg:p-12")}>
              <h2 id="solar-contact-heading" className={heading}>Plan Your <span className="text-gradient-cyan">Solar Project</span></h2>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">
                Tell us about your property, energy needs, and whether you need a new installation, equipment supply, or help with an existing system.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" data-home-button="" className={cn(button, primary)}>
                  Request a Solar Quote <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
                <Link href="/services" data-home-button="" className={cn(button, secondary)}>View All Services</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#solar-panel-top" />
    </div>
  );
}
