import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download, Globe, Linkedin, Mail } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";

type Profile = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  photoPosition: string;
  expertise: string[];
  email: string;
  website: string;
  linkedin?: string;
  linkedinLabel?: string;
  booking?: string;
  contactCard: string;
  contactFilename: string;
};

const heading = "font-bold leading-tight tracking-tight text-foreground [font-family:'Space_Grotesk',sans-serif]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const action = "inline-flex min-h-11 items-center gap-2 rounded-[12px_5px_12px_5px] px-4 py-2.5 text-sm font-bold " + focus;
const secondary = action + " border border-border hover:border-primary/60 hover:bg-primary/5";
const linkStyle = "inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-primary " + focus;

export default function TeamProfile({ profile }: { profile: Profile }) {
  const contactFile = "data:text/vcard;charset=utf-8," + encodeURIComponent(profile.contactCard.replaceAll("\n", "\r\n") + "\r\n");

  return (
    <div id="profile-top" className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <Navbar />
      <main className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.12),transparent_65%)] px-5 pb-12 pt-24 sm:px-8 lg:pb-16 lg:pt-28">
        <div className="mx-auto max-w-[68rem]">
          <nav aria-label="Breadcrumb" className="mb-5">
            <Link href="/team" className={"inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-muted-foreground hover:text-primary " + focus}>
              <ArrowLeft aria-hidden="true" size={16} /> Back to Team
            </Link>
          </nav>
          <article aria-labelledby="profile-heading" className="grid overflow-hidden rounded-[24px_8px_24px_8px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235] md:grid-cols-[0.85fr_1.15fr]">
            <div className="bg-muted/65 p-4 sm:p-6 md:flex md:items-start lg:p-8">
              <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[18px_6px_18px_6px] bg-muted">
                <Image src={profile.photo} alt={profile.name} fill preload sizes="(min-width: 1150px) 435px, (min-width: 768px) 42vw, (min-width: 640px) 448px, 100vw" className="object-cover" style={{ objectPosition: profile.photoPosition }} />
              </div>
            </div>

            <div className="min-w-0 p-5 sm:p-8 lg:p-10">
              <p className="mb-2 text-sm font-semibold text-primary">{profile.role}</p>
              <h1 id="profile-heading" className={heading + " text-balance text-[clamp(2.3rem,5vw,4rem)]"}>
                <span className="text-gradient-cyan">{profile.name}</span>
              </h1>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">{profile.bio}</p>

              <section aria-labelledby="expertise-heading" className="mt-6">
                <h2 id="expertise-heading" className={heading + " text-lg"}>
                  Areas of <span className="text-gradient-cyan">Expertise</span>
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {profile.expertise.map((skill) => (
                    <li key={skill} className="rounded-md border border-border bg-background/65 px-3 py-1.5 text-sm text-muted-foreground">{skill}</li>
                  ))}
                </ul>
              </section>

              <div className="mt-7 flex flex-wrap gap-2">
                <a href={contactFile} download={profile.contactFilename} data-home-button="" className={action + " bg-primary text-primary-foreground hover:bg-primary/90"}>
                  <Download aria-hidden="true" size={17} /> Save Contact
                </a>
                {profile.booking && (
                  <Link href={profile.booking} data-home-button="" className={secondary}>
                    Book a Consultation <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
                  </Link>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-1 border-t border-border pt-3">
                <a href={"mailto:" + profile.email} data-home-control="" className={linkStyle}>
                  <Mail aria-hidden="true" size={16} /> Email
                </a>
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" data-home-control="" className={linkStyle}>
                    <Linkedin aria-hidden="true" size={16} /> {profile.linkedinLabel ?? "LinkedIn"}
                  </a>
                )}
                <Link href={profile.website} data-home-control="" className={linkStyle}>
                  <Globe aria-hidden="true" size={16} /> Website
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>
      <HomepageFooter topHref="#profile-top" />
    </div>
  );
}
