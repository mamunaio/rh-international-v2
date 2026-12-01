import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import GlobalPresenceSection from "@/components/sections/GlobalPresenceSection";
import cardStyles from "@/components/HomepageCards.module.css";

const markets = [
  { slug: "usa", name: "United States", role: "Corporate office" },
  { slug: "bangladesh", name: "Bangladesh", role: "Headquarters and operations" },
  { slug: "uae", name: "United Arab Emirates", role: "Middle East sourcing hub" },
  { slug: "portugal", name: "Portugal", role: "Visa and travel advisory" },
  { slug: "spain", name: "Spain", role: "Visa and travel advisory" },
  { slug: "denmark", name: "Denmark", role: "Visa and travel advisory" },
];

const container = "mx-auto max-w-[68rem]";
const heading = "text-3xl font-bold tracking-tight text-foreground [font-family:'Space_Grotesk',sans-serif] lg:text-4xl";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = " focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function GlobalPresence() {
  return (
    <div id="global-presence-top" className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <Navbar />
      <main className="pt-14 sm:pt-16">
        <GlobalPresenceSection standalone />
        <section aria-labelledby="global-markets-heading" className="px-5 pb-10 sm:px-8 lg:pb-14">
          <div className={container}>
            <h2 id="global-markets-heading" className={heading + " mb-5"}>
              Browse by <span className="text-gradient-cyan">Country</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {markets.map(({ slug, name, role }) => (
                <li key={slug}>
                  <Link href={"/countries/" + slug} data-home-card="" className={panel + " group flex h-full items-center justify-between gap-3 p-5" + focus}>
                    <span>
                      <span className="block font-bold text-foreground">{name}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{role}</span>
                    </span>
                    <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="global-contact-heading" className="px-5 pb-12 sm:px-8 lg:pb-16">
          <div className={container + " " + panel + " flex flex-col items-start gap-5 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between"}>
            <div>
              <h2 id="global-contact-heading" className={heading}>
                Connect with <span className="text-gradient-cyan">Our Team</span>
              </h2>
              <p className="mt-3 max-w-[55ch] leading-relaxed text-muted-foreground">
                Tell us which market or service you’re interested in so we can direct your inquiry.
              </p>
            </div>
            <Link href="/contact" data-home-button="" className={"inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[12px_5px_12px_5px] bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90" + focus}>
              Contact Us <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
            </Link>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#global-presence-top" />
    </div>
  );
}
