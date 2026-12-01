import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";
import type { portfolioProjects } from "@/data/portfolio";

type Project = (typeof portfolioProjects)[number];

const layout = "mx-auto w-full max-w-[68rem]";
const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function ClientPage({ project }: { project: Project }) {
  const details = [
    { label: "Client", value: project.client },
    { label: "Duration", value: project.duration },
    { label: "Location", value: project.location },
  ];

  return (
    <div id="case-study-top" className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <Navbar />
      <main className="px-5 pb-12 pt-28 sm:px-8 lg:pb-16 lg:pt-32">
        <div className={layout}>
          <Link href="/portfolio" className={"mb-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary hover:underline " + focus}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to Portfolio
          </Link>
          <section aria-labelledby="case-study-heading">
            <p className="mb-3 text-sm font-bold text-primary">{project.category}</p>
            <h1 id="case-study-heading" className={heading + " text-[clamp(2.35rem,5vw,4.5rem)]"}>
              <span className="text-gradient-cyan">{project.title}</span>
            </h1>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{project.overview}</p>
            <dl className="my-6 flex flex-wrap gap-x-10 gap-y-3 border-y border-border py-4">
              {details.map(({ label, value }) => <div key={label}><dt className="text-xs font-semibold text-muted-foreground">{label}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}
            </dl>
            <figure className={panel + " overflow-hidden"}>
              <Image src={project.image} alt={project.title + " project screenshot"} width={1200} height={750} sizes="(min-width: 1150px) 1088px, 100vw" preload className="h-auto w-full" />
            </figure>
          </section>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[{ title: "Challenge", copy: project.challenge }, { title: "Solution", copy: project.solution }].map(({ title, copy }) => (
              <section key={title} className={panel + " p-5 sm:p-7"}>
                <h2 className={heading + " text-2xl"}><span className="text-gradient-cyan">{title}</span></h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{copy}</p>
              </section>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <section className={panel + " p-5 sm:p-7"}>
              <h2 className={heading + " text-2xl"}>Key <span className="text-gradient-cyan">Features</span></h2>
              <ul className="mt-4 grid gap-3">
                {project.features.map((feature) => <li key={feature} className="flex gap-2 text-sm leading-relaxed"><CheckCircle2 size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />{feature}</li>)}
              </ul>
            </section>
            <section className={panel + " p-5 sm:p-7"}>
              <h2 className={heading + " text-2xl"}>Project <span className="text-gradient-cyan">Outcome</span></h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.result}</p>
              <h3 className={heading + " mt-5 text-lg"}>Technology <span className="text-gradient-cyan">Stack</span></h3>
              <ul className="mt-3 flex flex-wrap gap-2">{project.techStack.map((item) => <li key={item} className="rounded-md border border-border bg-background px-2.5 py-1 text-xs">{item}</li>)}</ul>
            </section>
          </div>
          <Link href="/contact" data-home-button="" className={"mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:bg-primary/90 " + focus}>
            Discuss Your Project <ArrowRight data-home-button-arrow="" aria-hidden="true" size={16} />
          </Link>
        </div>
      </main>
      <HomepageFooter topHref="#case-study-top" />
    </div>
  );
}
