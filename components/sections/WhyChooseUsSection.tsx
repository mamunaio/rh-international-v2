import { Shield, Users, Clock, Award, Headphones, Globe, CheckCircle2 } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "End-to-End Solutions",
    desc: "We handle the heavy lifting. From winning government tenders to launching your digital platforms, we manage everything so you can focus solely on your growth.",
    stat: "7+",
    statLabel: "Service Verticals",
  },
  {
    icon: Globe,
    title: "Global Reach, Local Expertise",
    desc: "We operate globally but understand the local market perfectly. No matter where your business is, we have the right connections and insights to help you succeed.",
    stat: "5+",
    statLabel: "Countries",
  },
  {
    icon: Users,
    title: "Dedicated Account Teams",
    desc: "No generic call centers or automated replies. You get a dedicated team of experts who actually listen and stay with you from start to finish.",
    stat: "100%",
    statLabel: "Dedicated Support",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    desc: "We let our work speak for itself. Over 100 successful projects delivered with clients who trust us and keep coming back for more.",
    stat: "100+",
    statLabel: "Projects Delivered",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "In business, we know time is money. Our streamlined process ensures industry-leading delivery times without ever cutting corners on quality.",
    stat: "2x",
    statLabel: "Faster Delivery",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Got an urgent issue across different time zones? We’ve got your back. Our team is always online to ensure your business operations never hit pause.",
    stat: "24/7",
    statLabel: "Availability",
  },
];

const trustBadges = ["ISO Certified Processes", "Government-Approved Vendor", "Multi-Currency Operations"];

export default function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="relative z-10 px-5 py-14 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[68rem]">
        <div className="mb-7 grid items-end gap-5 sm:mb-9 lg:grid-cols-[1fr_auto] lg:gap-8">
          <h2
            id="why-choose-us-heading"
            className="max-w-2xl text-balance text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-foreground"
          >
            Why Businesses Choose <span className="text-gradient-cyan">RH International</span>
          </h2>

          <ul className="grid gap-2.5 rounded-[16px_5px_16px_5px] border border-border bg-card px-4 py-3.5 dark:border-[#2b4052] dark:bg-[#122235] sm:flex sm:flex-wrap sm:gap-x-5 lg:grid">
            {trustBadges.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-foreground/80">
                <CheckCircle2 aria-hidden="true" size={16} className="shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, desc, stat, statLabel }) => (
            <li
              key={title}
              data-home-card=""
              className="grid h-full grid-rows-[auto_1fr_auto] gap-4 rounded-[20px_6px_20px_6px] border border-border bg-card p-5 shadow-[0_12px_28px_-22px_rgba(0,0,0,0.65)] dark:border-[#2b4052] dark:bg-[#122235] sm:p-6"
            >
              <div data-home-card-icon="" className="grid size-11 place-items-center rounded-[12px_5px_12px_5px] border border-primary/25 bg-primary/10">
                <Icon aria-hidden="true" size={21} strokeWidth={1.75} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold leading-tight tracking-tight text-foreground sm:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
              <dl className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t border-border pt-3.5 dark:border-white/10">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <dt className="order-2 text-xs font-medium text-muted-foreground">{statLabel}</dt>
                  <dd className="order-1 text-2xl font-bold leading-none text-gradient-cyan sm:text-[1.75rem]">{stat}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
