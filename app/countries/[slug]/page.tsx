import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, MapPin, Phone } from "lucide-react";
import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import cardStyles from "@/components/HomepageCards.module.css";
import { businessPhone, businessPhoneHref } from "@/data/contact";

type Market = {
  name: string;
  role: string;
  description: string;
  image: string;
  offices?: { city: string; address: string }[];
  services: { title: string; description: string; href: string }[];
};

const travel = {
  title: "Travel Consultation",
  href: "/services/travel-consultation",
};

const recruitment = {
  title: "Global Manpower Solutions",
  href: "/services/manpower",
};

const markets: Record<string, Market> = {
  usa: {
    name: "United States",
    role: "Austin Corporate Office",
    description: "Our Austin office supports corporate partnerships and coordinates with our technology team on software, e-commerce, and digital projects.",
    image: "/portfolio/countries/usa.png",
    offices: [{ city: "Austin", address: "815 Brazos St Ste 500, Austin, TX 78701, USA" }],
    services: [
      { title: "IT Solutions", description: "Discuss web applications, business software, or digital infrastructure with our technology team.", href: "/services/it-solution" },
      { title: "Digital Service & E-Commerce", description: "Get help planning an online store, improving checkout, or reaching customers through digital marketing.", href: "/services/digital-service" },
    ],
  },
  bangladesh: {
    name: "Bangladesh",
    role: "Headquarters & Operations",
    description: "Our Dhaka headquarters supports procurement and technology projects. Our Gazipur office coordinates packaging and logistics.",
    image: "/portfolio/countries/bangladesh.png",
    offices: [
      { city: "Dhaka", address: "NVB Tower, 66 Rd No-9, Banani, Dhaka 1213" },
      { city: "Gazipur", address: "Mirer Bazar, Tongi - Kaliganj - Gorashal - Pachdona Rd." },
    ],
    services: [
      { title: "Government Tenders", description: "Get support with tender preparation, procurement, and bidding documentation.", href: "/services/govt-tender" },
      { title: "IT Solutions", description: "Discuss software, web development, or infrastructure with our technology team.", href: "/services/it-solution" },
      { title: "Solar Panel Service", description: "Request help with equipment supply, installation, or maintenance for your property.", href: "/services/solar-panel" },
    ],
  },
  uae: {
    name: "United Arab Emirates",
    role: "Dubai Branch Office",
    description: "Our Dubai branch helps businesses plan a UAE market entry, prepare for company setup, and coordinate trade and sourcing.",
    image: "/images/hero/dubai-city.webp",
    offices: [{ city: "Dubai", address: "57QQ+MJX, Business Bay, Dubai" }],
    services: [
      { title: "Dubai Office", description: "Explore company formation support, local administration, trade logistics, and UAE market advisory.", href: "/services/dubai-office" },
    ],
  },
  portugal: {
    name: "Portugal",
    role: "Travel & Recruitment Advisory",
    description: "Get help planning personal or business travel to Portugal, or speak to our recruitment team about employer and candidate support.",
    image: "/portfolio/countries/portugal.png",
    services: [
      { ...travel, description: "Prepare an itinerary and supporting documents for a personal visit, business meeting, or trade event." },
      { ...recruitment, description: "Discuss recruitment needs or ask about current opportunities in Portugal and how to prepare your CV." },
    ],
  },
  spain: {
    name: "Spain",
    role: "Travel & Recruitment Advisory",
    description: "Our team supports travel planning for Spain and helps employers and candidates prepare for the recruitment process.",
    image: "/portfolio/countries/spain.png",
    services: [
      { ...travel, description: "Review your travel plans and supporting documents for a trip, business meeting, or corporate event in Spain." },
      { ...recruitment, description: "Ask about role requirements, candidate documentation, or interview coordination for opportunities in Spain." },
    ],
  },
  denmark: {
    name: "Denmark",
    role: "Travel & Recruitment Advisory",
    description: "Speak to our team about planning a trip to Denmark or coordinating recruitment and candidate preparation.",
    image: "/portfolio/countries/denmark.png",
    services: [
      { ...travel, description: "Get help organizing travel plans, supporting documents, and appointment preparation for a visit to Denmark." },
      { ...recruitment, description: "Discuss employer screening needs or ask what to prepare when applying for available roles in Denmark." },
    ],
  },
};

const container = "mx-auto w-full max-w-[68rem]";
const section = "px-5 py-9 sm:px-8 lg:py-13";
const heading = "text-balance font-bold leading-tight tracking-tight [font-family:'Space_Grotesk',sans-serif]";
const panel = "rounded-[20px_7px_20px_7px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235]";
const focus = "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px_5px_12px_5px] px-5 py-2.5 text-sm font-bold";

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug.toLowerCase();
  if (!Object.hasOwn(markets, slug)) notFound();
  const market = markets[slug];

  return (
    <div id="country-top" className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <Navbar />
      <main>
        <section aria-labelledby="country-heading" className="bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_68%)] px-5 pb-9 pt-24 sm:px-8 lg:pb-13 lg:pt-28">
          <div className={container}>
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground lg:mb-7">
              <Link href="/global-presence" className={"inline-flex min-h-11 items-center hover:text-primary " + focus}>Global Presence</Link>
              <ChevronRight aria-hidden="true" size={15} />
              <span aria-current="page" className="font-medium text-foreground">{market.name}</span>
            </nav>
            <div className={panel + " grid overflow-hidden md:grid-cols-2"}>
              <div className="min-w-0 self-center p-6 sm:p-9 lg:p-12">
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                  <MapPin aria-hidden="true" size={16} className="shrink-0" /> {market.role}
                </p>
                <h1 id="country-heading" className={heading + " text-[clamp(2.4rem,5vw,4.5rem)]"}>
                  <span className="text-gradient-cyan">{market.name}</span>
                </h1>
                <p className="mt-4 max-w-[48ch] leading-relaxed text-muted-foreground">{market.description}</p>
                <Link href="/contact" data-home-button="" className={button + " " + focus + " mt-6 bg-primary text-primary-foreground hover:bg-primary/90"}>
                  Talk to Our Team <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} />
                </Link>
              </div>
              <div className="relative aspect-[16/9] min-h-48 bg-muted md:aspect-auto md:min-h-72">
                <Image src={market.image} alt="" fill preload sizes="(min-width: 1150px) 544px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="country-services-heading" className={section}>
          <div className={container}>
            <h2 id="country-services-heading" className={heading + " mb-5 text-3xl lg:text-4xl"}>
              How We <span className="text-gradient-cyan">Can Help</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {market.services.map(({ title, description, href }) => (
                <li key={href}>
                  <Link href={href} data-home-card="" className={panel + " " + focus + " flex h-full flex-col p-5 sm:p-6"}>
                    <h3 className={heading + " text-xl"}><span className="text-gradient-cyan">{title}</span></h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                    <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Explore service <ArrowRight size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {market.offices && (
          <section aria-labelledby="country-offices-heading" className={section}>
            <div className={container}>
              <h2 id="country-offices-heading" className={heading + " mb-5 text-3xl lg:text-4xl"}>
                Local <span className="text-gradient-cyan">{market.offices.length === 1 ? "Office" : "Offices"}</span>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {market.offices.map(({ city, address }) => (
                  <article key={city} className={panel + " p-5 sm:p-6"}>
                    <h3 className={heading + " text-xl"}><span className="text-gradient-cyan">{city}</span></h3>
                    <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                      <MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-primary" /> {address}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="country-contact-heading" className={section}>
          <div className={container + " " + panel + " p-6 sm:p-9"}>
            <h2 id="country-contact-heading" className={heading + " text-3xl lg:text-4xl"}>
              Connect with <span className="text-gradient-cyan">Our Team</span>
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={businessPhoneHref} data-home-button="" className={button + " " + focus + " border border-border hover:bg-primary/5"}>
                <Phone aria-hidden="true" size={17} className="text-primary" /> {businessPhone}
              </a>
              <Link href="/global-presence" className={button + " " + focus + " text-primary hover:underline"}>Explore Other Markets</Link>
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter topHref="#country-top" />
    </div>
  );
}
