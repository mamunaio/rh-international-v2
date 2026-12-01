import { businessPhone, businessPhoneHref } from "@/data/contact";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const contactMethods = [
  { icon: Mail, label: "Email Us", value: "info@rhinternationalsc.com", href: "mailto:info@rhinternationalsc.com", iconStyle: "border-blue-500/20 bg-blue-500/10 text-blue-400" },
  { icon: Phone, label: "Call Us", value: businessPhone, href: businessPhoneHref, iconStyle: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" },
  { icon: MapPin, label: "Global HQ", value: "NVB Tower, Banani, Dhaka", href: "/global-presence", iconStyle: "border-amber-500/20 bg-amber-500/10 text-amber-400" },
];

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const action = "inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-[12px_5px_12px_5px] px-4 py-3 text-center text-base font-bold leading-tight transition-colors motion-reduce:transition-none sm:w-auto sm:px-5";

export default function CTASection() {
  return (
    <section id="contact" aria-labelledby="homepage-cta-heading" className="relative z-10 scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20">
      <div className="relative isolate mx-auto max-w-[68rem] rounded-[24px_8px_24px_8px] border border-border bg-card px-4 py-6 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.55)] dark:border-[#2b4052] dark:bg-[#122235] sm:p-8 lg:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.10),transparent_65%)]" />

        <div className="grid gap-7 lg:grid-cols-[1.25fr_0.9fr] lg:items-center lg:gap-10">
          <div className="min-w-0">
            <h2 id="homepage-cta-heading" className="text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-foreground">
              Let’s Build <br />
              <span className="inline-block text-gradient-cyan">Something Together.</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Tell us about your tender, solar installation, or digital project. We’ll discuss your goals and prepare a tailored proposal within 48 hours.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" data-home-button="" className={cn(action, focus, "bg-primary text-primary-foreground hover:bg-primary/90")}>
                Get a Free Quote <ArrowRight data-home-button-arrow="" aria-hidden="true" size={17} className="shrink-0" />
              </Link>
              <Link href="/services" data-home-button="" className={cn(action, focus, "border border-border bg-card text-foreground hover:border-primary/60 hover:bg-primary/10 dark:border-[#3d5267] dark:bg-[#0e1e30] dark:hover:bg-primary/10")}>
                Explore Services
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-border pt-4 dark:border-white/10">
              <p className="text-sm font-bold text-foreground">Trusted by 100+ clients</p>
              <p className="text-sm text-muted-foreground">Across 5+ countries worldwide</p>
            </div>
          </div>

          <ul aria-label="Contact options" className="min-w-0 space-y-3">
            {contactMethods.map(({ icon: Icon, label, value, href, iconStyle }) => {
              const ContactLink = href.startsWith("/") ? Link : "a";

              return (
                <li key={label}>
                  <ContactLink href={href} data-home-card="" className={cn("group flex min-h-[4.25rem] items-center gap-2.5 rounded-[14px_5px_14px_5px] border border-border bg-background px-3 py-2.5 dark:border-[#2b4052] dark:bg-[#0e1e30] sm:gap-3", focus)}>
                    <span data-home-card-icon="" className={cn("grid size-9 shrink-0 place-items-center rounded-[9px_4px_9px_4px] border sm:size-10", iconStyle)}>
                      <Icon aria-hidden="true" size={17} strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-muted-foreground">{label}</span>
                      <span className="mt-0.5 block break-words text-sm font-bold leading-snug text-foreground sm:text-base">{value}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={15} className="shrink-0 text-muted-foreground group-hover:text-primary" />
                  </ContactLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
