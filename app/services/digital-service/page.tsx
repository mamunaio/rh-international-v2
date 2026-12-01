"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, ShoppingCart } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import ServiceSupportAccordion from "@/components/ServiceSupportAccordion";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const description = "Launch or improve your online store, reach more customers, and give shoppers a clear path from finding a product to placing an order.";

const services = [
  {
    title: "E-commerce Storefronts",
    description: "Build or improve your online store with product catalogs, payment integrations, inventory workflows, and B2B bulk ordering where needed.",
  },
  {
    title: "Digital Marketing & SEO",
    description: "Plan how customers will find you through search and digital campaigns. Use analytics to see which channels bring people to your store and where shoppers drop off.",
  },
  {
    title: "Brand & Storefront Design",
    description: "Create a consistent look across product pages, landing pages, and campaign materials. Organize page content and product information so shoppers can compare options and take the next step.",
  },
  {
    title: "Product Sourcing & Merchandising",
    description: "Connect sourcing and fulfillment plans with the storefront. Organize product listings, write descriptions, and plan how inventory and orders will be managed.",
  },
  {
    title: "Digital Strategy & Conversion",
    description: "Review your current store and priorities. Identify improvements to navigation, mobile shopping, and checkout, then set goals you can track after launch.",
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

export default function DigitalService() {
  return (
    <div id="digital-service-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="digital-service-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={cn("inline-flex min-h-11 items-center hover:text-primary", focus)}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} className="shrink-0" />
              <span aria-current="page" className="font-medium text-foreground">Digital Service &amp; E-Commerce</span>
            </nav>
            <div className="relative isolate overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-background">
              <Image src="/images/home-services/digital.webp" alt="" fill preload sizes="(min-width: 1150px) 1088px, 100vw" className="-z-20 object-cover object-right" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--background))_60%,hsl(var(--background)/0.85)_73%,transparent_100%)] md:bg-[linear-gradient(90deg,hsl(var(--background))_0%,hsl(var(--background)/0.98)_40%,hsl(var(--background)/0.80)_53%,hsl(var(--background)/0.12)_82%)]" />
              <div className="min-w-0 px-5 pb-44 pt-7 sm:px-8 md:w-[64%] md:pb-12 md:pt-12 lg:px-12 lg:pb-16 lg:pt-16">
                <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <ShoppingCart aria-hidden="true" size={17} className="shrink-0" /> Digital Commerce
                </p>
                <h1 id="digital-service-heading" className={cn(typeface, "text-pretty text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-foreground")}>
                  Digital Service &amp; <span className="inline-block text-gradient-cyan">E-Commerce</span>
                </h1>
                <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-muted-foreground">{description}</p>
                <Link href="/contact" data-home-button="" className={cn(button, primary, "mt-6 w-full sm:w-auto")}>
                  Discuss Your Digital Project <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="digital-services-heading" className={section}>
          <div className={container}>
            <h2 id="digital-services-heading" className={cn(heading, "mb-5 lg:mb-7")}>How We Can <span className="text-gradient-cyan">Help</span></h2>
            <ServiceSupportAccordion
              name="digital-services"
              image={{ src: "/services/digital-service/feature-1.png", alt: "" }}
              features={services}
              className={panel}
            />
          </div>
        </section>

        <section aria-labelledby="digital-work-heading" className={section}>
          <div className={container}>
            <h2 id="digital-work-heading" className={cn(heading, "mb-5 lg:mb-7")}>Featured <span className="text-gradient-cyan">E-Commerce Work</span></h2>
            <article data-home-card="" className={cn(panel, "grid overflow-hidden md:grid-cols-2")}>
              <div className="relative aspect-[16/9] md:aspect-auto">
                <Image src="/images/case-studies/online-shopping.webp" alt="" fill sizes="(min-width: 1150px) 544px, (min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_56%]" />
                <span className="absolute bottom-3 right-3 rounded-md bg-slate-950/85 px-2 py-1 text-xs text-white">Stock photo</span>
              </div>
              <div className="flex flex-col items-start justify-center p-6 sm:p-9">
                <h3 className={cn(typeface, "text-2xl font-bold tracking-tight text-foreground")}>A simpler checkout for a <span className="text-gradient-cyan">growing brand</span></h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  We built a digital platform with a simpler checkout and infrastructure designed to handle traffic spikes as the brand reached new customers.
                </p>
                <Link href="/portfolio" data-home-button="" className={cn(button, secondary, "mt-6")}>
                  View Our Portfolio <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="digital-contact-heading" className={section}>
          <div className={container}>
            <div className={cn(panel, "p-6 sm:p-9 lg:p-12")}>
              <h2 id="digital-contact-heading" className={heading}>Plan Your Next <span className="text-gradient-cyan">Digital Project</span></h2>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted-foreground">
                Tell us what you sell, who you want to reach, and what you’d like to improve. We can help define the scope and next steps.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/booking" data-home-button="" className={cn(button, primary)}>
                  Book a Digital Strategy Session <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
                </Link>
                <Link href="/contact" data-home-button="" className={cn(button, secondary)}>Contact Us</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#digital-service-top" />
    </div>
  );
}
