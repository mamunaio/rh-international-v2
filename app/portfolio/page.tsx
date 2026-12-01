"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";
import { portfolioCategories, portfolioProjects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const container = "mx-auto w-full max-w-[68rem]";
const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const action = cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-5 py-2.5 text-sm font-bold", focus);
const primary = "bg-primary text-primary-foreground hover:bg-primary/90";

export default function PortfolioPage() {
  const [category, setCategory] = useState("All");
  const projects = category === "All"
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.category === category);

  return (
    <div id="portfolio-top" className={cn(cardStyles.cards, "relative isolate min-h-screen overflow-x-clip bg-background")}>
      <Navbar />
      <main>
        <section aria-labelledby="portfolio-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.12),transparent_65%)] px-5 pb-9 pt-28 sm:px-8 lg:pb-12 lg:pt-32">
          <div className={cn(container, "border-b border-border pb-8 lg:pb-12")}>
            <h1 id="portfolio-heading" className={cn(heading, "text-[clamp(2.6rem,6vw,4.75rem)] text-foreground")}>
              Our <span className="text-gradient-cyan">Portfolio</span>
            </h1>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              Explore the dashboards, business tools, and platforms we’ve built. Each case study covers the problem, the solution, and the technology behind it.
            </p>
            <a href="#portfolio-projects" data-home-button="" className={cn(action, primary, "mt-6")}>
              Browse Projects <ArrowDown data-home-button-arrow="" aria-hidden="true" size={17} />
            </a>
          </div>
        </section>

        <section id="portfolio-projects" aria-labelledby="portfolio-projects-heading" className="scroll-mt-24 px-5 pb-12 sm:px-8 lg:pb-16">
          <div className={container}>
            <h2 id="portfolio-projects-heading" className={cn(heading, "mb-5 text-3xl text-foreground lg:text-4xl")}>
              Explore Our <span className="text-gradient-cyan">Projects</span>
            </h2>
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {portfolioCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  data-home-control=""
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={cn(
                    "min-h-11 rounded-[10px_4px_10px_4px] border px-3.5 py-2 text-sm font-semibold",
                    category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/60 hover:bg-primary/10",
                    focus,
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <p role="status" className="mb-5 mt-4 text-sm text-muted-foreground">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </p>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <li key={project.id} className="min-w-0">
                  <Link href={"/portfolio/" + project.slug} data-home-card="" className={cn(panel, focus, "group flex h-full flex-col overflow-hidden")}>
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                      <Image src={project.image} alt="" fill sizes="(min-width: 1150px) 350px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="mb-2 text-xs font-bold tracking-wide text-primary">{project.category}</p>
                      <h3 className={cn(heading, "text-xl text-foreground")}>
                        <span className="text-gradient-cyan">{project.title}</span>
                      </h3>
                      <p className="mb-4 mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
                      <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary">
                        View Case Study <ArrowUpRight aria-hidden="true" size={17} />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="portfolio-contact-heading" className="px-5 pb-12 sm:px-8 lg:pb-16">
          <div className={cn(container, panel, "flex flex-col items-start gap-5 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between")}>
            <div>
              <h2 id="portfolio-contact-heading" className={cn(heading, "text-3xl text-foreground lg:text-4xl")}>
                Have a <span className="text-gradient-cyan">Project in Mind?</span>
              </h2>
              <p className="mt-3 max-w-[52ch] leading-relaxed text-muted-foreground">Tell us what you’re building and what you need help with.</p>
            </div>
            <Link href="/contact" data-home-button="" className={cn(action, primary, "shrink-0")}>
              Discuss Your Project <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
            </Link>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#portfolio-top" />
    </div>
  );
}
