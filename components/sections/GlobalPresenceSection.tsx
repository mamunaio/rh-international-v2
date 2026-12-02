"use client";

import {
  businessPhone,
  businessPhoneHref,
  internationalWeChat,
  internationalWeChatHref,
} from "@/data/contact";
import { Building2, MapPin, Phone, Mail, Globe } from "lucide-react";
import { WeChatIcon } from "@/components/icons/WeChatIcon";
import MarketGlobe from "@/components/MarketGlobe";

const offices = [
  {
    city: "Austin, USA",
    label: "Corporate Office",
    address: "815 Brazos St Ste 500 Austin TX 78701, USA",
    contactType: "wechat" as const,
    phone: internationalWeChat,
    phoneHref: internationalWeChatHref,
    email: "info@rhinternationalsc.com",
    timezone: "CST / GMT-6",
    services: ["Global Strategy", "Corporate Partnerships", "Investments"],
    color: "from-blue-500/20 to-indigo-500/20",
    borderColor: "border-blue-500/30",
    iconColor: "text-blue-500",
    labelColor: "bg-blue-500/20 text-blue-500 border-blue-500/30",
    image: "/images/offices/austin.png",
    span: "lg:col-span-7"
  },
  {
    city: "Dubai, UAE",
    label: "Branch Office",
    address: "57QQ+MJX, Business Bay, Dubai",
    contactType: "wechat" as const,
    phone: internationalWeChat,
    phoneHref: internationalWeChatHref,
    email: "info@rhinternationalsc.com",
    timezone: "GMT+4",
    services: ["Corporate Setup", "Trade Facilitation"],
    color: "from-amber-500/20 to-orange-500/20",
    borderColor: "border-amber-500/30",
    iconColor: "text-amber-500",
    labelColor: "bg-amber-500/20 text-amber-500 border-amber-500/30",
    image: "/images/offices/dubai.png",
    span: "lg:col-span-5"
  },
  {
    city: "Dhaka, Bangladesh",
    label: "Head Office",
    address: "NVB Tower, 66 Rd No-9, Banani, Dhaka 1213",
    contactType: "phone" as const,
    phone: businessPhone,
    phoneHref: businessPhoneHref,
    email: "info@rhinternationalsc.com",
    timezone: "GMT+6",
    services: ["Govt Tenders", "IT & Digital", "Consultation"],
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-500/30",
    iconColor: "text-emerald-500",
    labelColor: "bg-emerald-500/20 text-emerald-500 border-emerald-500/30",
    image: "/images/offices/dhaka.png",
    span: "lg:col-span-7"
  },
  {
    city: "Gazipur, Bangladesh",
    label: "Zone Office",
    address: "Mirer Bazar, Tongi - Kaliganj - Gorashal - Pachdona Rd.",
    contactType: "phone" as const,
    phone: businessPhone,
    phoneHref: businessPhoneHref,
    email: "info@rhinternationalsc.com",
    timezone: "GMT+6",
    services: ["Packaging", "Logistics"],
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
    iconColor: "text-purple-500",
    labelColor: "bg-purple-500/20 text-purple-500 border-purple-500/30",
    image: "/images/offices/gazipur.png",
    span: "lg:col-span-5"
  },
];

const contactLink = "min-w-0 rounded-sm [overflow-wrap:anywhere] underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const GlobalPresenceSection = ({ standalone = false }: { standalone?: boolean }) => {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="global-presence" aria-labelledby="global-presence-heading" className="relative z-10 scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[500px] bg-[radial-gradient(ellipse,hsl(var(--primary)/0.05),transparent_70%)] pointer-events-none" />

      <div className="mx-auto max-w-[68rem]">
        {/* Header */}
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-9">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 mb-6"
          >
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-primary font-bold tracking-widest uppercase">Global Presence</span>
          </div>
          
          <Heading
            id="global-presence-heading"
            className="text-[clamp(2rem,5vw,3.75rem)] font-bold tracking-tight text-foreground mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {standalone ? <>Our <span className="text-gradient-cyan">Global Presence</span></> : <>Local Expertise. <br className="hidden md:block" />
              <span className="text-gradient-cyan">Global Reach.</span></>}
          </Heading>

          <p
            className="text-base text-muted-foreground leading-relaxed"
          >
            From our strategic base in the USA to our Middle East hub in Dubai and operational centers in Bangladesh, our global network accelerates your business growth.
          </p>
        </div>

        <MarketGlobe standalone={standalone} />

        {standalone && (
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-foreground [font-family:'Space_Grotesk',sans-serif] lg:text-4xl">
            Our <span className="text-gradient-cyan">Offices</span>
          </h2>
        )}

        {/* Office details */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          
          {offices.map((office) => (
            <div
              key={office.city}
              data-home-card="photo"
              className={`${office.span} flex flex-col justify-between p-5 sm:p-6 lg:p-8 rounded-[20px_6px_20px_6px] border border-border/20 shadow-2xl relative overflow-hidden`}
            >
              <img
                src={office.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent transition-opacity duration-500" />
              <div className={`absolute inset-0 bg-gradient-to-br ${office.color} mix-blend-overlay opacity-30`} />
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-5 sm:mb-6">
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border mb-4 ${office.labelColor}`}>
                      {office.label}
                    </span>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight drop-shadow-md" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {office.city.includes(', USA') ? (
                        <>
                          {office.city.split(', USA')[0]}<span className="text-lg md:text-xl text-white/70 ml-1 font-medium">, USA</span>
                        </>
                      ) : (
                        office.city
                      )}
                    </h3>
                    <p className="text-gray-300 font-mono mt-2 drop-shadow-sm">{office.timezone}</p>
                  </div>
                  <div data-home-card-icon="" className={`size-10 shrink-0 rounded-xl bg-slate-950/65 dark:bg-background/50 sm:size-12 border border-white/35 dark:border-border/50 flex items-center justify-center ${office.iconColor}`}>
                    <Building2 aria-hidden="true" className="size-5 sm:size-6" />
                  </div>
                </div>

                <div className="space-y-3 mb-5 flex-1 sm:mb-6">
                  <div className="flex items-start gap-3 text-sm text-gray-200">
                    <MapPin className={`w-5 h-5 mt-0.5 shrink-0 ${office.iconColor}`} />
                    {office.address}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-200">
                    {office.contactType === "wechat" ? (
                      <WeChatIcon className={"w-4 h-4 shrink-0 " + office.iconColor} />
                    ) : (
                      <Phone aria-hidden="true" className={"w-4 h-4 shrink-0 " + office.iconColor} />
                    )}
                    <a
                      href={office.phoneHref}
                      className={contactLink}
                      aria-label={office.contactType === "wechat" ? `WeChat ${office.phone}` : `Phone ${office.phone}`}
                      title={office.contactType === "wechat" ? `WeChat: ${office.phone}` : undefined}
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-200">
                    <Mail className={`w-4 h-4 shrink-0 ${office.iconColor}`} />
                    <a href={"mailto:" + office.email} className={contactLink}>{office.email}</a>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/40">
                  <div className="flex flex-wrap gap-2">
                    {office.services.map(s => (
                      <span key={s} className="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/25 bg-slate-950/65 text-slate-100 dark:border-border/30 dark:bg-background/50 dark:text-foreground">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default GlobalPresenceSection;
