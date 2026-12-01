import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Heart, Linkedin, Mail, Sparkles, Target } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";

const leader = {
  name: "MD ABU SAMA KIAS",
  role: "CEO & Co-Founder",
  bio: "As the driving force behind RH International, Abu Sama leads with a simple philosophy: build trust through flawless execution. He oversees our global expansion, ensuring that whether it's navigating complex government tenders or delivering high-end digital solutions, our clients always receive world-class results.",
  quote: "Build trust through flawless execution. Navigating complex global challenges to deliver world-class results for our partners.",
  image: "/images/team/kias-portrait.png",
  objectPosition: "center 15%",
  expertise: ["Global Strategy", "Govt e-GP Tenders", "B2B Expansion", "Digital Innovation"],
  slug: "abu-sama-kias",
  email: "a.kias@rhinternationalsc.com",
  linkedin: "https://www.linkedin.com/company/113504182",
};

const teamMembers = [
  {
    name: "Md Mamun Hossain",
    role: "Chief Technology Officer (CTO)",
    shortBio: "Drives RH International's global digital strategy, enterprise platform architecture, and IT operations across tenders and services.",
    image: "/images/team/mamun-hossain-headshot.jpg",
    objectPosition: "center",
    expertise: ["Digital Strategy", "IT Operations", "Enterprise Architecture"],
    slug: "md-mamun-hossain",
    email: "mamun@rhinternationalsc.com",
    linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
  },
  {
    name: "Fahim Hasan",
    role: "Operations Manager",
    shortBio: "Oversees daily international operations, ensuring all internal processes, logistics, and client deliverables execute smoothly on schedule.",
    image: "/images/team/Fahim-Hasan.jpeg",
    objectPosition: "center 10%",
    expertise: ["Operations Management", "Process Optimization", "Client Relations"],
    slug: "fahim-hasan",
    email: "fahim@rhinternationalsc.com",
    linkedin: "https://www.linkedin.com/in/fahim-hasan003",
  },
  {
    name: "Sheikh Fozle Rabby",
    role: "Office Executive",
    shortBio: "Leads administrative workflow coordination, office management, and executive support to maintain an agile and productive environment.",
    image: "/images/team/MD.Fozle Rabbi.jpeg",
    objectPosition: "center 15%",
    expertise: ["Office Administration", "Team Support", "Workflow Management"],
    slug: "fazly-rabbi",
    email: "Sheikfazlerabbi101@gmail.com",
    linkedin: "https://www.linkedin.com/company/113504182",
  },
];

const values = [
  {
    icon: Target,
    title: "Result-Oriented",
    description: "We don't just talk about goals we deliver them. Every decision we make is focused on creating a measurable and positive impact on your business's bottom line.",
  },
  {
    icon: Heart,
    title: "Your Growth is Ours",
    description: "We treat your business like our own. We build lasting partnerships by putting your long-term success above short-term wins.",
  },
  {
    icon: Sparkles,
    title: "Always Adapting",
    description: "The global market moves fast, and so do we. From modern tech stacks (like Next.js) to advanced sourcing strategies, we constantly evolve to keep you ahead of the competition.",
  },
  {
    icon: Award,
    title: "Zero Compromise",
    description: "Whether it's managing complex supply chains flawlessly or deploying a secure e-commerce platform, we hold ourselves to the highest standard. No shortcuts, just pure quality.",
  },
];

const highlights = [
  { value: "65+", label: "Team Members" },
  { value: "5+", label: "Countries" },
  { value: "8+", label: "Years Experience" },
  { value: "100+", label: "Projects Delivered" },
];

const container = "mx-auto w-full max-w-[68rem]";
const section = "px-5 py-9 sm:px-8 lg:py-13";
const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const sectionHeading = heading + " mb-5 text-3xl text-foreground lg:mb-7 lg:text-4xl";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-4 py-2.5 text-sm font-bold " + focus;
const primary = " bg-primary text-primary-foreground hover:bg-primary/90";
const secondary = " border border-border text-foreground hover:border-primary/60 hover:bg-primary/5";

function ContactLinks({ name, email, linkedin }: { name: string; email: string; linkedin: string }) {
  const style = "grid size-11 shrink-0 place-items-center rounded-lg border border-border text-primary " + focus;
  return (
    <div className="flex flex-wrap gap-2">
      <a href={"mailto:" + email} data-home-control="" aria-label={"Email " + name} className={style}>
        <Mail size={17} aria-hidden="true" />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer" data-home-control="" aria-label={"LinkedIn for " + name} className={style}>
        <Linkedin size={17} aria-hidden="true" />
      </a>
    </div>
  );
}

function Expertise({ skills }: { skills: string[] }) {
  return (
    <ul aria-label="Areas of expertise" className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li key={skill} className="rounded-md border border-border bg-background/65 px-2.5 py-1 text-xs font-medium text-muted-foreground">{skill}</li>
      ))}
    </ul>
  );
}

export default function Team() {
  return (
    <div id="team-top" className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <Navbar />
      <main>
        <section aria-labelledby="team-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.12),transparent_65%)] px-5 pb-9 pt-28 sm:px-8 lg:pb-12 lg:pt-32">
          <div className={container}>
            <h1 id="team-heading" className={heading + " text-[clamp(2.6rem,6vw,4.75rem)] text-foreground"}>
              Meet the <span className="text-gradient-cyan">RH International Team</span>
            </h1>
            <p className="mt-4 max-w-[56ch] leading-relaxed text-muted-foreground sm:text-lg">
              Meet the people leading our sourcing, technology, and operations work across markets.
            </p>
            <dl className="mt-7 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {highlights.map(({ value, label }) => (
                <div key={label} className={panel + " flex flex-col-reverse gap-1 p-3 sm:p-4"}>
                  <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
                  <dd className={heading + " text-2xl text-gradient-cyan"}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="leadership-heading" className={section}>
          <div className={container}>
            <h2 id="leadership-heading" className={sectionHeading}>Executive <span className="text-gradient-cyan">Leadership</span></h2>
            <article data-home-card="" className={panel + " grid overflow-hidden md:grid-cols-[0.8fr_1.2fr]"}>
              <div className="relative aspect-square bg-muted md:aspect-auto">
                <Image src={leader.image} alt={leader.name} fill sizes="(min-width: 1150px) 435px, (min-width: 768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: leader.objectPosition }} />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{leader.role}</p>
                <h3 className={heading + " mt-2 text-3xl text-foreground lg:text-4xl"}><span className="text-gradient-cyan">{leader.name}</span></h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{leader.bio}</p>
                <blockquote className="my-5 border-l-2 border-primary/50 pl-4 text-sm italic leading-relaxed text-foreground">{leader.quote}</blockquote>
                <Expertise skills={leader.expertise} />
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Link href={"/profile/" + leader.slug} data-home-button="" className={button + primary}>View Full Profile <ArrowRight aria-hidden="true" size={16} /></Link>
                  <Link href={"/booking?expert=" + leader.slug} data-home-button="" className={button + secondary}>Book a Consultation</Link>
                  <ContactLinks {...leader} />
                </div>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="people-heading" className={section}>
          <div className={container}>
            <h2 id="people-heading" className={sectionHeading}>Our <span className="text-gradient-cyan">Team</span></h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <article key={member.slug} data-home-card="" className={panel + " flex min-w-0 flex-col overflow-hidden"}>
                  <div className="relative aspect-square bg-muted">
                    <Image src={member.image} alt={member.name} fill sizes="(min-width: 1150px) 350px, (min-width: 640px) 50vw, 100vw" className="object-cover" style={{ objectPosition: member.objectPosition }} />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-sm font-semibold text-primary">{member.role}</p>
                    <h3 className={heading + " mb-3 mt-2 text-2xl text-foreground"}><span className="text-gradient-cyan">{member.name}</span></h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{member.shortBio}</p>
                    <Expertise skills={member.expertise} />
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                      <Link href={"/profile/" + member.slug} data-home-button="" className={button + secondary}>View Full Profile <ArrowRight aria-hidden="true" size={16} /></Link>
                      <ContactLinks {...member} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="values-heading" className={section}>
          <div className={container}>
            <h2 id="values-heading" className={sectionHeading}>Our <span className="text-gradient-cyan">Values</span></h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, description }) => (
                <article key={title} data-home-card="" className={panel + " p-5"}>
                  <Icon aria-hidden="true" className="mb-4 size-6 text-primary" />
                  <h3 className={heading + " text-lg"}><span className="text-gradient-cyan">{title}</span></h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="team-contact-heading" className={section}>
          <div className={container + " " + panel + " flex flex-wrap items-center justify-between gap-5 p-6 sm:p-9"}>
            <div>
              <h2 id="team-contact-heading" className={heading + " text-3xl"}>Work with <span className="text-gradient-cyan">Our Team</span></h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">Get in touch about a project, partnership, or career inquiry.</p>
            </div>
            <Link href="/contact" data-home-button="" className={button + primary}>Get in Touch <ArrowRight aria-hidden="true" size={17} /></Link>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#team-top" />
    </div>
  );
}
