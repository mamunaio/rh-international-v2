import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    role: "CEO, Gulf Trading Corp.",
    text: "We were struggling to navigate the complexities of government bidding. The team at RH International didn't just help us understand the process—they completely handled the documentation and helped us win a massive contract. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sarah Müller",
    role: "Operations Director, EuroTech GmbH",
    text: "Honestly, their IT team exceeded all our expectations. They built our entire e-commerce platform from scratch and even got it delivered ahead of schedule. Since launch, our online traffic has more than tripled. Incredible work.",
    rating: 5,
  },
  {
    name: "Dr. Kamal Hossain",
    role: "Managing Director, Dhaka Exports Ltd.",
    text: "Whether it’s handling large-scale packaging for our exports, they manage everything perfectly. It’s rare to find a partner who takes quality control as seriously as we do. They are our go-to team.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, Global Trends",
    text: "Their digital marketing and branding strategies completely transformed our online presence. The ROI we've seen in just six months is staggering. They truly understand how to engage a modern audience.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Director, Apex Solutions",
    text: "Navigating the European business visa process used to be a nightmare for our executives. Their travel consultation team made the Schengen visa process incredibly smooth and stress-free.",
    rating: 5,
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  const { name, role, text, rating } = testimonial;
  const initials = name.split(" ").filter((word) => !word.endsWith(".")).map((word) => word[0]).join("");

  return (
    <figure data-home-card="" className="flex h-full flex-col rounded-[20px_6px_20px_6px] border border-border bg-card p-5 shadow-[0_12px_28px_-22px_rgba(0,0,0,0.65)] dark:border-[#2b4052] dark:bg-[#122235] sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span data-home-card-icon="" className="grid size-10 place-items-center rounded-[12px_5px_12px_5px] border border-primary/25 bg-primary/10">
          <Quote aria-hidden="true" size={19} strokeWidth={1.75} className="text-primary" />
        </span>
        <span role="img" aria-label={rating + " out of 5 stars"} className="flex gap-1">
          {Array.from({ length: rating }, (_, index) => (
            <Star key={index} aria-hidden="true" size={15} className="fill-amber-400 text-amber-400" />
          ))}
        </span>
      </div>

      <blockquote className="flex-1 text-base leading-[1.65] text-foreground/80">
        <p>“{text}”</p>
      </blockquote>

      <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4 dark:border-white/10">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[11px_4px_11px_4px] border border-primary/25 bg-primary/10 text-xs font-bold text-primary">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-snug text-foreground sm:text-base">{name}</p>
          <p className="mt-1 text-xs font-medium uppercase leading-relaxed tracking-wide text-primary">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="relative z-10 px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-[68rem]">
        <h2
          id="testimonials-heading"
          className="mx-auto mb-7 max-w-3xl text-balance text-center text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.035em] text-foreground sm:mb-9"
        >
          Don’t just take <span className="text-gradient-cyan">our word for it.</span>
        </h2>

        <ul className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name} className="min-w-0 basis-full sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]">
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
