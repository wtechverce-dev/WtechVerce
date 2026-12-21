"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Crown,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/ui/Button";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import TextRevealHeading from "@/components/ui/TextRevealHeading";
import NoiseTexture from "@/components/ui/NoiseTexture";
import { founderProfile, specialistMembers } from "@/data/team";

const skillIcons: Record<string, LucideIcon> = {
  "Web Development": Code2,
  "Next.js": Zap,
  "React.js": Layers,
  WordPress: Globe,
  Shopify: ShoppingBag,
  SEO: Search,
  "SaaS Development": Rocket,
  "App Development": Smartphone,
};

const pillarIcons: LucideIcon[] = [Zap, Search, Target];

export default function FounderPageClient() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const spineScaleY = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden relative">
      <NoiseTexture />

      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#FD4F00] via-[#ff8c42] to-[#6C24FA]"
        style={{ scaleX: smoothProgress }}
      />

      {/* ══════════════════════════════════════════
          HERO — EXECUTIVE FOUNDER SPOTLIGHT
      ══════════════════════════════════════════ */}
      <section className="relative pt-36 sm:pt-44 pb-20 sm:pb-28 overflow-hidden">
        {/* Background watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-28 left-1/2 -translate-x-1/2 text-[22vw] font-black uppercase leading-none whitespace-nowrap text-transparent"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.035)" }}
        >
          FOUNDER
        </div>

        {/* Ambient radial lights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-32 w-[560px] h-[560px] bg-[#FD4F00]/12 rounded-full blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -right-32 w-[560px] h-[560px] bg-[#6C24FA]/15 rounded-full blur-[150px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/50 mb-10"
          >
            <Link
              href="/"
              className="hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </Link>
            <span>/</span>
            <Link href="/#team" className="hover:text-white transition-colors">
              Team
            </Link>
            <span>/</span>
            <span className="text-[#FF8833] font-semibold">
              {founderProfile.name}
            </span>
          </motion.nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* LEFT: Narrative, Experience Badge & Stats */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-wrap items-center gap-3 mb-6"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FD4F00]/15 border border-[#FD4F00]/35 text-[#FF8833] text-xs font-bold uppercase tracking-[0.2em]">
                  <Crown className="w-3.5 h-3.5" />
                  {founderProfile.role} · {founderProfile.company}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6C24FA]/15 border border-[#6C24FA]/35 text-[#c4a7ff] text-xs font-bold uppercase tracking-[0.16em]">
                  <Briefcase className="w-3.5 h-3.5" />
                  {founderProfile.experienceBadge}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.2rem] font-black tracking-[-0.04em] leading-[1.02] mb-5"
              >
                <span className="text-white block">Waheed</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] via-[#ff8c42] to-[#6C24FA] block">
                  Ahmed
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-white/60 mb-6"
              >
                {founderProfile.headlineRole}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
                className="text-gray-300 text-lg sm:text-xl leading-relaxed max-w-2xl mb-8"
              >
                {founderProfile.bio}
              </motion.p>

              {/* Key Experience & Leadership Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-9"
              >
                {[
                  {
                    val: "6+ Yrs",
                    label: "Custom Web Dev",
                    color: "#FD4F00",
                  },
                  {
                    val: "8",
                    label: "Core Skills",
                    color: "#a78bfa",
                  },
                  {
                    val: "150+",
                    label: "Clients Served",
                    color: "#ffffff",
                  },
                  {
                    val: "2024",
                    label: "Agency Founded",
                    color: "#FD4F00",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-[#070D18] border border-white/10 px-4 py-4 hover:border-white/25 transition-colors"
                  >
                    <div
                      className="text-2xl sm:text-3xl font-black tracking-tight"
                      style={{ color: stat.color }}
                    >
                      {stat.val}
                    </div>
                    <div className="text-[11px] uppercase tracking-widest text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.34 }}
                className="flex flex-wrap items-center gap-4 mb-7"
              >
                <Button
                  href="/contact"
                  variant="primary"
                  size="lg"
                  filled
                  className="shadow-[0_14px_40px_rgba(253,79,0,0.3)]"
                >
                  Start a Project <ArrowRight className="w-5 h-5" />
                </Button>
                <Button href="/portfolio" variant="outline" size="lg">
                  View Agency Work <ArrowUpRight className="w-5 h-5" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.42 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-400"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FD4F00]" />
                  {founderProfile.location}
                </span>
                <a
                  href={`mailto:${founderProfile.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#6C24FA]" />
                  {founderProfile.email}
                </a>
              </motion.div>
            </div>

            {/* RIGHT: Full Uncropped Executive Portrait Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center"
            >
              <div className="relative w-full max-w-[440px]">
                {/* Outer ambient halo */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#FD4F00]/25 via-transparent to-[#6C24FA]/30 blur-2xl opacity-80"
                />

                {/* Gradient border frame */}
                <div
                  className="relative rounded-[2.1rem] p-[2px]"
                  style={{
                    background:
                      "linear-gradient(145deg, #FD4F00, rgba(255,255,255,0.12) 48%, #6C24FA)",
                  }}
                >
                  <div className="rounded-[calc(2.1rem-2px)] bg-[#060B15] p-3 sm:p-4">
                    {/* Exact 3:4 portrait ratio so 100% of Waheed-Ahmed.png is visible with zero crop */}
                    <div
                      className="relative w-full aspect-[3/4] rounded-[1.5rem] overflow-hidden border border-white/10"
                      style={{ background: founderProfile.backdrop }}
                    >
                      <Image
                        src={founderProfile.image}
                        alt={founderProfile.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 92vw, 440px"
                        className="object-contain object-bottom"
                      />
                    </div>

                    {/* Clean nameplate beneath photo (zero overlap on face or WTechVerce logo) */}
                    <div className="mt-4 px-2 pb-1 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-base sm:text-lg font-black text-white leading-tight">
                          {founderProfile.name}
                        </div>
                        <div className="text-xs text-white/55">
                          Founder &amp; CEO · WTechVerce
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-bold whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        6+ Yrs Exp
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          EXPERTISE MARQUEE STRIP
      ══════════════════════════════════════════ */}
      <div className="border-y border-white/8 py-6 bg-[#040810]">
        <MarqueeTicker
          items={[
            "CUSTOM WEB DEVELOPMENT",
            "NEXT.JS",
            "REACT.JS",
            "WORDPRESS",
            "SHOPIFY",
            "SEO",
            "SAAS DEVELOPMENT",
            "APP DEVELOPMENT",
            "6+ YEARS EXPERIENCE",
          ]}
          speed={38}
          itemClassName="text-white/30 font-bold tracking-widest"
        />
      </div>

      {/* ══════════════════════════════════════════
          ABOUT & LEADERSHIP PILLARS
      ══════════════════════════════════════════ */}
      <section className="py-24 sm:py-28 bg-[#02050A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6C24FA]/30 bg-[#6C24FA]/10 text-[#c4a7ff] text-xs font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              About The Founder
            </span>
            <TextRevealHeading
              as="h2"
              className="text-4xl sm:text-5xl font-black text-white tracking-[-0.03em] leading-[1.08]"
            >
              6+ Years Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] to-[#ff8c42]">
                Custom Web Solutions
              </span>{" "}
              That Scale
            </TextRevealHeading>
            {founderProfile.extendedBio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-gray-300 text-base sm:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="mt-8 p-6 sm:p-8 rounded-3xl bg-[#070D18] border border-[#FD4F00]/25 shadow-[0_0_50px_rgba(253,79,0,0.06)]">
              <p className="text-white text-base sm:text-lg italic leading-relaxed mb-3">
                &ldquo;Great technology isn&apos;t just clean code — it&apos;s
                fast performance, clear strategy, and digital products designed
                to help real businesses grow.&rdquo;
              </p>
              <cite className="not-italic text-sm font-bold text-[#FD4F00]">
                — Waheed Ahmed, Founder &amp; CEO at WTechVerce
              </cite>
            </blockquote>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            {founderProfile.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i] ?? Zap;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="p-6 sm:p-7 rounded-[1.75rem] bg-[#070D18] border border-white/10 hover:border-white/25 transition-colors group"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `${pillar.accent}1f`,
                      color: pillar.accent,
                      border: `1px solid ${pillar.accent}40`,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SKILLS & TECHNICAL EXPERTISE (ALL 8)
      ══════════════════════════════════════════ */}
      <section className="py-24 sm:py-28 bg-[#040810] border-y border-white/5 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#6C24FA]/8 rounded-full blur-[140px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FD4F00]/30 bg-[#FD4F00]/10 text-[#FF8833] text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <Code2 className="w-3.5 h-3.5" />
              Technical Stack &amp; Expertise
            </span>
            <TextRevealHeading
              as="h2"
              className="text-4xl sm:text-5xl font-black text-white tracking-[-0.03em] mb-4"
            >
              Skills &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] to-[#6C24FA]">
                Capabilities
              </span>
            </TextRevealHeading>
            <p className="text-gray-400 text-base sm:text-lg">
              Full-spectrum capabilities spanning custom web development, modern
              JavaScript frameworks, CMS, eCommerce, SEO, SaaS, and app
              engineering.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {founderProfile.skills.map((skill, i) => {
              const Icon = skillIcons[skill.name] ?? Code2;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, delay: i * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative p-6 rounded-[1.75rem] bg-[#070D18] border border-white/10 hover:border-white/25 transition-colors overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-28 h-28 rounded-full opacity-0 group-hover:opacity-35 blur-2xl transition-opacity duration-500"
                    style={{ backgroundColor: skill.accent }}
                  />
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `${skill.accent}1f`,
                        color: skill.accent,
                        border: `1px solid ${skill.accent}45`,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {skill.summary}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          6-YEAR CUSTOM WEB DEVELOPER JOURNEY
      ══════════════════════════════════════════ */}
      <section className="py-24 sm:py-32 bg-[#02050A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6C24FA]/30 bg-[#6C24FA]/10 text-[#c4a7ff] text-xs font-bold uppercase tracking-[0.2em] mb-6">
              <TrendingUp className="w-3.5 h-3.5" />
              6-Year Experience Roadmap
            </span>
            <TextRevealHeading
              as="h2"
              className="text-4xl sm:text-5xl font-black text-white tracking-[-0.03em]"
            >
              Experience &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] to-[#6C24FA]">
                Growth Journey
              </span>
            </TextRevealHeading>
          </motion.div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-12">
            {/* Static track */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-[2px] bg-white/10"
            />
            {/* Scroll-driven animated spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScaleY }}
              className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#FD4F00] via-[#ff8c42] to-[#6C24FA]"
            />

            <div className="space-y-8 sm:space-y-10">
              {founderProfile.journey.map((phase, i) => (
                <motion.div
                  key={phase.step}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, delay: i * 0.1 }}
                  className="relative"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 sm:-left-12 top-7 w-6 h-6 rounded-full flex items-center justify-center bg-[#02050A] border-2"
                    style={{ borderColor: phase.accent }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: phase.accent }}
                    />
                  </span>

                  <div className="rounded-[2rem] bg-[#070D18] border border-white/10 hover:border-white/25 transition-colors p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span
                        className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.16em]"
                        style={{
                          background: `${phase.accent}1f`,
                          color:
                            phase.accent === "#FD4F00" ? "#ff925c" : "#c4a7ff",
                          border: `1px solid ${phase.accent}45`,
                        }}
                      >
                        <Award className="w-3.5 h-3.5" />
                        {phase.period}
                      </span>
                      <span className="text-3xl font-black text-white/15">
                        {phase.step}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-white mb-3">
                      {phase.title}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5">
                      {phase.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {phase.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-gray-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          THE TEAM BEHIND WTECHVERCE PREVIEW
      ══════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-[#040810] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/70 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                WTechVerce Squad
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-[-0.03em]">
                Meet The Specialists Leading Alongside Waheed
              </h2>
            </div>
            <Link
              href="/#team"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF8833] hover:text-white transition-colors shrink-0 group"
            >
              View Full Team
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specialistMembers.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <Link
                  href="/#team"
                  className="block rounded-[1.75rem] bg-[#070D18] border border-white/10 hover:border-white/25 transition-colors p-4 group"
                >
                  <div
                    className="relative w-full aspect-[4/5] rounded-[1.25rem] overflow-hidden border border-white/10 mb-4"
                    style={{ background: member.backdrop }}
                  >
                    <Image
                      src={member.image}
                      alt={member.imageAlt}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                      className="object-contain object-bottom"
                    />
                  </div>
                  <h3 className="text-lg font-black text-white group-hover:text-[#FF8833] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-gray-400">
                    {member.role}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          DIRECT CONNECT CTA
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-[#02050A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[2.5rem] p-[1.5px] overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(253,79,0,0.6), rgba(255,255,255,0.08), rgba(108,36,250,0.6))",
            }}
          >
            <div className="relative rounded-[calc(2.5rem-1.5px)] bg-[#060B15] p-8 sm:p-12 lg:p-14 text-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[260px] bg-gradient-to-r from-[#FD4F00]/20 to-[#6C24FA]/20 rounded-full blur-[100px]"
              />

              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF8833] mb-4">
                  Direct With The Founder
                </p>
                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-[-0.03em] mb-5">
                  Have a Website, SaaS or App Idea?
                </h2>
                <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                  Let&apos;s turn your vision into a fast, scalable, and
                  SEO-ready product backed by 6+ years of custom development
                  expertise and a dedicated agency team.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    filled
                    className="shadow-[0_14px_40px_rgba(253,79,0,0.3)]"
                  >
                    Start a Project <ArrowRight className="w-5 h-5" />
                  </Button>
                  <a
                    href={`mailto:${founderProfile.email}`}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white font-bold hover:border-[#FD4F00]/60 hover:bg-[#FD4F00]/10 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FD4F00]" />
                    {founderProfile.email}
                  </a>
                  <a
                    href={founderProfile.phoneHref}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 text-white font-bold hover:border-[#6C24FA]/60 hover:bg-[#6C24FA]/10 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#a78bfa]" />
                    {founderProfile.phone}
                  </a>
                </div>

                <div className="flex flex-wrap justify-center gap-4 pt-6 border-t border-white/10">
                  {founderProfile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.16em] text-white/55 hover:text-white transition-colors"
                    >
                      {s.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
