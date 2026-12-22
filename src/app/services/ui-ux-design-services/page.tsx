import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, PenTool, Layers, Eye, Smartphone, Layout, Sparkles, Compass, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import NoiseTexture from "@/components/ui/NoiseTexture";

export const metadata: Metadata = {
  title: { absolute: "UI/UX Design for Small Business Websites | WTechVerce" },
  description:
    "Clear, user friendly website and app design, from wireframes to Figma prototypes, so visitors can find what they need and contact or buy with ease.",
  keywords: ["UI UX design for small business websites", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/services/ui-ux-design-services",
  },
  openGraph: {
    title: { absolute: "UI/UX Design for Small Business Websites | WTechVerce" },
    description:
      "Clear, user friendly website and app design, from wireframes to Figma prototypes, so visitors can find what they need and contact or buy with ease.",
    url: "https://wtechverce.com/services/ui-ux-design-services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "UI/UX Design for Small Business Websites | WTechVerce" },
    description:
      "Clear, user friendly website and app design, from wireframes to Figma prototypes, so visitors can find what they need and contact or buy with ease.",
  },
};

export default function UiUxDesignServicesPage() {
  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden pt-32 pb-24">
      <Script id="service-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Professional UI/UX Design Services",
          "provider": {
            "@type": "Organization",
            "name": "WTechVerce",
            "url": "https://wtechverce.com"
          },
          "description": "Enhance your digital product with modern UI/UX design services. We focus on creating clean, intuitive, and engaging interfaces that your users will love.",
          "areaServed": [
            { "@type": "Country", "name": "United States" },
            { "@type": "Country", "name": "United Kingdom" },
            { "@type": "Country", "name": "Canada" },
            { "@type": "Country", "name": "Australia" }
          ]
        })}
      </Script>
      <Script id="faq-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is included in your UI/UX design process?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We learn your goals and users, map the main journeys, create wireframes and then design the screens."
              }
            },
            {
              "@type": "Question",
              "name": "What files do we receive?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You receive the agreed design files, such as wireframes, screen designs and a clickable Figma prototype."
              }
            },
            {
              "@type": "Question",
              "name": "Why create wireframes first?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Wireframes settle layout and user flow early, when changes are quicker and cheaper to make."
              }
            },
            {
              "@type": "Question",
              "name": "Do you design for mobile and desktop?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We plan layouts for phones, tablets and desktops."
              }
            }
          ]
        })}
      </Script>

      <NoiseTexture />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* HERO */}
        <div className="max-w-4xl mb-20">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors">
            ← Back to Services
          </Link>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6B21A8]/30 bg-[#6B21A8]/10 text-[#c87bff] text-xs font-bold uppercase tracking-widest mb-6">
            Human-Centric Interface Design
          </div>
          <h1 data-text-reveal className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.05]">
            UI/UX Design for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B21A8] to-[#c87bff]">Small Business Websites</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            Good design helps visitors find what they need without thinking twice. We map user journeys, sketch wireframes and build Figma prototypes you can review before development starts.
          </p>
          <p className="text-base text-gray-400 leading-relaxed mb-10">We design websites and apps that look clean and are easy to use.</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary" size="lg" filled>
              Request Design Consultation <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              Explore Design Showcase
            </Button>
          </div>
        </div>

        {/* HERO SHOWCASE IMAGE WITH SEMANTIC ALT */}
        <div className="relative w-full h-[320px] md:h-[460px] rounded-3xl overflow-hidden border border-white/10 mb-32 group shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1600&q=80"
            alt="Modern UI UX design services interface mockup"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02050A] via-[#02050A]/40 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c87bff] font-bold">Design Systems &amp; UX</span>
              <h3 className="text-xl md:text-2xl font-bold text-white">Design Based on How People Use Products</h3>
            </div>
            <span className="text-xs text-gray-400 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              Figma · WCAG 2.1 AA
            </span>
          </div>
        </div>

        {/* SECTION 1: USER-CENTERED DESIGN ARCHITECTURE */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <span className="text-[#c87bff] text-xs font-bold uppercase tracking-widest mb-3 block">Methodical Strategy</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-6">Design Planned Around Your Users</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">Good design helps people understand a page and finish their task.</p>
            <p className="text-gray-400 leading-relaxed mb-6">We design screens around your brand, content and user journeys.</p>
            <p className="text-gray-400 leading-relaxed">Reusable components keep screens consistent and easier to update.</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <Compass className="w-6 h-6 text-[#c87bff]" />, title: "User Research", desc: "Learn what your users need." },
              { icon: <Layout className="w-6 h-6 text-[#c87bff]" />, title: "Design Systems", desc: "Consistent, reusable components." },
              { icon: <Smartphone className="w-6 h-6 text-[#c87bff]" />, title: "Mobile UI Ergonomics", desc: "Comfortable layouts for phones." },
              { icon: <Users className="w-6 h-6 text-[#c87bff]" />, title: "Usability Testing", desc: "See where people get stuck." },
            ].map((item, i) => (
              <div key={i} className="bg-[#0A0F1A] border border-white/5 p-6 rounded-2xl">
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: WIREFRAMING AND PROTOTYPING */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#c87bff] text-xs font-bold uppercase tracking-widest mb-3 block">From Idea to Interactive Reality</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-4">Wireframing and Prototyping</h2>
            <p className="text-gray-400 text-base">Clickable prototypes let you test the flow before development begins.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Information Architecture", desc: "Organize pages and menus clearly." },
              { step: "02", title: "Low-Fi Wireframing", desc: "Simple sketches of layout and flow." },
              { step: "03", title: "Hi-Fi Prototyping", desc: "Clickable screens close to the final look." },
              { step: "04", title: "Developer Handoff", desc: "Clear files and notes for developers." },
            ].map((s, i) => (
              <div key={i} className="relative p-8 border border-white/10 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent">
                <div className="text-5xl font-black text-white/5 mb-6">{s.step}</div>
                <h4 className="text-xl font-bold mb-3">{s.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="bg-gradient-to-r from-[#6B21A8]/10 to-transparent border border-[#6B21A8]/20 rounded-[2.5rem] p-10 md:p-16 mb-32">
          <div className="max-w-3xl">
            <span className="text-[#c87bff] text-xs font-bold uppercase tracking-widest mb-3 block">The WTechVerce Edge</span>
            <h3 className="text-3xl font-black mb-6">Interfaces People Can Use With Ease</h3>
            <p className="text-gray-300 mb-8 leading-relaxed">We design clear layouts, readable text and obvious next steps.</p>
            <ul className="space-y-4">
              {[
                "Recognized premium UI UX design agency partnering with ambitious technology companies worldwide.",
                "Custom digital product interface design tailored for web applications, SaaS dashboards, and mobile apps.",
                "Thorough software prototype wireframing services that prevent expensive engineering iterations.",
                "Responsive website layout design that delivers unmatched fluidity on smartphones, tablets, and desktops.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-[#c87bff] shrink-0 mt-0.5" /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-32">
          <div className="text-center mb-12">
            <span className="text-[#c87bff] text-xs font-bold uppercase tracking-widest mb-2 block">Common Questions</span>
            <h2 data-text-reveal className="text-3xl font-black">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">What is included in your UI/UX design process?</h4>
              <p className="text-gray-400 leading-relaxed">
                We learn your goals and users, map the main journeys, create wireframes and then design the screens.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">What files do we receive?</h4>
              <p className="text-gray-400 leading-relaxed">
                You receive the agreed design files, such as wireframes, screen designs and a clickable Figma prototype.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Why create wireframes first?</h4>
              <p className="text-gray-400 leading-relaxed">
                Wireframes settle layout and user flow early, when changes are quicker and cheaper to make.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Do you design for mobile and desktop?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes. We plan layouts for phones, tablets and desktops.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 data-text-reveal className="text-4xl font-black mb-6">Ready for World-Class UI/UX Design?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Partner with WTechVerce's design studio to craft intuitive, engaging digital products that delight users and fuel sustainable business growth.
          </p>
          <Button href="/contact" variant="primary" size="lg" filled>
            Start Your UI/UX Project <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </main>
  );
}
