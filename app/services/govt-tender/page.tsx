"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Briefcase, CheckCircle2, ChevronRight, FileSignature, FileText, HandCoins, Landmark, ShieldCheck, TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HomepageFooter from "@/components/HomepageFooter";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";

const description = "Navigating government and corporate procurement can be highly complex. We simplify the entire bidding process for you. From sourcing the right tenders and crafting winning pricing strategies to flawless documentation and compliance, our specialized team ensures your business is always positioned to win high-value contracts across public and private sectors.";

const features = [
  {
    title: "Tender Sourcing & Strategy",
    description: "Identifying highly relevant government and corporate tenders, and advising on the most viable bidding strategy (OTM, LTM, DPM or Corporate RFPs) to maximize your win rate."
  },
  {
    title: "e-GP & Manual Bid Management",
    description: "Complete management of both electronic and manual submission portals. From e-GP profile creation and renewals to precise physical tender dropping, we handle the logistics."
  },
  {
    title: "Flawless Document Preparation",
    description: "Accurate preparation of Tender Document Setup (TDS), Bill of Quantities (BOQ), and ensuring all mandatory compliance paperwork is flawlessly organized."
  },
  {
    title: "Financial Synergies & Compliance",
    description: "Guiding you through financial requirements, including Liquid Asset Certificates, Credit Line formats, and structuring solid Joint Venture (JV) Consortium agreements."
  },
  {
    title: "End-to-End Contract Support",
    description: "Our support doesn't end at submission. We assist through the evaluation phase, negotiation, and contract signing, ensuring a smooth transition to project execution."
  }
];

const highlights = [
  "Zero-Error Policy: We double-check every clause of the tender document to ensure 100% responsiveness.",
  "Comprehensive Reach: We cover both national e-GP systems and private corporate procurement networks.",
  "Confidentiality: Your commercial rates, strategies, and financial data are handled with strict corporate non-disclosure protocols."
];

const container = "mx-auto w-full max-w-[68rem]";
const section = "px-5 py-9 sm:px-8 lg:py-13";
const typeface = "[font-family:'Space_Grotesk',sans-serif]";
const heading = cn(typeface, "text-balance text-3xl font-bold leading-tight tracking-tight text-foreground lg:text-4xl");
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const iconFrame = "grid size-11 shrink-0 place-items-center rounded-[9px_4px_9px_4px] border border-primary/20 bg-primary/10 text-primary";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-5 py-2.5 text-sm font-bold";
const primary = "bg-primary text-primary-foreground hover:bg-primary/90";

export default function GovtTender() {
  return (
    <div id="govt-tender-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background selection:bg-primary/20 selection:text-primary", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="tender-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0 text-muted-foreground/50" />
              <span aria-current="page" className="font-medium text-foreground">Government &amp; Corporate Tenders</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image
                src="/images/hero/dhaka-city.webp"
                alt="Dhaka skyline"
                fill
                preload
                sizes="(min-width: 1150px) 1088px, 100vw"
                className="-z-20 object-cover object-[center_66%] md:object-[center_62%]"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-48 pt-7 sm:px-8 md:w-[61%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <Landmark aria-hidden="true" size={17} className="shrink-0" /> Strategic Procurement &amp; Bidding Excellence
                </p>
                <h1 id="tender-heading" className={cn(typeface, "text-pretty text-[clamp(2.25rem,4.65vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  Government &amp; Corporate <span className="text-gradient-cyan">Tenders</span>
                </h1>
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, focus, "mt-6 w-full sm:w-auto")}>
                  Get a Custom Quote <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="tender-support-heading" className={section}>
          <div className={container}>
            <h2 id="tender-support-heading" className={cn(heading, "mb-5 lg:mb-7")}>
              Tender <span className="text-gradient-cyan">Support</span>
            </h2>
            <ServiceSupportAccordion
              name="tender-support"
              image={{ src: "/images/home-services/tenders.webp", alt: "A person reviewing and signing paperwork" }}
              features={features}
              className={panel}
            />
          </div>
        </section>

        <div className={cn(section, "bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.06),transparent_68%)]")}>
          <div className={cn(container, "space-y-9 lg:space-y-13")}>
            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4 lg:text-3xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Winning High-Value Contracts <span className="text-gradient-cyan">Made Simple</span>
                  </h2>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Participating in major tenders requires more than just meeting the baseline criteria; it demands a strategic approach, a profound understanding of procurement rules, and zero margin for error in documentation. We act as your dedicated procurement partner. From handling the complexities of the National e-GP portal and corporate RFPs to securing banking compliance and preparing winning financial propositions, our expert team ensures your business is always positioned at the forefront of the contracting world.
                  </p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px_7px_20px_7px] border border-border bg-muted">
                <Image src="/images/case-studies/procurement.webp" alt="" fill sizes="(min-width: 1100px) 524px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-start gap-3 lg:text-3xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <span><FileText className="w-8 h-8 text-primary shrink-0" aria-hidden="true" /></span>
                Our Comprehensive Tender Management Services
              </h2>

              <div className="grid gap-4 md:grid-cols-2 md:gap-5">

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <ShieldCheck className="w-7 h-7 text-primary shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">1. Hybrid Bid Management</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We eliminate the technical friction of bidding platforms. Our services include e-GP profile registration, Maker/Checker management, and seamless execution of physical (manual) corporate tender drops, ensuring you never miss a lucrative opportunity.
                    </p>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <Briefcase className="w-7 h-7 text-primary shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">2. Strategic Bidding Advisory</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Not every tender requires the same approach. We advise on the most viable bidding strategy based on the client type:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span><strong>Government (OTM/LTM):</strong> Competitive national pricing and routine works strategies.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span><strong>Corporate RFPs:</strong> Value-driven proposals focusing on ROI and enterprise solutions.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span><strong>DPM & Proprietary:</strong> Consultation for emergency or specialized supply contracts.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <FileSignature className="w-7 h-7 text-primary shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">3. Flawless Documentation</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Disqualification often happens due to minor documentation errors. We meticulously audit:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Tender Document Setup (TDS) and Bill of Quantities (BOQ).</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Mandatory compliance papers (TIN, BIN, Tax Clearance, Audits).</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Past performance certificates and ongoing work experience.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <HandCoins className="w-7 h-7 text-primary shrink-0" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">4. Financial Synergies & Compliance</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      A strong financial footprint is key to winning mega-projects. We guide you in:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Liquid Asset Certificates and working capital proofs.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Unconditional Credit Line formats from scheduled banks.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Forming compliant Joint Venture (JV) Consortium agreements.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-start gap-3 lg:text-3xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <TrendingUp className="w-8 h-8 text-primary shrink-0" aria-hidden="true" />
                Key Sectors We Serve
              </h2>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                Procurement varies heavily by sector. We have deep operational insights into the bidding structures of top-tier industries and ministries:
              </p>
              <div className="grid gap-4 md:grid-cols-3 md:gap-5">
                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-3">National Infrastructure & Tech</h3>
                    <p className="text-muted-foreground leading-relaxed">Large-scale government ICT projects, digital platform development, and heavy infrastructure works under major ministries.</p>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-3">Corporate Supply Chain</h3>
                    <p className="text-muted-foreground leading-relaxed">Navigating private sector RFPs for bulk equipment supply, software licensing, and ongoing corporate service agreements.</p>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-3">Agriculture & Specialized Industries</h3>
                    <p className="text-muted-foreground leading-relaxed">Supply of advanced machinery, renewable energy solutions (like Solar Panels), and critical industrial resources.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section aria-labelledby="tender-highlights-heading" className={section}>
          <div className={container}>
            <h2 id="tender-highlights-heading" className={heading}>Why <span className="text-gradient-cyan">Partner With Us?</span></h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {highlights.map(highlight => {
                const separator = highlight.indexOf(":");
                return (
                  <li key={highlight} className={cn(panel, "p-5")}>
                    <h3 className="text-lg font-bold text-foreground">{highlight.slice(0, separator)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{highlight.slice(separator + 1).trim()}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section aria-labelledby="tender-cta-heading" className={section}>
          <div className={cn(container, panel, "grid items-center gap-5 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_65%)] p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-10")}>
            <div>
              <h2 id="tender-cta-heading" className={heading}>Ready to <span className="text-gradient-cyan">Elevate Your Business?</span></h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                Get in touch with our experts today and discover how our global solutions can drive your success.
              </p>
            </div>
            <div className="grid gap-3 sm:flex sm:flex-wrap lg:grid">
              <Link href="/contact" data-home-button="" className={cn(button, primary, focus)}>
                Get a Custom Quote <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
              </Link>
              <Link href="/services" data-home-button="" className={cn(button, focus, "border border-border text-foreground hover:border-primary/40")}>
                Explore All Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#govt-tender-top" />
    </div>
  );
}
