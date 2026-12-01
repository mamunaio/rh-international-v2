import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Monitor, Plane, TrendingUp, Zap } from "lucide-react";

const caseStudies = [
  {
    title: "Winning Complex Government & Corporate Tenders",
    client: "Infrastructure Project",
    industry: "Government Procurement",
    icon: Award,
    image: "/images/case-studies/procurement.webp",
    imagePosition: "object-[50%_57%]",
    description: "We helped an infrastructure client identify suitable tenders, develop a pricing strategy, and prepare the e-GP documentation for a successful national contract bid.",
    tags: ["Tender Sourcing", "Bidding Strategy", "Compliance"],
    result: "Won against 12 competing firms",
  },
  {
    title: "Powering Sustainable Manufacturing",
    client: "National Manufacturing Plant",
    industry: "Green Energy",
    icon: Zap,
    image: "/images/case-studies/rooftop-solar.webp",
    imagePosition: "object-center",
    description: "We designed and installed a solar power system for a manufacturing plant to reduce its reliance on grid electricity and lower its energy costs.",
    tags: ["Solar Grid", "Green Energy", "Efficiency"],
    result: "Delivered 2 weeks early",
  },
  {
    title: "Scaling Revenue with a Seamless Digital Platform",
    client: "Scaling Tech Brand",
    industry: "Digital Ecosystem",
    icon: Monitor,
    image: "/images/case-studies/online-shopping.webp",
    imagePosition: "object-[50%_56%]",
    description: "We built a digital platform with a simpler checkout and infrastructure designed to handle traffic spikes as the brand reached new customers.",
    tags: ["Web Dev", "SEO", "E-Commerce"],
    result: "ROI in under 4 months",
  },
  {
    title: "Flawless Visa Processing & Team Relocation",
    client: "Corporate Delegation",
    industry: "Corporate Relocation",
    icon: Plane,
    image: "/images/case-studies/corporate-relocation.webp",
    imagePosition: "object-[50%_60%]",
    description: "We managed visa applications and coordinated travel for a corporate team relocating to Europe, helping the delegation arrive and start work on schedule.",
    tags: ["Visa", "Relocation", "EU"],
    result: "99% first-attempt approval",
  },
];

function CaseStudyCard({ study }: { study: (typeof caseStudies)[number] }) {
  const Icon = study.icon;

  return (
    <article data-home-card="" className="flex h-full flex-col overflow-hidden rounded-[20px_6px_20px_6px] border border-border bg-card shadow-[0_12px_28px_-22px_rgba(0,0,0,0.65)] dark:border-[#2b4052] dark:bg-[#122235]">
      <figure className="relative aspect-[16/9] overflow-hidden bg-secondary sm:aspect-[2/1]">
        <Image
          src={study.image}
          alt=""
          fill
          unoptimized
          className={"object-cover " + study.imagePosition}
        />
        <figcaption className="absolute bottom-2.5 right-2.5 rounded-md bg-[#071523]/90 px-2.5 py-1 text-xs font-medium text-[#e7ebef]">
          Stock photo
        </figcaption>
      </figure>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:p-6">
        <div className="mb-3 flex items-center gap-2.5">
          <span data-home-card-icon="" className="grid size-9 shrink-0 place-items-center rounded-[10px_4px_10px_4px] border border-primary/25 bg-primary/10">
            <Icon aria-hidden="true" size={17} strokeWidth={1.75} className="text-primary" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase leading-snug tracking-[0.1em] text-primary/80">{study.industry}</p>
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">{study.client}</p>
          </div>
        </div>

        <h3 className="text-xl font-bold leading-tight tracking-tight text-foreground sm:text-[1.625rem]">{study.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{study.description}</p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pb-3.5 pt-4">
          {study.tags.map((tag) => (
            <li key={tag} className="rounded-md bg-secondary/50 px-2 py-1 text-xs font-medium text-foreground/80">{tag}</li>
          ))}
        </ul>

        <p className="flex items-center gap-2.5 rounded-[10px_4px_10px_4px] border border-emerald-500/20 bg-emerald-500/10 px-3 py-2.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
          <TrendingUp aria-hidden="true" size={17} className="shrink-0" />
          {study.result}
        </p>
      </div>
    </article>
  );
}

export default function CaseStudiesSection() {
  return (
    <section aria-labelledby="case-studies-heading" className="relative z-10 px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[68rem]">
        <div className="mb-7 sm:mb-9">
          <h2
            id="case-studies-heading"
            className="text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-foreground"
          >
            Real Impact, <span className="text-gradient-cyan">Proven Results.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Four case studies across procurement, solar energy, digital commerce, and corporate relocation.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          {caseStudies.map((study) => (
            <li key={study.title}>
              <CaseStudyCard study={study} />
            </li>
          ))}
        </ul>

        <div className="mt-7 flex justify-center sm:mt-9">
          <Link
            href="/contact" data-home-button=""
            className="group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[12px_5px_12px_5px] bg-primary px-4 py-2.5 text-center text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
          >
            Start Your Success Story
            <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
