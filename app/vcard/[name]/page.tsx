import Image from "next/image";
import { notFound } from "next/navigation";
import { Globe, Linkedin, Mail, Phone } from "lucide-react";
import cardStyles from "@/components/HomepageCards.module.css";
import { vCardsData } from "@/data/vcards";

export default async function VcardPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!Object.hasOwn(vCardsData, name)) notFound();
  const profile = vCardsData[name as keyof typeof vCardsData];
  if ("hidden" in profile && profile.hidden) notFound();

  const phoneOnly = "phoneOnly" in profile && profile.phoneOnly;
  const links = [
    { icon: Phone, label: phoneOnly ? "Call" : "WhatsApp", href: phoneOnly ? "tel:" + profile.whatsapp : "https://wa.me/" + profile.whatsapp.slice(1) },
    { icon: Mail, label: "Email", href: "mailto:" + profile.email },
    { icon: Globe, label: "Website", href: profile.website },
    { icon: Linkedin, label: "Company LinkedIn", href: profile.linkedin },
  ];

  return (
    <main className={cardStyles.cards + " grid min-h-dvh place-items-center bg-background px-5 py-16"}>
      <article className="w-full max-w-sm rounded-[24px_8px_24px_8px] border border-border bg-card p-6 text-center dark:border-[#2b4052] dark:bg-[#122235] sm:p-8">
        <Image src={profile.image} alt={profile.name} width={144} height={144} preload className="mx-auto size-36 rounded-[18px_6px_18px_6px] border border-border object-cover object-top" />
        <h1 className="mt-5 text-balance text-3xl font-bold leading-tight [font-family:'Space_Grotesk',sans-serif]">
          <span className="text-gradient-cyan">{profile.name}</span>
        </h1>
        <p className="mt-2 text-sm font-semibold text-muted-foreground">{profile.title}</p>
        <ul className="mt-6 grid grid-cols-2 gap-2">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a href={href} data-home-control="" className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-2 text-sm font-semibold text-foreground hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <Icon size={16} aria-hidden="true" className="shrink-0 text-primary" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
