"use client";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import GSAPScrollAnimations from "@/components/ui/GSAPScrollAnimations";
import HeroBackground from "@/components/ui/HeroBackground";
import MarqueeTicker from "@/components/ui/MarqueeTicker";
import NoiseTexture from "@/components/ui/NoiseTexture";
import ScrambleText from "@/components/ui/ScrambleText";
import Button from "@/components/ui/Button";
import TextRevealHeading from "@/components/ui/TextRevealHeading";
import { InteractiveServices } from "@/components/ui/InteractiveServices";
import { ImageMarqueeSection } from "@/components/ui/ImageMarqueeSection";
import {

  ArrowRight, ArrowUpRight, ChevronDown, ChevronUp,
  Search, Target, Code,
  CheckCircle, Star, ChevronLeft, ChevronRight,
  Cpu, Smartphone, Cloud,
} from "lucide-react";

// ─── COUNTER ────────────────────────────────────────────────
function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(to / 120);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

// ─── FADE IN ─────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = "", direction = "up" }: {
  children: React.ReactNode; delay?: number; className?: string; direction?: "up" | "left" | "right" | "none";
}) {
  const y = direction === "up" ? 50 : 0;
  const x = direction === "left" ? -50 : direction === "right" ? 50 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── PILL BUTTON (matches existing Button component style) ────
function PillBtn({ href, children, filled = false }: { href: string; children: React.ReactNode; filled?: boolean }) {
  if (filled) {
    return (
      <Link href={href}>
        <span className="relative inline-flex items-center justify-center gap-3 px-8 py-4 font-bold rounded-full overflow-hidden bg-gradient-to-r from-[#FD4F00] to-[#6C24FA] text-white hover:shadow-[0_0_30px_rgba(253,79,0,0.4)] transition-shadow duration-300">
          {children}
        </span>
      </Link>
    );
  }
  return (
    <Link href={href}>
      <span className="relative inline-flex items-center justify-center gap-3 px-8 py-4 font-bold rounded-full overflow-hidden border border-white text-white group hover:border-transparent transition-colors duration-300">
        <span className="absolute inset-0 bg-gradient-to-r from-[#FD4F00] to-[#6C24FA] -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
        <span className="relative z-10 flex items-center gap-3">{children}</span>
      </span>
    </Link>
  );
}

// ─── FAQ ITEM ────────────────────────────────────────────────

const faqs = [
  {
    q: "What Does a Website Development Company Do?",
    a: "A website development company plans, designs, and builds websites that help businesses establish and grow their online presence. WTechVerce is a website development company and web development agency creating professional business websites, custom websites, responsive web experiences, and eCommerce solutions tailored to each client's goals and requirements."
  },
  {
    q: "What Website Development Services Does WTechVerce Offer?",
    a: "WTechVerce provides website design and development services, custom web development services, WordPress development, and eCommerce website development. We also help businesses improve existing websites through redesigns, content updates, functionality improvements, and ongoing website changes."
  },
  {
    q: "Do You Provide Custom Website Development Services?",
    a: "Yes. WTechVerce provides custom website development services tailored to your business, brand, and functional requirements. Our custom web development solutions include business websites and web applications designed around your project goals, user needs, and specific functionality requirements."
  },
  {
    q: "Can You Redesign or Update an Existing Website?",
    a: "Yes. WTechVerce can redesign existing websites, update website content, improve layouts, make requested changes, and add or refine functionality. Whether your website needs a visual refresh, better user experience, or specific improvements, we can work with your existing website and project requirements."
  },
  {
    q: "Do You Build eCommerce Websites?",
    a: "Yes. WTechVerce is an ecommerce web development company helping businesses build professional online stores. Our eCommerce web development solutions include Shopify and WooCommerce development, product pages, user-friendly shopping experiences, and checkout functionality tailored to your business needs."
  },
  {
    q: "Do You Offer WordPress Website Development?",
    a: "Yes. WTechVerce is a WordPress website development company and WordPress web development agency providing professional, manageable WordPress websites for businesses. We create custom WordPress websites, develop tailored themes, and improve existing websites according to your design and functionality requirements."
  },
  {
    q: "Do You Build Responsive Websites?",
    a: "Yes. WTechVerce builds websites that work smoothly across desktops, tablets, and mobile devices. Our website development services focus on adaptable layouts, clear navigation, consistent user experiences, and reliable functionality across different screen sizes."
  },
  {
    q: "How Much Do Custom Website Development Services Cost?",
    a: "The cost of custom website development services depends on your website's size, design requirements, functionality, integrations, and overall project scope. Contact WTechVerce with your requirements to discuss a suitable website solution and project estimate."
  }
];


function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border-b border-white/8"
    >
      <button onClick={() => setOpen(!open)} className="w-full flex justify-between items-center py-7 text-left gap-4">
        <span className={`font-bold text-lg transition-colors duration-200 ${open ? "text-[#FD4F00]" : "text-white"}`}>{faq.q}</span>
        <span className={`w-9 h-9 rounded-full border flex-shrink-0 flex items-center justify-center transition-all ${open ? "border-[#FD4F00] text-[#FD4F00] bg-[#FD4F00]/10" : "border-white/20 text-white/40"}`}>
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <p className="text-gray-400 pb-7 leading-relaxed pr-12">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── TESTIMONIALS DATA ───────────────────────────────────────
const testimonials = [
  {
    quote:
      "WTechVerce helped us improve our website with a modern design, better performance, and a smoother user experience. Their team understood our requirements and delivered a solution that matched our business needs.",
    name: "Sarah Jenkins",
    role: "Founder, TechFlow SaaS",
    avatar: "/images/testimonials/sarah-jenkins.jpg",
  },
  {
    quote:
      "We worked with WTechVerce to improve our website's search visibility. Their SEO work helped us improve our online presence, target relevant searches, and attract more potential customers.",
    name: "Dr. Khalid Raza",
    role: "Owner, Smile Dental Clinic",
    avatar: "/images/testimonials/khalid-raza.jpg",
  },
  {
    quote:
      "WTechVerce delivered a website that better represents our business and makes it easier for customers to explore our services. Communication throughout the web development process was clear and professional.",
    name: "Michael Anderson",
    role: "Business Owner",
    avatar: "/images/testimonials/michael-anderson.jpg",
  },
  {
    quote:
      "Their local SEO approach helped us strengthen our visibility in local search results. The team was clear about the work being done and focused on improving our website's presence for relevant searches.",
    name: "Maria Santos",
    role: "Director, Santos Home Services",
    avatar: "/images/testimonials/maria-santos.jpg",
  },
];

// ═══════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════
export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => setActiveTestimonial((p) => (p + 1) % testimonials.length);
  const prevTestimonial = () => setActiveTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden">
      <NoiseTexture />
      <GSAPScrollAnimations />

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden">
        <HeroBackground />
        <div className="relative z-10 max-w-5xl mx-auto px-6 w-full pt-48 pb-24 flex flex-col items-center">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#FD4F00]/30 bg-[#FD4F00]/10 backdrop-blur-sm mb-10 hover:bg-[#FD4F00]/20 transition-colors">
            <span className="w-2 h-2 rounded-full bg-[#FD4F00] animate-pulse" />
            <span className="text-[#FD4F00] text-sm font-semibold tracking-widest uppercase">
            <ScrambleText text="Website & Web Development" delay={0.2} duration={1} />
            </span>
          </div>

          <div className="mb-8 w-full flex flex-col items-center">
            <h1 className="text-[clamp(2.8rem,6vw,6.5rem)] font-black leading-[1.05] tracking-[-0.04em] text-center">
             <span className="block text-white">Website</span>
<span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] via-[#ff6a2a] to-[#FD4F00] bg-[length:200%] animate-gradient">
  Development Company
</span>
            </h1>
          </div>

          <div className="flex flex-col items-center gap-8 max-w-3xl text-center">
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
           WTechVerce is a website development company and web development agency creating high-performance websites and web applications for startups and growing businesses. We provide custom web development services, responsive website development, and eCommerce website solutions tailored to your business goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto mt-4">
              <Button href="/contact" variant="primary" size="lg" filled>
                Start a Project <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                View Our Work <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-16 max-w-4xl">
          {["Website Development", "Web Development", "Custom Web Development", "Web Applications", "WordPress Development", "Ecommerce Web Development", "Website Design", "Website Redesign"].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-sm font-medium backdrop-blur-sm hover:border-[#FD4F00]/50 hover:text-[#FD4F00] hover:bg-[#FD4F00]/10 transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full z-10 border-t border-white/8 py-4 bg-white/[0.02] backdrop-blur-sm">
          <MarqueeTicker
          items={["WEBSITE DEVELOPMENT", "WEB DEVELOPMENT", "CUSTOM WEB DEVELOPMENT", "WEB APPLICATIONS", "E-COMMERCE DEVELOPMENT", "WORDPRESS DEVELOPMENT", "WEBSITE DESIGN"]}
            speed={30} itemClassName="text-white/40"
          />
        </div>
      </section>

      {/* TECH TICKER */}
      <div className="border-y border-white/8 py-7 bg-[#040810]">
        <MarqueeTicker
          items={["REACT.JS", "NEXT.JS", "NODE.JS", "TYPESCRIPT", "AWS", "TAILWIND CSS", "POSTGRESQL", "STRIPE", "MONGODB", "SHOPIFY", "WORDPRESS"]}
          speed={50} itemClassName="text-white/20 font-bold tracking-widest"
        />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 1: ABOUT — Image Collage + Content
      ══════════════════════════════════════════ */}
      <section id="about" className="py-28 bg-[#02050A] relative overflow-hidden">
        <div
          className="absolute -top-40 right-0 w-[600px] h-[600px] bg-[#FD4F00]/5 rounded-full blur-[120px] pointer-events-none"
          style={{ willChange: "transform", transform: "translate3d(0, 0, 0)" }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT: image collage */}
          <FadeIn direction="left">
            <div className="relative h-[520px] w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.8 }}
                className="absolute top-0 left-0 w-[58%] h-[52%] rounded-[1.75rem] overflow-hidden border border-white/8 shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
                  alt="WTechVerce team"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}
                className="absolute bottom-0 right-0 w-[62%] h-[57%] rounded-[1.75rem] overflow-hidden border border-white/8 shadow-2xl z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80"
                  alt="WTechVerce meeting"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </motion.div>


              {/* ANIMATED SPINNING BADGE */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-[#FD4F00] to-[#6C24FA] flex items-center justify-center shadow-[0_0_40px_rgba(253,79,0,0.4)]">
                  {/* Spinning text inside the colored circle - pure GPU CSS */}
                  <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                    <svg viewBox="0 0 160 160" className="w-full h-full" style={{ transform: "rotate(-90deg)" }}>
                      <defs>
                        <path id="badge-text" d="M 80,80 m -62,0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0" />
                      </defs>
                      <text fill="white" fontSize="12.5" letterSpacing="2.5" fontWeight="800" fontFamily="sans-serif">
                        <textPath href="#badge-text">WTECHVERCE • IT SOLUTION • WTECHVERCE • IT SOLUTION • </textPath>
                      </text>
                    </svg>
                  </div>
                  
                  {/* Inner white circle with logo */}
                  <div className="relative z-10 w-24 h-24 bg-white rounded-full flex items-center justify-center overflow-hidden p-3 shadow-lg">
                    <img src="/wtechvercefavicon.jpeg" alt="WTechVerce" className="w-full h-full object-contain" />
                  </div>
                </div>
              </div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -left-6 bottom-16 bg-[#0A0F1A] border border-white/10 px-5 py-4 rounded-2xl shadow-xl flex items-center gap-3 animate-float z-20"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6C24FA] to-[#4a10c4] flex items-center justify-center text-white text-sm font-black">97</div>
                <div className="text-sm">
                  <div className="text-white font-bold">% Retention</div>
                  <div className="text-gray-500 text-xs">Client Rate</div>
                </div>
              </motion.div>
            </div>
          </FadeIn>

          {/* RIGHT: content */}
          <FadeIn direction="right" delay={0.1}>
            <div className="space-y-7">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FD4F00]/25 bg-[#FD4F00]/8 text-[#FD4F00] text-xs font-bold uppercase tracking-widest">
                About WTechVerce
              </span>
              <TextRevealHeading as="h2" className="text-5xl md:text-6xl font-black leading-[1.05] text-white tracking-[-0.03em]">
               Website Development Solutions{" "}
<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] to-[#ff8c42]">Built for Growing Businesses</span>
              </TextRevealHeading>
              <p className="text-gray-400 text-lg leading-relaxed">
              WTechVerce is a website development company helping startups and growing businesses build professional, high-performance websites. As a web development agency, we provide custom web development services and custom website development services, including responsive website solutions and eCommerce website development. Our website design and development services cover business websites, WordPress websites, and tailored web applications built around your business goals.
              </p>
              <div className="flex gap-8 py-6 border-y border-white/6">
                {[{ val: "150+", label: "Clients Served" }, { val: "$2M+", label: "Revenue Generated" }, { val: "4.9★", label: "Average Rating" }].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-black text-white">{s.val}</div>
                    <div className="text-gray-500 text-xs mt-1 uppercase tracking-widest">{s.label}</div>
                  </div>
                ))}
              </div>
              <PillBtn href="/contact" filled>
                Work With Us <ArrowRight className="w-5 h-5" />
              </PillBtn>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 1.5: IMAGE MARQUEE SECTION
      ══════════════════════════════════════════ */}
      <ImageMarqueeSection />




      {/* ══════════════════════════════════════════
          SECTION 2: BENTO GRID — What We Do Best
      ══════════════════════════════════════════ */}
      <section className="py-28 bg-[#040810]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6C24FA]/25 bg-[#6C24FA]/10 text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-6">
                Our Expertise
              </span>
             <TextRevealHeading as="h2" className="text-5xl md:text-6xl font-black text-white tracking-[-0.03em]">Website &amp; Web Development Services to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C24FA] to-[#FD4F00]">Grow Your Business</span></TextRevealHeading>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Large card — SEO */}
            <FadeIn delay={0.05} className="md:col-span-8">
              <div className="p-10 rounded-[2.5rem] bg-[#070D18] border border-white/5 relative overflow-hidden group h-full min-h-[340px] hover:border-[#FD4F00]/20 transition-colors duration-500">
                <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
                  alt="Custom Web Development Services"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    style={{ maskImage: "linear-gradient(to left, black, transparent)" }}
                  />
                </div>
                <div className="relative z-10 max-w-sm">
                  <motion.div whileHover={{ scale: 1.1 }} className="w-14 h-14 rounded-2xl bg-[#FD4F00] flex items-center justify-center text-white mb-8 shadow-[0_0_30px_rgba(253,79,0,0.4)]">
                    <Cpu className="w-6 h-6" />
                  </motion.div>
                <h3 className="text-3xl font-black text-white mb-4">Custom Web Development Services</h3>
                 <p className="text-gray-400 mb-8 leading-relaxed">We create custom websites and web applications with responsive layouts, reliable performance, and functionality tailored to your business requirements.</p>
                 <PillBtn href="/services/web-development-services"><span className="flex items-center gap-2">Explore Web Development <ArrowRight className="w-4 h-4" /></span></PillBtn>
                </div>
              </div>
            </FadeIn>

            {/* Web Dev card — with background image */}
            <FadeIn delay={0.1} className="md:col-span-4">
              <a href="/services/web-development-services" className="block rounded-[2.5rem] relative overflow-hidden flex flex-col justify-end h-full min-h-[340px] group" aria-label="Web Application Development Services">
                {/* Background image */}
                <img
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80"
                 alt="Web Application Development Services — WTechVerce"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#6C24FA] via-[#6C24FA]/70 to-transparent" />
                {/* Content */}
                <div className="relative z-10 p-10">
                  <motion.div whileHover={{ scale: 1.1 }} className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-6">
                    <Code className="w-6 h-6" />
                  </motion.div>
               <h3 className="text-3xl font-black text-white mb-3">Web Application Development</h3>
               <p className="text-white/80 leading-relaxed text-sm">We build responsive, scalable web applications with intuitive interfaces and reliable functionality to support your business operations.</p>
                </div>
              </a>
            </FadeIn>

            {/* Mobile App Development image card */}
            <FadeIn delay={0.15} className="md:col-span-4">
          <a href="/services/wordpress-development-services" className="block rounded-[2.5rem] bg-[#070D18] border border-white/5 relative overflow-hidden h-[360px] group hover:border-[#00B4D8]/30 transition-colors duration-500" aria-label="WordPress Development Services">
                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80"
              alt="WordPress Website Development Services"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D18] via-[#070D18]/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="w-10 h-10 rounded-xl bg-[#00B4D8]/20 flex items-center justify-center text-[#00B4D8] mb-3">
                    <Smartphone className="w-5 h-5" />
                  </div>
                <h3 className="text-2xl font-black text-white mb-2">WordPress Development</h3>
             <p className="text-gray-400 text-sm">We provide professional WordPress website development as a WordPress web development agency, creating custom WordPress websites, tailored themes, and responsive website solutions that meet your business requirements.</p>
                </div>
              </a>
            </FadeIn>


            {/* SaaS Product Development — with background image */}
            <FadeIn delay={0.2} className="md:col-span-8">
              <div className="rounded-[2.5rem] relative overflow-hidden min-h-[300px] md:h-[360px] group border border-white/5 hover:border-[#6C24FA]/30 transition-colors duration-500">
                {/* Background image */}
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                alt="eCommerce Web Development Services"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 group-hover:scale-105 transition-all duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#070D18] via-[#070D18]/85 to-transparent" />
                {/* Content */}
                <div className="relative z-10 p-7 md:p-10 h-full flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8">
                    <motion.div whileHover={{ scale: 1.1 }} className="w-14 h-14 rounded-2xl bg-[#6C24FA]/20 flex items-center justify-center text-[#6C24FA] shrink-0">
                      <Cloud className="w-7 h-7" />
                    </motion.div>
                    <div>
                     <h3 className="text-2xl md:text-3xl font-black text-white mb-2">eCommerce Web Development</h3>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">As an ecommerce web development company, WTechVerce builds professional eCommerce websites with user-friendly shopping experiences, streamlined product pages, and secure checkout functionality to help businesses grow their online stores.</p>
                    </div>
                  </div>
                  <div className="mt-6 sm:mt-0">
                 <PillBtn href="/services/ecommerce-development-services"><span className="flex items-center gap-2">Explore eCommerce Development <ArrowRight className="w-4 h-4" /></span></PillBtn>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3: WHY CHOOSE US
      ══════════════════════════════════════════ */}
      <section className="py-32 bg-[#02050A] relative overflow-hidden">
        <div
          className="absolute right-0 top-0 w-[800px] h-[600px] bg-[#6C24FA]/8 rounded-full blur-[150px] pointer-events-none"
          style={{ willChange: "transform", transform: "translate3d(0, 0, 0)" }}
        />
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <FadeIn direction="left">
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden border border-white/8">
                <img
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80"
                  alt="WTechVerce Website Development Team"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -right-8 top-16 bg-[#0A0F1A] border border-white/10 px-6 py-5 rounded-2xl shadow-2xl animate-float">
                <div className="text-3xl font-black text-white">150+</div>
                <div className="text-gray-400 text-sm">Clients Served</div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -left-8 bottom-16 bg-[#0A0F1A] border border-[#FD4F00]/20 px-6 py-5 rounded-2xl shadow-2xl animate-float" style={{ animationDelay: "2s" }}>
                <div className="text-3xl font-black text-[#FD4F00]">97%</div>
                <div className="text-gray-400 text-sm">Retention Rate</div>
              </motion.div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.1}>
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white text-xs font-bold uppercase tracking-widest mb-7">Why Choose Us</span>
              <TextRevealHeading as="h2" className="text-5xl font-black text-white leading-tight tracking-[-0.03em] mb-10">
           Why Businesses Choose Our{" "}
<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] to-[#6C24FA]">Website Development Company</span>
              </TextRevealHeading>
              <div className="space-y-6 mb-10">
                {[
                 { title: "Custom Website Development", desc: "We create professional websites tailored to your brand, business goals, and audience, with responsive layouts and user-friendly experiences." },
                { title: "Flexible Engagement Models", desc: "From new website projects to redesigns and ongoing improvements, we offer flexible website development solutions that fit your business requirements." },
                 { title: "Responsive Web Development", desc: "We build websites that deliver consistent browsing experiences across desktops, tablets, and mobile devices, helping visitors navigate your business with ease." },
                { title: "Performance-Focused Websites", desc: "Our websites focus on fast loading, clean page structures, smooth navigation, and reliable functionality to create a better experience for your visitors." },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="flex gap-4 items-start">
                    <div className="mt-1 w-6 h-6 rounded-full bg-[#6C24FA]/20 flex items-center justify-center text-[#6C24FA] shrink-0">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-base">{item.title}</h4>
                      <p className="text-gray-400 text-sm mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="p-8 rounded-3xl bg-[#0A0F1A]/80 backdrop-blur-xl border border-[#FD4F00]/25 shadow-[0_0_50px_rgba(253,79,0,0.08)]">
                <p className="text-white text-base leading-relaxed italic mb-3">"Your website is often the first impression customers have of your business. Make it count with a professional online presence."</p>
                <span className="text-[#FD4F00] font-bold text-sm not-italic">— WTechVerce creates high-performance websites designed around your business goals and customer experience.</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3.5: INTERACTIVE EXPERTISE
      ══════════════════════════════════════════ */}
      <InteractiveServices />

      {/* ══════════════════════════════════════════
          SECTION 4: GIANT OUTLINE MARQUEE + PORTFOLIO
      ══════════════════════════════════════════ */}
      <section className="bg-[#040810] overflow-hidden pt-20">
        <div className="mb-16 overflow-hidden">
          <div
            className="flex gap-0 w-max"
            style={{
              animation: "marquee-ticker 30s linear infinite",
              willChange: "transform",
              transform: "translate3d(0, 0, 0)",
            }}
          >
            {Array(6).fill("SKILL & WORKING AREA").map((t, i) => (
              <span key={i} className="flex items-center whitespace-nowrap pr-16">
                <span className="text-[clamp(4rem,10vw,9rem)] font-black leading-none uppercase tracking-tight text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.18)", display: "inline-block" }}>
                  {t}
                </span>
                <span className="ml-8 text-[clamp(4rem,10vw,9rem)] font-black leading-none text-[#FD4F00] opacity-20">✦</span>
              </span>
            ))}
          </div>
        </div>


        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
         <FadeIn><TextRevealHeading as="h2" className="text-4xl sm:text-5xl font-black text-white">Website Development Portfolio</TextRevealHeading></FadeIn>
          <div className="shrink-0">
            <PillBtn href="/portfolio"><span className="flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></span></PillBtn>
          </div>
        </div>

        <div className="flex gap-6 px-6 md:px-12 pb-20 overflow-x-auto snap-x snap-mandatory no-scrollbar">
         {[
  {
    img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80",
    title: "WordPress Business Website Development",
    cat: "WordPress & SEO",
    color: "#6C24FA"
  },
  {
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    title: "Ecommerce Website Development",
    cat: "Ecommerce Development",
    color: "#FD4F00"
  },
  {
    img: "https://images.unsplash.com/photo-1582407947304-fd86f28320be?auto=format&fit=crop&w=800&q=80",
    title: "Custom Real Estate Web Application",
    cat: "Web Application",
    color: "#6C24FA"
  },
  {
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
    title: "Restaurant Food Ordering System",
    cat: "Web App",
    color: "#FD4F00"
  },
].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="min-w-[340px] md:min-w-[460px] snap-center group cursor-pointer shrink-0">
              <div className="rounded-[2rem] overflow-hidden border border-white/5 bg-[#0A0F1A] aspect-[4/3] relative mb-5">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A] via-transparent to-transparent opacity-70" />
                <div className="absolute top-5 left-5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest" style={{ background: item.color + "22", color: item.color, border: `1px solid ${item.color}44` }}>
                  {item.cat}
                </div>
              </div>
              <h3 className="text-xl font-black text-white group-hover:text-[#FD4F00] transition-colors">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 5: OUR PROCESS
      ══════════════════════════════════════════ */}
      <section className="py-32 bg-[#02050A] relative overflow-hidden">
        <div className="relative text-center mb-24">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black uppercase select-none pointer-events-none whitespace-nowrap text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}>
            OUR
          </div>
          <div className="relative z-10">
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white text-xs font-bold uppercase tracking-widest mb-6">How We Work</span>
              <h2 className="text-[clamp(4rem,11vw,10rem)] font-black text-[#FD4F00] leading-none tracking-tight">PROCESS</h2>
            </FadeIn>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
  { num: "01", title: "Website Planning", desc: "We understand your business goals, target audience, website requirements, and page structure to establish a clear development plan.", icon: <Search className="w-6 h-6" />, color: "#FD4F00" },
  { num: "02", title: "Website Design", desc: "We create user-friendly website layouts with clear navigation, responsive design, and visual elements aligned with your brand identity.", icon: <Target className="w-6 h-6" />, color: "#6C24FA" },
  { num: "03", title: "Website Development", desc: "Our team builds your website with clean code, responsive layouts, functional features, and a consistent experience across devices.", icon: <Code className="w-6 h-6" />, color: "#FD4F00" },
  { num: "04", title: "Testing & Launch", desc: "We review website functionality, test responsive layouts, check performance, and prepare your website for a smooth launch.", icon: <Star className="w-6 h-6" />, color: "#6C24FA" },
].map((step, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, borderColor: step.color + "60" }}
              className="group p-8 rounded-[2rem] bg-[#070D18] border border-white/5 transition-all duration-500 h-full cursor-default"
              style={{ boxShadow: "0 0 0px rgba(0,0,0,0)" }}
            >
              {/* Step number + icon row */}
              <div className="flex items-start justify-between mb-10">
                <span className="text-5xl font-black leading-none" style={{ color: step.color, opacity: 0.2 }}>{step.num}</span>
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.15 }}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300"
                  style={{ background: step.color + "18", color: step.color }}
                >
                  {step.icon}
                </motion.div>
              </div>
              {/* Thin accent line */}
              <div className="h-0.5 w-10 mb-6 rounded-full" style={{ background: step.color }} />
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 6: CASE STUDIES — PREMIUM CARDS
      ══════════════════════════════════════════ */}
      <section className="py-24 bg-[#040810]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6C24FA]/25 bg-[#6C24FA]/10 text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-5">Featured Work</span>
              <TextRevealHeading as="h2" className="text-5xl font-black text-white">Case Studies</TextRevealHeading>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Leadstonk card — full bleed premium */}
            <FadeIn delay={0.05} direction="left">
              <div className="relative rounded-[2rem] overflow-hidden group cursor-pointer h-[540px]"
                style={{ background: "linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 100%)" }}>
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-[2rem] p-[1px] z-0">
                  <div className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: "linear-gradient(135deg, #FD4F00, #6C24FA, #FD4F00)", backgroundSize: "200% 200%", animation: "gradient-shift 3s ease infinite" }} />
                </div>
                {/* Ambient glows */}
                <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#FD4F00]/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#FD4F00]/30 transition-all duration-700" />
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#6C24FA]/25 rounded-full blur-[100px] pointer-events-none" />
                {/* Full-bleed image top half */}
                <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                  <img
                    src="/projects/leadstonk.png"
                    alt="Leadstonk"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top opacity-25 group-hover:opacity-35 group-hover:scale-105 transition-all duration-700"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #0d0d1a 40%, transparent 100%)" }} />
                </div>
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
                  {/* Top badges */}
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Case Study 01</span>
                    <div className="flex gap-2">
                      <span className="px-3 py-1.5 bg-[#FD4F00] text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-[0_0_20px_rgba(253,79,0,0.5)]">SEO</span>
                      <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-black rounded-full uppercase tracking-widest">Web Dev</span>
                    </div>
                  </div>
                  {/* Bottom content */}
                  <div>
                    <h3 className="text-4xl font-black text-white mb-2 group-hover:text-[#FD4F00] transition-colors duration-500">Leadstonk.com</h3>
                    <p className="text-white/50 text-sm mb-6 leading-relaxed">B2B Lead Generation platform with full-stack web development and aggressive SEO strategy.</p>
                    {/* Metrics row */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                      {[["3x", "Lead Volume"], ["#1", "Rankings"], ["85%", "Bounce Drop"]].map(([val, label]) => (
                        <div key={label} className="text-center">
                          <div className="text-3xl font-black text-white mb-1 group-hover:text-[#FD4F00] transition-colors duration-300">{val}</div>
                          <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold">{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Dental Clinic card — full bleed premium */}
            <FadeIn delay={0.1} direction="right">
              <div className="relative rounded-[2rem] overflow-hidden group cursor-pointer h-[540px]"
                style={{ background: "linear-gradient(135deg, #070D18 0%, #0f1a2e 100%)" }}>
                {/* Ambient glows */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#6C24FA]/25 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#6C24FA]/40 transition-all duration-700" />
                <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#FD4F00]/15 rounded-full blur-[80px] pointer-events-none" />
                {/* Full-bleed image */}
                <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                  <img
                    src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
                    alt="Dental Clinic"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-30 group-hover:opacity-45 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #070D18 40%, transparent 100%)" }} />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
                  {/* Top badges */}
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Case Study 02</span>
                    <div className="flex gap-2">
                      <span className="px-3 py-1.5 bg-[#6C24FA] text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-[0_0_20px_rgba(108,36,250,0.5)]">SEO</span>
                      <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-black rounded-full uppercase tracking-widest">Marketing</span>
                    </div>
                  </div>
                  {/* Bottom content */}
                  <div>
                    <h3 className="text-4xl font-black text-white mb-2 group-hover:text-[#6C24FA] transition-colors duration-500">Dental Clinic</h3>
                    <p className="text-white/50 text-sm mb-6 leading-relaxed">Local SEO and digital marketing strategy that tripled patient inquiries within 4 months.</p>
                    {/* Metrics row */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                      {[["3x", "Patient Inquiries"], ["Pg.1", "Google Rank"], ["4mo", "Time to Results"]].map(([val, label]) => (
                        <div key={label} className="text-center">
                          <div className="text-3xl font-black text-white mb-1 group-hover:text-[#6C24FA] transition-colors duration-300">{val}</div>
                          <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold">{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

{/* LoadBoardTruck card — full bleed premium */}
<FadeIn delay={0.15} direction="left">
  <div
    className="relative rounded-[2rem] overflow-hidden group cursor-pointer h-[540px]"
    style={{ background: "linear-gradient(135deg, #070D18 0%, #171027 100%)" }}
  >
    {/* Ambient glows */}
    <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#FD4F00]/25 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#FD4F00]/40 transition-all duration-700" />
    <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#6C24FA]/20 rounded-full blur-[80px] pointer-events-none" />

    {/* Full-bleed image */}
    <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
      <img
        src="/loadboardtruck-img.png"
        alt="LoadBoardTruck freight load board platform"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top opacity-30 group-hover:opacity-45 group-hover:scale-105 transition-all duration-700"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to top, #070D18 40%, transparent 100%)" }}
      />
    </div>

    {/* Content */}
    <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
      {/* Top badges */}
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
          Case Study 03
        </span>
        <div className="flex gap-2">
          <span className="px-3 py-1.5 bg-[#FD4F00] text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-[0_0_20px_rgba(253,79,0,0.5)]">
            Web App
          </span>
          <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-black rounded-full uppercase tracking-widest">
            Logistics
          </span>
        </div>
      </div>

      {/* Bottom content */}
      <div>
        <h3 className="text-4xl font-black text-white mb-2 group-hover:text-[#FD4F00] transition-colors duration-500">
          LoadBoardTruck.com
        </h3>

        <p className="text-white/50 text-sm mb-6 leading-relaxed">
          A freight load board platform designed to connect brokers, carriers, and dispatchers through a streamlined logistics experience.
        </p>

        {/* Platform features */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
          {[
            ["Loads", "Load Board"],
            ["Freight", "Connections"],
            ["Roles", "User Workflows"],
          ].map(([val, label]) => (
            <div key={label} className="text-center">
              <div className="text-xl md:text-2xl font-black text-white mb-1 group-hover:text-[#FD4F00] transition-colors duration-300">
                {val}
              </div>
              <div className="text-white/40 text-[10px] uppercase tracking-widest font-bold">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</FadeIn>

          </div>

          <FadeIn delay={0.15}>
            <div className="mt-14 flex justify-center">
              <Button href="/portfolio" variant="primary" size="lg" filled>
                View All Projects <ArrowUpRight className="w-5 h-5" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 7: TESTIMONIALS — ALL 5 VISIBLE
      ══════════════════════════════════════════ */}
      <section className="py-32 bg-[#02050A] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white text-xs font-bold uppercase tracking-widest mb-5">Client Reviews</span>
                <TextRevealHeading as="h2" className="text-5xl font-black text-white leading-tight">What our clients<br/>are saying</TextRevealHeading>
              </div>
              <div className="flex items-center gap-5">
                <div className="text-right">
                  <div className="text-6xl font-black text-white">4.9</div>
                  <div className="flex gap-1 justify-end text-[#FD4F00] my-2">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">150+ Client Reviews</p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* 5 testimonial cards — top row 3, bottom row 2 centered */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative p-7 rounded-[2rem] bg-[#070D18] border border-white/6 hover:border-[#FD4F00]/30 hover:shadow-[0_0_40px_rgba(253,79,0,0.07)] transition-all duration-500 group"
              >
                {/* Stars */}
                <div className="flex gap-1 text-[#FD4F00] mb-5">
                  {[...Array(5)].map((_, s) => <Star key={s} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                {/* Quote */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0">
                    <img src={t.avatar} alt={t.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
                {/* Accent corner */}
                <div className="absolute top-6 right-6 text-[#6C24FA]/40 text-4xl font-serif leading-none">&ldquo;</div>
              </motion.div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:max-w-[66%] mx-auto">
            {testimonials.slice(3).map((t, i) => (
              <motion.div
                key={i + 3}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative p-7 rounded-[2rem] bg-[#070D18] border border-white/6 hover:border-[#6C24FA]/30 hover:shadow-[0_0_40px_rgba(108,36,250,0.07)] transition-all duration-500 group"
              >
                <div className="flex gap-1 text-[#FD4F00] mb-5">
                  {[...Array(5)].map((_, s) => <Star key={s} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0">
                    <img src={t.avatar} alt={t.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
                <div className="absolute top-6 right-6 text-[#FD4F00]/30 text-4xl font-serif leading-none">&ldquo;</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 8: FAQ
      ══════════════════════════════════════════ */}
      <section className="py-28 bg-[#040810]">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FD4F00]/25 bg-[#FD4F00]/8 text-[#FD4F00] text-xs font-bold uppercase tracking-widest mb-6">Questions</span>
              <TextRevealHeading as="h2" className="text-5xl font-black text-white">Common Questions</TextRevealHeading>
            </div>
          </FadeIn>
          <div>
            {faqs.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 9: LET'S WORK TOGETHER
      ══════════════════════════════════════════ */}
      <section className="py-28 bg-[#02050A] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Image banner with SPINNING RING CTA button */}
          <FadeIn>
            <div className="w-full h-[360px] rounded-[3rem] overflow-hidden relative mb-20">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=80"
                alt="WTechVerce Team"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/55" />


              {/* SPINNING RING CIRCLE BUTTON */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <Link href="/contact">
                  <div className="relative w-44 h-44 rounded-full bg-gradient-to-br from-[#FD4F00] to-[#6C24FA] flex items-center justify-center shadow-[0_0_60px_rgba(253,79,0,0.5)] group hover:scale-105 transition-transform duration-300 cursor-pointer">
                    
                    {/* Spinning text - pure GPU CSS */}
                    <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                      <svg viewBox="0 0 176 176" className="w-full h-full" style={{ transform: "rotate(-90deg)" }}>
                        <defs>
                          <path id="cta-text" d="M 88,88 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
                        </defs>
                        <text fill="white" fontSize="13.5" letterSpacing="2.5" fontWeight="800" fontFamily="sans-serif">
                          <textPath href="#cta-text">START PROJECT • WTECHVERCE • GET IN TOUCH • WTECHVERCE • </textPath>
                        </text>
                      </svg>
                    </div>

                    {/* Inner white circle with logo */}
                    <div className="relative z-10 w-28 h-28 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden p-4">
                      <img src="/wtechvercefavicon.jpeg" alt="WTechVerce" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* Big heading */}
          <FadeIn delay={0.1}>
            <div className="overflow-hidden">
              <TextRevealHeading as="h2" className="text-[clamp(2.5rem,8vw,9rem)] font-black text-white leading-[0.95] tracking-[-0.04em] text-center">
                LET'S WORK<br />
                <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}>TOGETHER</span>
              </TextRevealHeading>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg" filled>
                Schedule a Consultation <ArrowRight className="w-5 h-5" />
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                View Our Work <ArrowUpRight className="w-5 h-5" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
