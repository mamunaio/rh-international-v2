import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "IT Solutions",
    desc: "Build secure websites, applications, and cloud infrastructure for your business.",
    path: "/services/it-solution",
    image: "/images/home-services/it.webp",
  },
  {
    title: "Digital & E-Commerce",
    desc: "Grow your brand with digital marketing, design, and scalable online stores.",
    path: "/services/digital-service",
    image: "/images/home-services/digital.webp",
  },
  {
    title: "Solar Panel Service",
    desc: "Solar panel supply, installation, and repairs for homes and businesses.",
    path: "/services/solar-panel",
    image: "/images/home-services/solar.webp",
  },
  {
    title: "Government Tenders",
    desc: "Get support with e-GP bidding, from document preparation to final submission.",
    path: "/services/govt-tender",
    image: "/images/home-services/tenders.webp",
  },
  {
    title: "Travel Consultation",
    desc: "Visa and travel planning support for Portugal, Spain, and Denmark.",
    path: "/services/travel-consultation",
    image: "/images/home-services/travel.webp",
  },
  {
    title: "Global Manpower Solutions",
    desc: "Recruitment and visa documentation support for employers and candidates.",
    path: "/services/manpower",
    image: "/images/home-services/manpower.webp",
  },
];

const cyberSecurity = {
  title: "Cyber Security & Auditing",
  desc: "Identify security gaps with penetration testing, website audits, and infrastructure assessments.",
  path: "/services/cyber-security",
  image: "/images/home-services/cyber.webp",
};

const focusStyle = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-200";

function ServiceCard({ service, wide = false }: { service: (typeof services)[number]; wide?: boolean }) {
  return (
    <li className={cn(wide && "sm:col-span-2 lg:col-span-3")}>
      <Link
        href={service.path}
        data-home-card=""
        className={cn(
          "group grid h-full overflow-hidden rounded-[20px_6px_20px_6px] border border-slate-200 bg-white dark:border-[#25445a] dark:bg-[#102237]",
          focusStyle,
          wide ? "grid-rows-[auto_1fr] sm:grid-cols-[1fr_1fr] sm:grid-rows-1" : "grid-rows-[auto_1fr]",
        )}
      >
        <div className={cn("relative isolate overflow-hidden bg-[#0c1c2e]", wide ? "aspect-[5/3] sm:aspect-auto sm:min-h-60 lg:min-h-72" : "aspect-[5/3]")}>
          <Image
            src={service.image}
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071523]/35 via-transparent to-transparent" />
        </div>

        <div className={cn("relative flex flex-col items-start justify-between gap-4 p-5", wide && "sm:justify-center sm:p-7 lg:p-10")}>
          <div>
            <h3 className={cn("font-bold leading-tight tracking-tight text-foreground [font-family:'Space_Grotesk',sans-serif]", wide ? "text-xl sm:text-2xl lg:text-3xl" : "text-xl")}>
              {service.title}
            </h3>
            <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-slate-700 dark:text-slate-300">{service.desc}</p>
          </div>
          <span aria-hidden="true" className="inline-flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-100">
            Explore service
            <span data-home-card-icon="" className="grid size-7 place-items-center rounded-[8px_3px_8px_3px] border border-teal-200/30 bg-teal-200/10">
              <ArrowUpRight size={14} />
            </span>
          </span>
        </div>
      </Link>
    </li>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="home-services-heading" className="relative z-10 scroll-mt-24 px-5 py-16 text-foreground sm:px-8 lg:py-24">
      <div className="mx-auto max-w-[68rem]">
        <div className="mb-8 flex flex-col items-start gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="home-services-heading" className="max-w-xl text-balance text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] [font-family:'Space_Grotesk',sans-serif]">
            Built for contracts, <span className="text-gradient-cyan">commerce &amp; growth</span>
          </h2>
          <Link href="/services" data-home-button="" className={cn("inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[12px_5px_12px_5px] border border-teal-700/45 dark:border-teal-200/35 px-4 text-sm font-semibold text-foreground transition-colors hover:border-teal-700 hover:bg-teal-700/5 dark:hover:border-teal-200 dark:hover:bg-teal-200/10 motion-reduce:transition-none", focusStyle)}>
            View all services <ArrowUpRight data-home-button-arrow="" aria-hidden="true" size={16} />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.path} service={service} />)}
          <ServiceCard service={cyberSecurity} wide />
        </ul>
      </div>
    </section>
  );
}
