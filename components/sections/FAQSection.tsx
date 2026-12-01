"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "What exactly does RH International do?",
    a: "Think of us as your all-in-one business growth partner. We handle everything from winning government tenders and solar panel installations, to building ultra-modern IT & e-commerce platforms, and even managing European travel visas.",
  },
  {
    q: "Where are you located, and which countries do you serve?",
    a: "Our main corporate hubs are in Dhaka, Bangladesh, and Dubai, UAE. However, through our strong global network, we actively serve clients worldwide, with a specialized focus on Europe (Portugal, Spain, Denmark) and the Middle East.",
  },
  {
    q: "I'm interested. How do we start working together?",
    a: "It’s super easy! Just hit the 'Get a Quote' or 'Contact' button. We’ll jump on a quick consultation call to understand your needs and give you a clear, tailored action plan within 48 hours.",
  },
  {
    q: "Do you only manage government tenders locally?",
    a: "While we have deep expertise in the Bangladeshi e-GP system, our sourcing and procurement capabilities extend globally. We help businesses prepare documents, bid strategically, and win high-value contracts seamlessly.",
  },
  {
    q: "How fast can you deliver bulk packaging orders?",
    a: "We move fast! Standard items like PVC cards are usually ready within 5-7 business days. For massive bulk orders or custom bags, we’ll give you a precise and realistic timeline upfront so your business never faces delays.",
  },
  {
    q: "What happens after our project is finished? Do you still provide support?",
    a: "Absolutely. We don't just deliver and disappear. Whether it's IT maintenance, digital marketing, or future sourcing needs, your dedicated account manager will be available 24/7 to support your ongoing growth.",
  },
];

export default function FAQSection() {
  return (
    <section aria-labelledby="faq-heading" className="relative z-10 px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[68rem] gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-10 xl:gap-x-14">
        <div className="max-w-md">
          <h2
            id="faq-heading"
            className="text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-foreground lg:text-[clamp(2.5rem,3.5vw,3.25rem)]"
          >
            Frequently <br /><span className="inline-block text-gradient-cyan">Asked Questions.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Find answers about our services, getting started, delivery timelines, and support.
          </p>
        </div>

        <Accordion
          type="single"
          defaultValue="faq-1"
          collapsible
          className="min-w-0 space-y-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 motion-reduce:[&_[data-state]]:animate-none"
        >
          {faqs.map(({ q, a }, index) => (
            <AccordionItem
              key={q}
              value={"faq-" + (index + 1)}
              data-home-card="accordion"
              className="rounded-[16px_5px_16px_5px] border border-border bg-card dark:border-[#2b4052] dark:bg-[#122235] data-[state=open]:border-primary/50"
            >
              <AccordionTrigger data-home-control="" className="group min-h-[3.75rem] gap-3 rounded-[16px_5px_16px_5px] px-4 py-3 text-left text-base font-bold leading-snug text-foreground/80 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary data-[state=open]:text-foreground sm:min-h-[4.25rem] sm:px-5 sm:text-lg [&>svg]:size-8 [&>svg]:rounded-md [&>svg]:border [&>svg]:border-primary/25 [&>svg]:bg-primary/10 [&>svg]:p-1.5 [&>svg]:text-primary motion-reduce:[&>svg]:transition-none">
                {q}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-0 sm:px-5 sm:pb-5">
                <p className="border-t border-border pt-3 text-base leading-[1.65] text-muted-foreground dark:border-white/10">
                  {a}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div data-home-card="" className="max-w-md rounded-[16px_5px_16px_5px] border border-border bg-card p-4 dark:border-[#2b4052] dark:bg-[#122235] lg:col-start-1 lg:row-start-2 sm:p-5">
          <p className="text-sm text-muted-foreground">Still have a question?</p>
          <Link
            href="/contact" data-home-button=""
            className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-md text-base font-bold text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Ask a Question <ArrowUpRight data-home-button-arrow="" aria-hidden="true" size={17} className="text-primary" />
          </Link>
        </div>
      </div>
    </section>
  );
}
