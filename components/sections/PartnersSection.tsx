import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, UsersRound, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Organization = { name: string; href: string } & (
  | { logo: string; wordmark?: never }
  | { wordmark: { lines: [string, string] } & ({ logo: string } | { icon: LucideIcon }); logo?: never }
);

const investors: Organization[] = [
  { name: "CMC", logo: "/images/partners/cmc.png", href: "https://www.cmc.cn/" },
  { name: "Huawei", logo: "/images/partners/huawei.svg", href: "https://www.huawei.com/en/" },
];

const partners: Organization[] = [
  { name: "Bangladesh Computer Council", logo: "/images/partners/bcc.svg", href: "http://bcc.gov.bd/" },
  { name: "ICT Division", logo: "/images/partners/ict.svg", href: "https://ictd.gov.bd/" },
  { name: "Dubai Real Estate", wordmark: { lines: ["Dubai", "Real Estate"], icon: Building2 }, href: "/services/dubai-office" },
  { name: "Real Estate Investors", wordmark: { lines: ["Real Estate", "Investors"], logo: "/images/partners/investors.png" }, href: "/portfolio" },
  { name: "Manpower Exchange", wordmark: { lines: ["Manpower", "Exchange"], icon: UsersRound }, href: "/services/manpower" },
];

function OrganizationGroup({ title, organizations, featured = false }: {
  title: string;
  organizations: Organization[];
  featured?: boolean;
}) {
  return (
    <div>
      <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground sm:text-base">
        {title}
      </h3>
      <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
        {organizations.map((organization) => {
          const external = organization.href.startsWith("http");

          return (
            <li key={organization.name} className={cn(
              "min-w-0 basis-[calc(50%-0.375rem)]",
              featured
                ? "max-w-[16rem]"
                : "sm:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-4rem)/5)]",
            )}>
              <Link
                href={organization.href}
                data-home-card=""
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col gap-2.5 rounded-[18px_6px_18px_6px] border border-border bg-card p-2.5 dark:border-[#2b4052] dark:bg-[#122235] shadow-[0_12px_28px_-22px_rgba(0,0,0,0.65)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-3 sm:p-3"
              >
                <div className={cn(
                  "relative grid h-[4.75rem] place-items-center rounded-[11px_4px_11px_4px] bg-[#e9eff4] px-2 py-2 sm:h-[5.25rem]",
                  featured && "sm:h-24",
                )}>
                  {organization.wordmark ? (
                    <div aria-hidden="true" className="flex items-center justify-center gap-1.5 min-[375px]:gap-2">
                      <span className="relative grid size-7 shrink-0 place-items-center rounded-md border border-[#315069] bg-[#142c42] text-[#a2e4dc] min-[375px]:size-8">
                        {"icon" in organization.wordmark ? (
                          <organization.wordmark.icon size={16} strokeWidth={1.8} />
                        ) : (
                          <Image src={organization.wordmark.logo} alt="" fill sizes="32px" className="object-contain" />
                        )}
                      </span>
                      <span className="grid gap-1 text-left font-semibold uppercase leading-none">
                        <span className="whitespace-nowrap text-[9px] tracking-[0.07em] text-[#142c42] min-[375px]:text-[10px]">
                          {organization.wordmark.lines[0]}
                        </span>
                        <span className="whitespace-nowrap text-[8px] tracking-[0.09em] text-[#27655e] min-[375px]:text-[9px]">
                          {organization.wordmark.lines[1]}
                        </span>
                      </span>
                    </div>
                  ) : (
                    <div className="relative size-full max-w-[9.5rem]">
                      <Image
                        src={organization.logo}
                        alt=""
                        fill
                        sizes={featured ? "(min-width: 640px) 152px, 116px" : "(min-width: 640px) 152px, 104px"}
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
                <div className="flex min-h-9 items-center justify-between gap-1.5 px-0.5 sm:gap-2 sm:px-1">
                  <span className="text-xs font-semibold leading-snug text-foreground sm:text-sm">{organization.name}</span>
                  <ArrowUpRight aria-hidden="true" size={15} className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary motion-reduce:transition-none" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PartnersSection() {
  return (
    <section aria-labelledby="organizations-heading" className="relative z-10 px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[68rem]">
        <h2
          id="organizations-heading"
          className="mx-auto mb-9 max-w-3xl text-balance text-center text-3xl font-bold tracking-tight text-foreground sm:mb-11 sm:text-4xl"
        >
          Trusted By <span className="text-gradient-cyan">Leading Organizations</span>
        </h2>

        <div className="space-y-8 sm:space-y-10">
          <OrganizationGroup title="Our Investors" organizations={investors} featured />
          <OrganizationGroup title="Our Partners" organizations={partners} />
        </div>
      </div>
    </section>
  );
}
