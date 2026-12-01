"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, Building2, Globe, Landmark, Lightbulb, Monitor, Plane,
  Rocket, Search, ShieldCheck, Target, Users, Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HomepageFooter from "@/components/HomepageFooter";
import cardStyles from "@/components/HomepageCards.module.css";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Govt Tender",
    desc: "Professional support and consultancy for government procurement and tenders across multiple sectors. We handle the complex documentation and strategy so you can focus on execution.",
    icon: Landmark,
    path: "/services/govt-tender",
    tag: "Procurement",
    stats: "98% Win Rate",
    image: "/images/home-services/tenders.webp"
  },
  {
    title: "IT Solution",
    desc: "Full-stack web development, cloud infrastructure, and cybersecurity.",
    icon: Monitor,
    path: "/services/it-solution",
    tag: "Technology",
    stats: "99.9% Uptime",
    image: "/images/home-services/it.webp"
  },
  {
    title: "Cyber Security & Auditing",
    desc: "Protect your digital assets with enterprise-grade penetration testing and website auditing.",
    icon: ShieldCheck,
    path: "/services/cyber-security",
    tag: "Security",
    stats: "OWASP Compliant",
    image: "/images/home-services/cyber.webp"
  },
  {
    title: "Travel Consultation",
    desc: "Expert visa guidance and immigration advisory for Portugal, Spain, and Denmark. Seamless corporate delegation management.",
    icon: Plane,
    path: "/services/travel-consultation",
    tag: "Immigration",
    stats: "200+ Visas Approved",
    image: "/images/home-services/travel.webp"
  },
  {
    title: "Solar Panel Service",
    desc: "Installation, repair, and supply of high-efficiency solar panel systems for a greener future.",
    icon: Zap,
    path: "/services/solar-panel",
    tag: "Energy",
    stats: "Cost Efficient",
    image: "/images/home-services/solar.webp"
  },
  {
    title: "Global Manpower",
    desc: "Specialized recruitment for Denmark, Spain, and Portugal. We ensure transparent processing and flawless visa documentation.",
    icon: Users,
    path: "/services/manpower",
    tag: "Recruitment",
    stats: "98% Success",
    image: "/images/home-services/manpower.webp"
  },
  {
    title: "Digital Service",
    desc: "Strategic digital transformation and e-commerce growth.",
    icon: Lightbulb,
    path: "/services/digital-service",
    tag: "Digital",
    stats: "320% ROI",
    image: "/images/home-services/digital.webp"
  },
  {
    title: "Dubai Office",
    desc: "Company formation, trade facilitation, and market entry support for the UAE and GCC region.",
    icon: Building2,
    path: "/services/dubai-office",
    tag: "UAE Operations",
    stats: "Fast-track Setup",
    image: "/images/hero/dubai-city.webp"
  }
];

const processSteps = [
  {
    icon: Search,
    title: "1. Discovery & Strategy",
    desc: "We analyze your business needs and craft a tailored roadmap."
  },
  {
    icon: Target,
    title: "2. Precision Execution",
    desc: "Our expert teams deploy solutions with flawless accuracy."
  },
  {
    icon: Rocket,
    title: "3. Global Growth",
    desc: "Scale your operations seamlessly across international borders."
  }
];

const container = "mx-auto w-full max-w-[68rem]";
const section = "px-5 py-9 sm:px-8 lg:py-13";
const typeface = "[font-family:'Space_Grotesk',sans-serif]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90";

function ServiceCard({ service, featured = false }: { service: (typeof services)[number]; featured?: boolean }) {
  return (
    <li className={cn("min-w-0", featured && "sm:col-span-2 lg:col-span-3")}>
      <Link
        href={service.path}
        data-home-card=""
        className={cn(
          "group grid h-full", panel, focus,
          featured && "border-primary/40 sm:grid-cols-[1.05fr_1fr] dark:border-primary/40",
        )}
      >
        <div className={cn(
          "relative aspect-[16/9] overflow-hidden rounded-t-[inherit] bg-muted",
          featured && "sm:aspect-auto sm:min-h-72 sm:rounded-l-[inherit] sm:rounded-tr-none",
        )}>
          <Image src={service.image} alt="" fill sizes={featured
            ? "(min-width: 1100px) 540px, (min-width: 640px) 50vw, 100vw"
            : "(min-width: 1100px) 345px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="object-cover" />
        </div>
        <div className={cn("flex min-w-0 flex-col items-start gap-3 p-5", featured && "justify-center sm:p-8 lg:p-10")}>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary/80">
            <service.icon aria-hidden="true" size={16} className="text-primary" />
            {service.tag}
          </span>
          <h3 className={cn("text-xl font-bold leading-tight text-foreground", typeface, featured && "text-2xl lg:text-3xl")}>{service.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
          <div className="mt-auto flex w-full items-center justify-between gap-3 border-t border-border pt-3">
            <span className="text-xs font-bold text-foreground/80">{service.stats}</span>
            <span data-home-card-icon="" className="grid size-9 shrink-0 place-items-center rounded-[9px_4px_9px_4px] border border-primary/20 bg-primary/10">
              <ArrowRight aria-hidden="true" size={16} />
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

export default function ServicesIndex() {
  const [tender, ...otherServices] = services;

  return (
    <div id="services-top" className={cn("relative isolate min-h-screen overflow-x-clip bg-background", cardStyles.cards)}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="procurement-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-28 sm:px-8 lg:pb-13 lg:pt-36">
          <div className={cn(container, "grid items-center gap-7 md:grid-cols-[1fr_1.05fr] lg:gap-14")}>
            <div className="min-w-0">
              <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                <Globe aria-hidden="true" size={16} /> Global Expertise
              </p>
              <h1 id="procurement-heading" className={cn("text-balance text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-tight", typeface)}>
                What We <span className="text-gradient-cyan">Deliver.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                Comprehensive B2B &amp; B2C solutions spanning procurement, manufacturing,
                technology, immigration, and digital transformation across 5+ countries.
              </p>
              <a href="#procurement-services" data-home-button="" className={cn(button, focus, "mt-6 w-full sm:w-auto")}>
                Explore Services <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[26px_8px_26px_8px] border border-border bg-muted">
              <Image
                src="/images/case-studies/procurement.webp"
                alt=""
                fill
                preload
                sizes="(min-width: 1100px) 535px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="procurement-services" aria-labelledby="procurement-services-heading" className={cn(section, "scroll-mt-24")}>
          <div className={container}>
            <h2 id="procurement-services-heading" className={cn("mb-6 text-3xl font-bold tracking-tight text-foreground lg:text-4xl", typeface)}>
              Explore Our <span className="text-gradient-cyan">Services</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              <ServiceCard service={tender} featured />
              {otherServices.map(service => <ServiceCard key={service.path} service={service} />)}
            </ul>
          </div>
        </section>

        <section aria-labelledby="procurement-workflow-heading" className={cn(section, "bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.06),transparent_68%)]")}>
          <div className={container}>
            <h2 id="procurement-workflow-heading" className={cn("text-3xl font-bold tracking-tight text-foreground lg:text-5xl", typeface)}>
              How We <span className="text-gradient-cyan">Work</span>
            </h2>
            <p className="mt-3 text-muted-foreground">A seamless approach to turning complex challenges into streamlined solutions.</p>
            <ol className="mt-6 grid gap-3 md:grid-cols-3 md:gap-5">
              {processSteps.map(step => (
                <li key={step.title} className={cn(panel, "flex items-start gap-3 p-4 md:flex-col md:gap-4 md:p-5")}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-[9px_4px_9px_4px] border border-primary/20 bg-primary/10 text-primary">
                    <step.icon aria-hidden="true" size={20} />
                  </span>
                  <div>
                    <h3 className={cn("text-lg font-bold leading-tight text-foreground", typeface)}>{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="procurement-cta-heading" className={section}>
          <div className={cn(container, panel, "grid items-center gap-5 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_65%)] p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-10")}>
            <div>
              <h2 id="procurement-cta-heading" className={cn("text-balance text-3xl font-bold leading-tight tracking-tight lg:text-4xl", typeface)}>
                Ready to <span className="text-gradient-cyan">Elevate Your Business?</span>
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                Get in touch with our experts today and discover how our global solutions can drive your success.
              </p>
            </div>
            <div className="flex flex-col gap-2 lg:items-end">
              <Link href="/contact" data-home-button="" className={cn(button, focus, "w-full sm:w-fit")}>
              Get a Custom Quote <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
            </Link>
              <Link href="/services/locations" className={cn("inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-semibold text-primary hover:underline", focus)}>
                View Office Locations
              </Link>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#services-top" />
    </div>
  );
}
