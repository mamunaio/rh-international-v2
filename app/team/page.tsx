"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Award, Briefcase, CalendarDays, Crown, Globe, Heart, Linkedin, Mail, Sparkles, Target, Users } from "lucide-react";
import { useMemo, useRef, useState, useEffect } from "react";
import Link from "next/link";
import { AnimatedCounter } from "@/components/AnimatedCounter";

const leadershipMembers = [
  {
    name: "A.B.M. REZA ISLAM",
    role: "MANAGING DIRECTOR",
    bio: "As the visionary Founder of RH International, A.B.M. REZA ISLAM laid the foundation of our company with a focus on trust, excellence, and global service integration. His leadership continues to guide our strategic direction.",
    shortBio: "Visionary Founder guiding RH International's global strategic direction, trust-first ethos, and cross-border partnerships.",
    initials: "AR",
    image: "/images/team/abm-reza-v2.jpg",
    objectPosition: "center 10%",
    expertise: ["Visionary Leadership", "Global Trade", "Strategic Partnerships"],
    accent: "180 60% 45%",
    slug: "abm-reza",
    hidden: true,
  },
  {
    name: "MD ABU SAMA KIAS",
    role: "CEO & CO- FOUNDER",
    bio: "As the driving force behind RH International, Abu Sama leads with a simple philosophy: build trust through flawless execution. He oversees our global expansion, ensuring that whether it's navigating complex government tenders or delivering high-end digital solutions, our clients always receive world-class results.",
    shortBio: "Drives RH International's global expansion, leading high-stakes government tenders, digital innovation, and client trust through flawless execution.",
    quote: "Build trust through flawless execution. Navigating complex global challenges to deliver world-class results for our partners.",
    initials: "MAS",
    image: "/images/team/kias-portrait.png",
    objectPosition: "center 15%",
    expertise: ["Global Strategy", "Govt e-GP Tenders", "B2B Expansion", "Digital Innovation"],
    accent: "213 55% 50%",
    slug: "abu-sama-kias",
    email: "a.kias@rhinternationalsc.com",
    linkedin: "https://www.linkedin.com/company/113504182",
  },
];

const teamMembers = [
  {
    name: "Md Mamun Hossain",
    role: "Chief Technology Officer (CTO)",
    bio: "As the Chief Technology Officer at RH International Sourcing Center, Mamun drives the digital strategy across the company’s global operations. Working closely with the executive team, he ensures all technology initiatives perfectly align with broader business goals, from government tenders to travel consultation and procurement. He oversees the architecture of the company’s digital platforms and performance-tracking systems, enabling data-driven decisions that strengthen international service delivery.",
    shortBio: "Drives RH International's global digital strategy, enterprise platform architecture, and IT operations across tenders and services.",
    initials: "MH",
    image: "/images/team/mamun.jpg",
    objectPosition: "center 15%",
    expertise: ["Digital Strategy", "IT Operations", "Enterprise Architecture"],
    accent: "280 65% 55%",
    slug: "md-mamun-hossain",
    email: "mamun@rhinternationalsc.com",
    linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
  },
  {
    name: "Fahim Hasan",
    role: "Operations Manager",
    bio: "Fahim oversees our daily operations, ensuring that all our internal processes and client deliverables run smoothly, efficiently, and on schedule.",
    shortBio: "Oversees daily international operations, ensuring all internal processes, logistics, and client deliverables execute smoothly on schedule.",
    initials: "FH",
    image: "/images/team/Fahim-Hasan.jpeg",
    objectPosition: "center 10%",
    expertise: ["Operations Management", "Process Optimization", "Client Relations"],
    accent: "35 85% 55%",
    slug: "fahim-hasan",
    email: "fahim@rhinternationalsc.com",
    linkedin: "https://www.linkedin.com/in/fahim-hasan003",
  },
  {
    name: "Sheikh Fozle Rabby",
    role: "Office Executive",
    bio: "Rabby is the backbone of our office management. He brings precision and dedication to our daily administrative tasks, ensuring a productive environment for everyone.",
    shortBio: "Leads administrative workflow coordination, office management, and executive support to maintain an agile and productive environment.",
    initials: "MFR",
    image: "/images/team/MD.Fozle Rabbi.jpeg",
    objectPosition: "center 15%",
    expertise: ["Office Administration", "Team Support", "Workflow Management"],
    accent: "340 70% 55%",
    slug: "fazly-rabbi",
    email: "Sheikfazlerabbi101@gmail.com",
    linkedin: "https://www.linkedin.com/company/113504182",
  },
];

const values = [
  {
    icon: Target,
    title: "Result-Oriented",
    description: "We don't just talk about goals we deliver them. Every decision we make is focused on creating a measurable and positive impact on your business's bottom line.",
  },
  {
    icon: Heart,
    title: "Your Growth is Ours",
    description: "We treat your business like our own. We build lasting partnerships by putting your long-term success above short-term wins.",
  },
  {
    icon: Sparkles,
    title: "Always Adapting",
    description: "The global market moves fast, and so do we. From modern tech stacks (like Next.js) to advanced sourcing strategies, we constantly evolve to keep you ahead of the competition.",
  },
  {
    icon: Award,
    title: "Zero Compromise",
    description: "Whether it's managing complex supply chains flawlessly or deploying a secure e-commerce platform, we hold ourselves to the highest standard. No shortcuts, just pure quality.",
  },
];

const highlights = [
  { value: "65+", label: "Team Members" },
  { value: "5+", label: "Countries" },
  { value: "8+", label: "Years Experience" },
  { value: "100+", label: "Projects Delivered" },
];

// Particles
const HeroParticles = () => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(
    () => Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 4,
    })),
    []
  );

  if (!mounted) return null;
  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -60, -120], opacity: [0, 0.2, 0], scale: [0, 1, 0.5] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

// Executive Leadership Spotlight Card (Wide Horizontal Bento)
const LeadershipSpotlightCard = ({ leader }: { leader: any }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 30 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="w-full max-w-5xl mx-auto group relative"
    >
      {/* Outer interactive ambient gradient glow */}
      <div
        className="absolute -inset-1 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none"
        style={{
          background: `linear-gradient(135deg, hsl(${leader.accent} / 0.35), transparent 50%, hsl(var(--primary) / 0.25))`
        }}
      />

      <div className="relative rounded-[2.5rem] border border-border/30 bg-card/40 backdrop-blur-2xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:border-primary/40 group-hover:bg-card/50">
        {/* Top multi-color accent line */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, transparent, hsl(${leader.accent}), hsl(var(--primary)), transparent)` }}
        />

        {/* Ambient background glow inside card */}
        <div
          className="absolute -top-24 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ background: `radial-gradient(circle, hsl(${leader.accent} / 0.15), transparent 70%)` }}
        />

        <div className="p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Portrait Showcase (md:col-span-5) */}
            <div className="md:col-span-5 relative">
              <div className="relative w-full aspect-[4/4.8] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-primary/15 via-background/40 to-background shadow-2xl">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: leader.objectPosition || "center 15%" }}
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent pointer-events-none" />

                {/* Top-Right Quick Connect Badges */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                  {leader.linkedin && (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-9 h-9 rounded-full bg-background/85 backdrop-blur-md border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:scale-110 transition-all shadow-lg"
                      title="LinkedIn Profile"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {leader.email && (
                    <a
                      href={`mailto:${leader.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="w-9 h-9 rounded-full bg-background/85 backdrop-blur-md border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:scale-110 transition-all shadow-lg"
                      title="Send Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Bottom Status & Role Chips */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/85 backdrop-blur-md border border-white/10 text-xs font-semibold text-primary shadow-lg">
                    <Crown className="w-3.5 h-3.5 text-primary" />
                    Chief Executive
                  </span>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/85 backdrop-blur-md border border-white/10 text-[10px] font-medium text-emerald-400 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Founder Story & Leadership (md:col-span-7) */}
            <div className="md:col-span-7 flex flex-col justify-center">
              {/* Badge */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  {leader.role}
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary/30 border border-border/40 text-xs font-medium text-muted-foreground">
                  Co-Founder & Strategist
                </span>
              </div>

              {/* Leader Name */}
              <h3
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight group-hover:text-primary transition-colors duration-300"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {leader.name}
              </h3>

              {/* Leadership Philosophy Quote */}
              <div className="border-l-2 border-primary/50 pl-4 py-1.5 mb-5 bg-primary/5 rounded-r-xl">
                <p className="text-sm sm:text-base font-medium text-foreground/90 italic leading-relaxed">
                  &ldquo;{leader.quote}&rdquo;
                </p>
              </div>

              {/* Full Executive Bio */}
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                {leader.bio}
              </p>

              {/* Expertise Tags */}
              <div className="mb-8">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Core Specializations</div>
                <div className="flex flex-wrap gap-2">
                  {leader.expertise.map((skill: string) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium rounded-xl border border-border/40 bg-secondary/25 text-foreground/85 hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dual Action CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link href={`/profile/${leader.slug}`} className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 px-6 rounded-xl border border-primary/30 bg-primary/10 text-primary text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_25px_hsl(var(--primary)/0.35)] transition-all duration-300"
                  >
                    View Executive Profile
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </Link>

                <Link href={`/booking?expert=${leader.slug}`} className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary to-rh-green text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition-all duration-300"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Book Meeting with CEO
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 3D tilt card for member
const TeamCard = ({ member, index }: { member: any; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 30 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="w-full max-w-sm group h-full"
    >
      {/* Outer interactive border glow */}
      <div
        className="absolute -inset-px rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm pointer-events-none"
        style={{
          background: `linear-gradient(135deg, hsl(${member.accent} / 0.45), transparent 60%, hsl(var(--primary) / 0.35))`
        }}
      />

      <div className="relative rounded-[2rem] border border-border/25 bg-card/35 backdrop-blur-xl overflow-hidden flex flex-col h-full shadow-2xl transition-all duration-500 group-hover:border-primary/40 group-hover:bg-card/50">
        {/* Top accent line */}
        <motion.div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, transparent, hsl(${member.accent}), transparent)` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Ambient background glow on hover */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ background: `radial-gradient(circle, hsl(${member.accent} / 0.14), transparent 70%)` }}
        />

        {/* 1. Portrait Header Frame */}
        <div className="relative w-full aspect-[4/3.7] overflow-hidden bg-gradient-to-b from-primary/10 via-background/40 to-card">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ objectPosition: member.objectPosition || "center 15%" }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/30">
              <span className="text-4xl font-bold text-gradient-cyan" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {member.initials}
              </span>
            </div>
          )}

          {/* Smooth bottom gradient overlay into card body */}
          <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/30 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none" />

          {/* Floating Role Badge */}
          <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/85 backdrop-blur-md border border-white/10 text-xs font-semibold text-primary shadow-lg">
              <Briefcase className="w-3 h-3 text-primary" />
              {member.role}
            </span>
          </div>

          {/* Floating Quick Action Icons */}
          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-8 h-8 rounded-full bg-background/85 backdrop-blur-md border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:scale-110 transition-all shadow-lg"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            )}
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                onClick={(e) => e.stopPropagation()}
                className="w-8 h-8 rounded-full bg-background/85 backdrop-blur-md border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:scale-110 transition-all shadow-lg"
                title="Send Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Active Status Badge */}
          <div className="absolute bottom-3 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-[10px] font-medium text-emerald-400 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active
          </div>
        </div>

        {/* 2. Card Content Body */}
        <div className="p-6 pt-3 flex flex-col flex-grow relative z-10">
          {/* Member Name */}
          <h3
            className="text-2xl font-bold text-foreground mb-2 tracking-tight group-hover:text-primary transition-colors duration-300"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {member.name}
          </h3>

          {/* Balanced Bio Snippet */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-5 min-h-[4.2rem] line-clamp-3">
            {member.shortBio || member.bio}
          </p>

          {/* Expertise Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {member.expertise.map((skill: string, idx: number) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                whileHover={{ scale: 1.05, borderColor: `hsl(${member.accent} / 0.5)` }}
                className="px-2.5 py-1 text-[11px] font-medium rounded-lg border border-border/35 bg-secondary/25 text-foreground/85 group-hover:border-primary/25 transition-all"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* View Full Profile CTA */}
          <Link href={`/profile/${member.slug}`} className="mt-auto block">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl border border-primary/25 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent text-primary text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_25px_hsl(var(--primary)/0.35)] transition-all duration-300"
            >
              View Full Profile
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const Team = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 md:pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.15, 0.9, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.08),transparent_60%)] blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -60, 40, 0], y: [0, 30, -50, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,hsl(210_50%_50%/0.06),transparent_60%)] blur-3xl"
          />
          <HeroParticles />
        </div>

        <div className="max-w-6xl mx-auto relative text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-primary/25 bg-primary/5 backdrop-blur-sm mb-8"
          >
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
              <Users className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-xs text-primary font-semibold tracking-wider uppercase">Our Team</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {"The Minds Behind".split("").map((char, i) => (
              <motion.span
                key={i}
                className="inline-block text-foreground"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.03, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
            <br />
            <motion.span
              className="text-gradient-cyan inline-block"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              RH International
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="text-muted-foreground text-base max-w-2xl mx-auto leading-relaxed"
          >
            We are more than just a multi-service company. We are a dedicated team of problem-solvers, tech innovators, and global strategists working together to turn your most ambitious business goals into reality.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {highlights.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary) / 0.3)" }}
                className="p-5 rounded-2xl border border-border/15 bg-card/20 backdrop-blur-sm text-center"
              >
                <div className="text-2xl font-bold text-gradient-cyan" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section className="relative z-10 py-12 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Leadership <span className="text-gradient-cyan">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Driving our global strategy with hands-on expertise and a passion for excellence</p>
          </motion.div>

          <div className="w-full">
            {leadershipMembers
              .filter((member) => !member.hidden)
              .map((leader) => (
                <LeadershipSpotlightCard key={leader.name} leader={leader} />
              ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="relative z-10 py-12 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Our <span className="text-gradient-cyan">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">The dedicated professionals working together to turn your ambitious goals into reality.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {teamMembers
              .filter((member) => !(member as any).hidden)
              .map((member, i) => (
                <TeamCard key={member.name} member={member} index={i} />
              ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        />
      </div>

      {/* Our Values */}
      <section className="relative z-10 py-12 md:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Our <span className="text-gradient-cyan">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">The core principles that define how we work, how we build software, and how we treat our clients.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, borderColor: "hsl(var(--primary) / 0.3)" }}
                className="rounded-2xl border border-border/15 bg-card/25 backdrop-blur-sm p-7 group relative overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.06),transparent_70%)] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5"
                  >
                    <value.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="relative z-10 py-12 md:py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-border/15 bg-card/20 backdrop-blur-sm p-12 md:p-16 text-center relative overflow-hidden"
          >
            {/* Background orb */}
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.04, 0.08, 0.04] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)),transparent_60%)] blur-3xl"
            />

            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Want to Build the <span className="text-gradient-cyan">Future with Us?</span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-8 leading-relaxed">
                We are always on the lookout for bold thinkers, tech enthusiasts, and global strategists. If you're passionate about making a real impact, we’d love to hear from you.
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Team;
