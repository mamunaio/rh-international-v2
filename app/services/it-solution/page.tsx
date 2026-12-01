"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, CheckCircle2, ChevronRight, Code2, MonitorSmartphone, PenTool, Server, TrendingUp,
} from "lucide-react";
import PortfolioGallery from "@/components/PortfolioGallery";
import { portfolioProjects, portfolioCategories } from "@/data/portfolio";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";
import Navbar from "@/components/Navbar";
import HomepageFooter from "@/components/HomepageFooter";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const description = "Empowering enterprises with high-performance web applications, advanced SEO strategies, and robust digital infrastructure tailored for global scalability.";

const features = [
  {
    title: "Enterprise Web & Software Development",
    description: "We build secure, blazing-fast, and highly scalable digital platforms tailored to your specific business architecture."
  },
  {
    title: "High-End UI/UX Design",
    description: "First impressions matter. Our design philosophy revolves around user-centric aesthetics and seamless interactivity."
  },
  {
    title: "Advanced Search Engine Optimization (SEO)",
    description: "We don't just aim for traffic; we aim for digital dominance. Our specialized SEO strategies ensure your brand is discovered by the right audience."
  },
  {
    title: "IT Sourcing & Infrastructure Consultation",
    description: "Leveraging our strength as a global sourcing center, we provide hardware and software infrastructure support."
  }
];

const highlights = [
  "Future-Ready Tech Stack: We utilize the most advanced frameworks and tools to ensure your software remains relevant and scalable for years to come.",
  "Security & Performance: Every line of code and every digital campaign is optimized for maximum security and lightning-fast performance.",
  "Dedicated Support: We provide ongoing technical support and continuous monitoring, ensuring zero downtime for your business operations."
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

export default function ITSolution() {
  return (
    <div id="it-solution-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background selection:bg-primary/20 selection:text-primary", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="it-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0 text-muted-foreground/50" />
              <span aria-current="page" className="font-medium text-foreground">IT Solution</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image
                src="/images/home-services/it.webp"
                alt="Code displayed on a development workstation"
                fill
                preload
                sizes="(min-width: 1150px) 1088px, 100vw"
                className="-z-20 object-cover object-right"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-48 pt-7 sm:px-8 md:w-[61%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <MonitorSmartphone aria-hidden="true" size={17} className="shrink-0" /> Technology Consulting
                </p>
                <h1 id="it-heading" className={cn(typeface, "text-pretty text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  IT <span className="text-gradient-cyan">Solution</span>
                </h1>
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, focus, "mt-6 w-full sm:w-auto")}>
                  Discuss Your IT Project with Us <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="it-support-heading" className={section}>
          <div className={container}>
            <h2 id="it-support-heading" className={cn(heading, "mb-5 lg:mb-7")}>IT Services</h2>
            <ServiceSupportAccordion
              name="it-support"
              image={{ src: "/images/home-services/cyber.webp", alt: "Server racks in a data center" }}
              features={features}
              className={panel}
            />
          </div>
        </section>

        <div className={cn(section, "bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.06),transparent_68%)]")}>
          <div className={cn(container, "space-y-9 lg:space-y-13")}>
            <div className="max-w-3xl">
              <h2 className={cn(heading, "mb-4")}>
                Driving Digital <span className="text-gradient-cyan">Excellence</span>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                In today’s fast-paced digital economy, having a standard online presence is no longer enough. At RH International Sourcing Center, our IT Solutions division acts as your dedicated technology partner. We bridge the gap between complex business challenges and cutting-edge digital innovations. From developing ultra-modern, high-speed web platforms to executing data-driven digital marketing strategies, we provide scalable solutions that accelerate growth and maximize operational efficiency.
              </p>
            </div>

            <div>
              <h2 className={cn(heading, "mb-6")}>
                Detailed Technical Capabilities
              </h2>

              <div className="grid gap-4 md:grid-cols-2 md:gap-5">

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <Code2 className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">1. Enterprise Web Development</h3>
                    <ul className="space-y-3 mt-4">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Custom Corporate Websites & Web Applications (React, Next.js, Node.js).</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Comprehensive E-commerce platforms with secure gateways.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Custom CRM and ERP solutions.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <PenTool className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">2. High-End UI/UX Design</h3>
                    <ul className="space-y-3 mt-4">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Wireframing and rapid prototyping for web and mobile.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Ultra-modern interfaces utilizing global design trends (Glassmorphism).</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Conversion Rate Optimization (CRO) focused aesthetics.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <TrendingUp className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">3. Advanced SEO Strategies</h3>
                    <ul className="space-y-3 mt-4">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span><strong>Technical SEO:</strong> Auditing architecture, schema, and web vitals.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span><strong>AEO & GEO:</strong> Preparing your brand for AI-driven search engines.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Local and International SEO to expand your global footprint.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div data-home-card="" className={cn(panel, "p-5 md:p-6")}>
                  <div>
                    <div className={cn(iconFrame, "mb-4")}>
                      <Server className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">4. IT Infrastructure Consultation</h3>
                    <ul className="space-y-3 mt-4">
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>IT hardware sourcing for corporate offices.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Cloud server setup and database architecture consulting.</span>
                      </li>
                      <li className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span>Digital workflow automation to reduce manual workload.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section aria-label="Portfolio" className={section}>
          <div className={container}>
            <PortfolioGallery projects={portfolioProjects} categories={portfolioCategories} />
          </div>
        </section>

        <section aria-labelledby="it-highlights-heading" className={section}>
          <div className={container}>
            <h2 id="it-highlights-heading" className={heading}>Why <span className="text-gradient-cyan">Partner With Us?</span></h2>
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

        <section aria-labelledby="it-cta-heading" className={section}>
          <div className={cn(container, panel, "grid items-center gap-5 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_65%)] p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-10")}>
            <div>
              <h2 id="it-cta-heading" className={heading}>Ready to <span className="text-gradient-cyan">Elevate Your Business?</span></h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                Get in touch with our experts today and discover how our global solutions can drive your success.
              </p>
            </div>
            <div className="grid gap-3 sm:flex sm:flex-wrap lg:grid">
              <Link href="/contact" data-home-button="" className={cn(button, primary, focus)}>
                Discuss Your IT Project with Us <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
              </Link>
              <Link href="/services" data-home-button="" className={cn(button, focus, "border border-border text-foreground hover:border-primary/40")}>
                Request a Tech Audit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#it-solution-top" />
    </div>
  );
}
