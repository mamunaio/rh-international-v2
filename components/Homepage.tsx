"use client";

import HomepageFooter from "@/components/HomepageFooter";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import dynamic from "next/dynamic";
import { useRef } from "react";
import HomepageGlobe from "@/components/HomepageGlobe";
import styles from "@/components/HomepageGlobe.module.css";
import cardStyles from "@/components/HomepageCards.module.css";

const CaseStudiesSection = dynamic(
  () => import("@/components/sections/CaseStudiesSection"),
);
const CTASection = dynamic(() => import("@/components/sections/CTASection"));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection"));
const GlobalPresenceSection = dynamic(
  () => import("@/components/sections/GlobalPresenceSection"),
);
const PartnersSection = dynamic(
  () => import("@/components/sections/PartnersSection"),
);
const ServicesSection = dynamic(
  () => import("@/components/sections/ServicesSection"),
);
const TestimonialsSection = dynamic(
  () => import("@/components/sections/TestimonialsSection"),
);
const WhyChooseUsSection = dynamic(
  () => import("@/components/sections/WhyChooseUsSection"),
);

const homepageSections = [
  { tone: "hero", Component: HeroSection },
  { tone: "partners", Component: PartnersSection },
  { tone: "services", Component: ServicesSection },
  { tone: "value", Component: WhyChooseUsSection },
  { tone: "work", Component: CaseStudiesSection },
  { tone: "testimonials", Component: TestimonialsSection },
  { tone: "global", Component: GlobalPresenceSection },
  { tone: "faq", Component: FAQSection },
  { tone: "contact", Component: CTASection },
];

export default function Homepage() {
  const pageRef = useRef<HTMLDivElement>(null);

  return (
    <div id="homepage-top" ref={pageRef} className={cardStyles.cards + " relative isolate min-h-screen overflow-x-clip bg-background"}>
      <HomepageGlobe pageRef={pageRef} />
      <Navbar />
      <main id="main-content">
        {homepageSections.map(({ tone, Component }) => (
          <div key={tone} data-home-tone={tone} className={styles.section}>
            <Component />
          </div>
        ))}
      </main>
      <HomepageFooter />
    </div>
  );
}
