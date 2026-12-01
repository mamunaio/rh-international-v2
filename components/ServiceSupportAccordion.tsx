import Image from "next/image";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./ServiceSupportAccordion.module.css";

type ServiceSupportAccordionProps = {
  name: string;
  image: { src: string; alt: string };
  features: readonly { title: string; description: string }[];
  className: string;
};

const typeface = "[font-family:'Space_Grotesk',sans-serif]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export default function ServiceSupportAccordion({ name, image, features, className }: ServiceSupportAccordionProps) {
  return (
    <div className={cn(className, "grid overflow-hidden md:grid-cols-[0.9fr_1.1fr]")}>
      <div className="relative aspect-[16/8] min-w-0 bg-muted md:aspect-auto">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1150px) 490px, (min-width: 768px) 45vw, 100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="divide-y divide-border px-4 py-2 sm:px-6 lg:px-8 lg:py-4">
        {features.map((feature, index) => (
          <details key={feature.title} name={name} open={index === 0} className={cn("group", styles.supportItem)}>
            <summary className={cn(
              "grid min-h-14 cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md py-3 text-start group-open:bg-primary/5 focus-visible:outline-offset-0 [&::-webkit-details-marker]:hidden",
              focus,
            )}>
              <CheckCircle2 aria-hidden="true" size={18} className="text-primary" />
              <span className={cn(typeface, "font-bold leading-snug text-foreground lg:text-lg")}>{feature.title}</span>
              <ChevronDown aria-hidden="true" size={17} className="text-primary group-open:rotate-180 motion-safe:transition-transform" />
            </summary>
            <p className="pb-4 pl-[30px] pr-4 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
