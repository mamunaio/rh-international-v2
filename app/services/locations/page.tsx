import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, MapPin } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";

const offices = [
  { city: "Dhaka", country: "Bangladesh", role: "Head Office", address: "NVB Tower, 66 Rd No-9, Banani, Dhaka 1213", image: "/images/offices/dhaka.png", services: "Government tenders, IT, and consulting" },
  { city: "Dubai", country: "UAE", role: "Branch Office", address: "57QQ+MJX, Business Bay, Dubai", image: "/images/offices/dubai.png", services: "Company setup, trade, and sourcing", href: "/services/dubai-office" },
  { city: "Austin", country: "USA", role: "Corporate Office", address: "815 Brazos St Ste 500 Austin TX 78701, USA", image: "/images/offices/austin.png", services: "Global strategy and corporate partnerships" },
  { city: "Gazipur", country: "Bangladesh", role: "Zone Office", address: "Mirer Bazar, Tongi - Kaliganj - Gorashal - Pachdona Rd.", image: "/images/offices/gazipur.png", services: "Packaging and logistics" },
];

const container = "mx-auto w-full max-w-[68rem]";
const section = "px-5 py-9 sm:px-8 lg:py-13";
const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-5 py-2.5 text-sm font-bold";

export default function Locations() {
  return (
    <div id="service-locations-top" className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <Navbar />
      <main className="relative z-10">
        <section aria-labelledby="locations-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/services" className={"inline-flex min-h-11 items-center hover:text-primary " + focus}>Services</Link>
              <ChevronRight aria-hidden="true" size={15} />
              <span aria-current="page" className="font-medium text-foreground">Office Locations</span>
            </nav>
            <div className={panel + " p-6 sm:p-9 lg:p-12"}>
              <h1 id="locations-heading" className={heading + " text-[clamp(2.5rem,6vw,4.75rem)]"}>
                Our <span className="text-gradient-cyan">Office Locations</span>
              </h1>
              <p className="mt-4 max-w-[56ch] leading-relaxed text-muted-foreground">
                Find our offices in Bangladesh, the UAE, and the United States, and see what each location can help you with.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="office-directory-heading" className={section}>
          <div className={container}>
            <h2 id="office-directory-heading" className={heading + " mb-5 text-3xl lg:mb-7 lg:text-4xl"}>
              Find an <span className="text-gradient-cyan">Office</span>
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {offices.map((office) => (
                <article key={office.city} data-home-card="" className={panel + " flex flex-col overflow-hidden"}>
                  <div className="relative aspect-[2/1] bg-muted">
                    <Image src={office.image} alt="" fill sizes="(min-width: 1150px) 534px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col items-start p-5 sm:p-7">
                    <p className="mb-2 text-xs font-bold tracking-widest text-primary uppercase">{office.role}</p>
                    <h3 className={heading + " text-2xl"}>
                      <span className="text-gradient-cyan">{office.city}</span>, {office.country}
                    </h3>
                    <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-foreground">
                      <MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-primary" /> {office.address}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{office.services}</p>
                    {office.href && (
                      <Link href={office.href} className={"mt-4 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-primary hover:underline " + focus}>
                        Explore Dubai Office <ArrowRight aria-hidden="true" size={16} />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="locations-contact-heading" className={section}>
          <div className={container + " " + panel + " p-6 sm:p-9"}>
            <h2 id="locations-contact-heading" className={heading + " text-3xl lg:text-4xl"}>
              Connect with <span className="text-gradient-cyan">Our Team</span>
            </h2>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
              Tell us which office or service you’re interested in so we can direct your inquiry.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" data-home-button="" className={button + " bg-primary text-primary-foreground hover:bg-primary/90 " + focus}>Contact Us</Link>
              <Link href="/global-presence" data-home-button="" className={button + " border border-border hover:bg-primary/5 " + focus}>Explore Our Global Presence</Link>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#service-locations-top" />
    </div>
  );
}
