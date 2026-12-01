import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, MapPin, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  { label: "Global Reach", value: "30+ Countries", icon: Globe },
  { label: "Trusted By", value: "500+ Clients", icon: ShieldCheck },
];

const cities = [
  { name: "Dhaka", country: "Bangladesh", image: "/images/hero/dhaka-city.webp", position: "object-[48%_50%]", frame: "mt-6 rounded-[24px_7px_7px_7px] lg:mt-14 lg:rounded-[32px_8px_8px_8px]" },
  { name: "Dubai", country: "United Arab Emirates", image: "/images/hero/dubai-city.webp", position: "object-[50%_42%]", frame: "mb-6 rounded-[7px_7px_24px_7px] lg:mb-14 lg:rounded-[8px_8px_32px_8px]" },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative z-10 isolate overflow-hidden text-foreground dark:text-[#e7ebef] selection:bg-[#254d7e] selection:text-[#e7ebef]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-9 px-5 pb-10 pt-28 sm:px-8 md:grid-cols-2 md:gap-7 md:pb-12 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:pb-14 lg:pt-32 xl:gap-16">
        <div>
          <p className="mb-5 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-800 dark:text-teal-200 sm:text-sm">
            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-teal-700/60 dark:bg-teal-200/70" />
            Your global sourcing partner
          </p>
          <h1
            id="home-hero-heading"
            className="text-[clamp(2rem,8vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.045em] md:text-[clamp(2.35rem,4.8vw,4rem)] lg:text-[clamp(3rem,5.2vw,4.25rem)]"
          >
            <span className="block">We Make</span>
            <span className="block w-fit max-w-full text-gradient-cyan">Global Business</span>
            <span className="block">Easy for You.</span>
          </h1>
          <p className="mt-5 max-w-[29rem] text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
            From government tenders and solar sourcing to IT and digital services, we help businesses get things done across markets.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 max-[360px]:flex-col">
            <Link
              href="/services" data-home-button=""
              className="inline-flex min-h-11 items-center gap-2 rounded-[12px_5px_12px_5px] bg-teal-300 px-4 text-sm font-bold text-[#082a29] hover:bg-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-200 sm:px-5"
            >
              Explore Our Services <ArrowRight data-home-button-arrow="" aria-hidden="true" size={16} />
            </Link>
            <Link
              href="/contact" data-home-button=""
              className="inline-flex min-h-11 items-center rounded-[12px_5px_12px_5px] border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-white/35 dark:bg-[#071523]/80 dark:text-white dark:hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-200 sm:px-5"
            >
              Let’s Talk
            </Link>
          </div>
          <dl className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-300 dark:border-white/15 pt-5 sm:gap-x-9">
            {highlights.map(({ label, value, icon: Icon }) => (
              <div key={label} className="grid grid-cols-[auto_1fr] items-center gap-x-2">
                <Icon aria-hidden="true" size={17} className="row-span-2 text-teal-800 dark:text-teal-200" />
                <dt className="text-xs text-slate-700 dark:text-slate-200">{label}</dt>
                <dd className="text-sm font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid min-w-0 grid-cols-[1fr_0.9fr] gap-2.5 sm:gap-4 lg:gap-3 xl:gap-4">
          {cities.map((city) => (
            <figure key={city.name} data-home-card="" className={cn("relative min-h-[12rem] overflow-hidden border border-sky-200/25 bg-[#102539] shadow-[0_24px_45px_-30px_#000] sm:min-h-[19rem] lg:min-h-[26rem] xl:min-h-[29rem]", city.frame)}>
              <Image
                src={city.image}
                alt=""
                fill
                priority
                unoptimized
                className={cn("object-cover", city.position)}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/5 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-start text-white gap-1.5 px-2.5 pb-3 sm:gap-2 sm:px-4 sm:pb-4">
                <MapPin aria-hidden="true" size={15} className="mt-1 shrink-0 text-teal-200" />
                <span>
                  <span className="block text-base font-bold leading-tight sm:text-xl">{city.name}</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-slate-200 sm:text-xs">{city.country}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
