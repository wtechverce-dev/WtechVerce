"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Crown,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import TextRevealHeading from "@/components/ui/TextRevealHeading";
import Button from "@/components/ui/Button";
import {
  teamMembers,
  specialistMembers,
  type TeamMember,
} from "@/data/team";

function SpotlightSurface({
  children,
  accent,
  className = "",
}: {
  children: React.ReactNode;
  accent: string;
  className?: string;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${accent}20, transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{ background }}
      />
      {children}
    </div>
  );
}

function FounderSpotlightCard({ founder }: { founder: TeamMember }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mb-6"
    >
      <div
        className="relative rounded-[1.75rem] p-[1.5px] shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
        style={{
          background:
            "linear-gradient(120deg, rgba(253,79,0,0.55), rgba(255,255,255,0.08) 45%, rgba(108,36,250,0.6))",
        }}
      >
        <SpotlightSurface
          accent="#FD4F00"
          className="rounded-[calc(1.75rem-1.5px)] bg-[#060B15] overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 bg-[#6C24FA]/15 rounded-full blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 w-64 h-64 bg-[#FD4F00]/12 rounded-full blur-[90px]" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 lg:gap-8 p-5 sm:p-6 lg:p-7">
            {/* Compact Full Uncropped Founder Portrait (exact 3:4 native ratio) */}
            <div className="w-full max-w-[230px] md:w-[235px] lg:w-[255px] shrink-0">
              <div
                className="relative w-full aspect-[3/4] rounded-[1.25rem] overflow-hidden border border-white/15 shadow-[0_16px_45px_rgba(0,0,0,0.5)]"
                style={{ background: founder.backdrop }}
              >
                <Image
                  src={founder.image}
                  alt={founder.imageAlt}
                  fill
                  sizes="(max-width: 768px) 230px, 255px"
                  className="object-contain object-bottom"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#FD4F00]/80 rounded-tl-sm"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#6C24FA]/80 rounded-tr-sm"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#6C24FA]/80 rounded-bl-sm"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#FD4F00]/80 rounded-br-sm"
                />
              </div>
            </div>

            {/* Executive Bio, Skills & CTA */}
            <div className="flex-1 min-w-0 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FD4F00]/15 border border-[#FD4F00]/35 text-[#FF8833] text-[11px] font-bold uppercase tracking-[0.16em]">
                  <Crown className="w-3 h-3" />
                  {founder.role}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#6C24FA]/15 border border-[#6C24FA]/35 text-[#c4a7ff] text-[11px] font-bold uppercase tracking-[0.14em]">
                  <Award className="w-3 h-3" />
                  {founder.experienceLabel}
                </span>
                <span className="ml-auto hidden lg:inline-block text-white/15 font-black text-2xl tracking-tight">
                  {founder.index}
                </span>
              </div>

              <h3 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-white tracking-[-0.03em] leading-[1.08] mb-1.5">
                {founder.name}
              </h3>

              <p className="text-xs sm:text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] via-[#ff8c42] to-[#9b6bff] mb-3.5">
                {founder.focusLine}
              </p>

              <p className="text-gray-300 text-sm sm:text-[15px] leading-relaxed max-w-2xl mb-4 mx-auto md:mx-0">
                {founder.description}
              </p>

              {/* All 8 Skills */}
              <div className="flex flex-wrap justify-center md:justify-start gap-1.5 mb-5">
                {founder.skills.map((skill, idx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, delay: 0.08 + idx * 0.03 }}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] border border-white/10 text-gray-200 hover:border-[#FD4F00]/60 hover:bg-[#FD4F00]/12 hover:text-white transition-colors duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Button
                  href="/founder"
                  variant="primary"
                  size="sm"
                  filled
                  className="!px-6 !py-3 shadow-[0_10px_28px_rgba(253,79,0,0.28)]"
                >
                  View Founder Profile <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="sm"
                  className="!px-6 !py-3"
                >
                  Work With Waheed <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </SpotlightSurface>
      </div>
    </motion.div>
  );
}

function SpecialistCard({
  member,
  delay,
  onOpenModal,
}: {
  member: TeamMember;
  delay: number;
  onOpenModal: (member: TeamMember) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <SpotlightSurface
        accent={member.accent}
        className="h-full flex flex-col rounded-[1.5rem] bg-[#070D18] border border-white/10 hover:border-white/25 transition-colors duration-400 overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
      >
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full opacity-75 group-hover:opacity-100 transition-opacity duration-400 shrink-0"
          style={{
            background: `linear-gradient(90deg, ${member.accent}, ${member.accentSecondary})`,
          }}
        />

        {/* Compact Horizontal Layout on sm+ */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-4 sm:gap-5 p-4 sm:p-5 h-full items-center sm:items-stretch">
          {/* Portrait — 100% visible, matched studio backdrop, compact height */}
          <div className="w-full max-w-[210px] sm:max-w-none sm:w-[175px] md:w-[185px] lg:w-[175px] xl:w-[190px] shrink-0 flex items-center">
            <div
              className="relative w-full aspect-[4/5] rounded-[1rem] overflow-hidden border border-white/10"
              style={{ background: member.backdrop }}
            >
              <Image
                src={member.image}
                alt={member.imageAlt}
                fill
                sizes="(max-width: 640px) 210px, 190px"
                className="object-contain object-bottom"
              />
            </div>
          </div>

          {/* Info Column */}
          <div className="flex-1 min-w-0 flex flex-col justify-between text-center sm:text-left">
            <div>
              <div className="flex items-center justify-center sm:justify-between gap-2 mb-2">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.13em]"
                  style={{
                    background: `${member.accent}1f`,
                    color: member.accent === "#FD4F00" ? "#ff925c" : "#c4a7ff",
                    border: `1px solid ${member.accent}45`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: member.accent }}
                  />
                  {member.shortRole}
                </span>
                <span className="hidden sm:inline text-xs font-black text-white/25">
                  {member.index}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white tracking-[-0.02em] leading-tight mb-0.5">
                {member.name}
              </h3>
              <p className="text-[11px] font-medium text-white/45 mb-2.5">
                {member.role}
              </p>

              <p className="text-gray-400 text-[12.5px] leading-snug mb-3.5">
                {member.description}
              </p>
            </div>

            <div>
              {/* Compact Skill Pills (all 6 visible) */}
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mb-3.5">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-white/[0.04] border border-white/10 text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(member)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white/80 hover:text-white transition-colors cursor-pointer group/btn"
                aria-label={`View full profile for ${member.name}`}
              >
                <span>View Profile</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  style={{ color: member.accent }}
                />
              </button>
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </motion.article>
  );
}

function MemberProfileModal({
  member,
  onClose,
}: {
  member: TeamMember | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!member) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [member, onClose]);

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          key="team-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
        >
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[2rem] bg-[#070D18] border border-white/15 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.85)] my-auto"
          >
            <div
              className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, ${member.accent}, ${member.accentSecondary})`,
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile dialog"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-white/15 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
              <div className="md:col-span-5 p-5 sm:p-6 flex items-center justify-center bg-[#040810]">
                <div
                  className="relative w-full max-w-[280px] rounded-[1.4rem] overflow-hidden border border-white/15 shadow-2xl"
                  style={{
                    aspectRatio: `${member.width} / ${member.height}`,
                    background: member.backdrop,
                  }}
                >
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 768px) 80vw, 280px"
                    className="object-contain object-center"
                  />
                </div>
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                <span
                  className="inline-flex w-fit items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] mb-4"
                  style={{
                    background: `${member.accent}1f`,
                    color: member.accent === "#FD4F00" ? "#ff925c" : "#c4a7ff",
                    border: `1px solid ${member.accent}45`,
                  }}
                >
                  <Sparkles className="w-3 h-3" />
                  {member.role}
                </span>

                <h3
                  id="team-modal-title"
                  className="text-3xl sm:text-4xl font-black text-white tracking-[-0.03em] mb-2"
                >
                  {member.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/45 mb-4">
                  {member.focusLine}
                </p>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
                  {member.description}
                </p>

                <div className="mb-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 mb-2.5">
                    Specialties &amp; Skills
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {member.skills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-gray-200"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: member.accent }}
                        />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FD4F00] to-[#6C24FA] text-white text-sm font-bold hover:shadow-[0_10px_30px_rgba(253,79,0,0.35)] transition-shadow"
                  >
                    Start a Project <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white/40 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const founder = teamMembers.find((m) => m.isFounder) ?? teamMembers[0];

  return (
    <section
      id="team"
      className="relative py-24 bg-[#02050A] overflow-hidden border-t border-white/5 scroll-mt-24"
    >
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-14 left-1/2 -translate-x-1/2 text-[16vw] font-black uppercase leading-none whitespace-nowrap text-transparent opacity-60"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,0.04)" }}
      >
        OUR TEAM
      </div>

      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 w-[480px] h-[480px] bg-[#FD4F00]/8 rounded-full blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-40 w-[480px] h-[480px] bg-[#6C24FA]/10 rounded-full blur-[140px]"
      />

      {/* Unified homepage container width: max-w-7xl mx-auto px-6 md:px-12 */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FD4F00]/30 bg-[#FD4F00]/10 text-[#FF8833] text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <Users className="w-3.5 h-3.5" />
              Meet The Experts
            </span>
            <TextRevealHeading
              as="h2"
              className="text-4xl sm:text-5xl font-black text-white tracking-[-0.03em] leading-[1.08]"
            >
              The Minds Building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] via-[#ff8c42] to-[#6C24FA]">
                WTechVerce
              </span>
            </TextRevealHeading>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-3">
              Five dedicated specialists uniting custom engineering, SEO,
              WordPress, and digital marketing to ship products that convert.
            </p>
            <Link
              href="/founder"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF8833] hover:text-white transition-colors group"
            >
              Meet Our Founder &amp; CEO
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Compact Executive Founder & CEO Spotlight */}
        <FounderSpotlightCard founder={founder} />

        {/* Compact 2×2 Horizontal Core Specialists Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {specialistMembers.map((member, i) => (
            <SpecialistCard
              key={member.id}
              member={member}
              delay={i * 0.07}
              onOpenModal={setSelectedMember}
            />
          ))}
        </div>

        {/* Sleek Bottom CTA Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-8 rounded-[1.5rem] border border-white/10 bg-[#070D18]/80 backdrop-blur-xl px-6 sm:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="text-center md:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FD4F00]">
              Ready To Collaborate?
            </p>
            <p className="text-base sm:text-lg font-bold text-white">
              Put our full web, SEO &amp; marketing team behind your next launch.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Button href="/founder" variant="outline" size="sm">
              Founder Story
            </Button>
            <Button href="/contact" variant="primary" size="sm" filled>
              Start a Project <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Full Profile Modal */}
      <MemberProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
}
