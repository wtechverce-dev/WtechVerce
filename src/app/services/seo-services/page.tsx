import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Search, TrendingUp, Link as LinkIcon, BarChart2, Globe, Target, Zap, ShieldAlert, Cpu } from "lucide-react";
import Button from "@/components/ui/Button";
import NoiseTexture from "@/components/ui/NoiseTexture";

export const metadata: Metadata = {
  title: { absolute: "SEO Services for New Business Websites | WTechVerce" },
  description:
    "Help your new website get found with keyword research, technical fixes, on-page SEO, useful content and clear monthly reports on your progress.",
  keywords: ["SEO services for new business websites", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/services/seo-services",
  },
  openGraph: {
    title: { absolute: "SEO Services for New Business Websites | WTechVerce" },
    description:
      "Help your new website get found with keyword research, technical fixes, on-page SEO, useful content and clear monthly reports on your progress.",
    url: "https://wtechverce.com/services/seo-services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "SEO Services for New Business Websites | WTechVerce" },
    description:
      "Help your new website get found with keyword research, technical fixes, on-page SEO, useful content and clear monthly reports on your progress.",
  },
};

export default function SeoServicesPage() {
  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden pt-32 pb-24">
      <Script id="service-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Professional SEO Services",
          "provider": {
            "@type": "Organization",
            "name": "WTechVerce",
            "url": "https://wtechverce.com"
          },
          "description": "Boost your online visibility and drive organic traffic with our expert SEO services. We optimize your website to rank higher on Google search results.",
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
              "name": "How long does SEO take to show results?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on your website, competition and starting point. New sites often need several months before steady impressions and clicks appear."
              }
            },
            {
              "@type": "Question",
              "name": "What do your SEO services include?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Keyword research, technical fixes, on-page improvements, content planning, link outreach and regular reporting."
              }
            },
            {
              "@type": "Question",
              "name": "Can SEO help a brand new website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. A new site benefits from clear page targeting, specific long-tail keywords and useful content from the start."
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4C1D95]/40 bg-[#4C1D95]/15 text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-6">
            Search Engine Dominance
          </div>
          <h1 data-text-reveal className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.05]">
            SEO Services for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8a4bfa] to-[#c4b5fd]">New Business Websites</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            A new website needs a clear plan to get found. We research the searches your customers use, fix technical issues, improve your pages and content, and report what changes each month.
          </p>
          <p className="text-base text-gray-400 leading-relaxed mb-10">We help new and small business websites get found. The work starts with your customers' searches and continues with technical fixes, better pages and clear reporting.</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary" size="lg" filled>
              Get a Free Organic Growth Audit <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              View Organic Ranking Results
            </Button>
          </div>
        </div>

        {/* HERO SHOWCASE IMAGE WITH SEMANTIC ALT */}
        <div className="relative w-full h-[320px] md:h-[460px] rounded-3xl overflow-hidden border border-white/10 mb-32 group shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80"
            alt="Expert search engine optimization services"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02050A] via-[#02050A]/40 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#a78bfa] font-bold">Top Google Rankings</span>
              <h3 className="text-xl md:text-2xl font-bold text-white">Honest SEO Built Around What Your Customers Search</h3>
            </div>
            <span className="text-xs text-gray-400 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              GSC Verified · White-Hat
            </span>
          </div>
        </div>

        {/* SECTION 1: TECHNICAL AND ON-PAGE SEO OPTIMIZATION */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <span className="text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-3 block">Structural Excellence</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-6">Technical and On-Page SEO Optimization</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">Search engines need to crawl, load and understand your website. We check indexing, speed, mobile usability, links and page structure, then fix what holds the site back.</p>
            <p className="text-gray-400 leading-relaxed mb-6">We add structured data where it fits, keep the sitemap and robots file in order and connect related pages with useful internal links.</p>
            <p className="text-gray-400 leading-relaxed">Each page gets one clear topic, with a title, headings and content that answer what a buyer wants to know.</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <Search className="w-6 h-6 text-[#a78bfa]" />, title: "Technical Audits", desc: "Check crawling, indexing and errors." },
              { icon: <Cpu className="w-6 h-6 text-[#a78bfa]" />, title: "Core Web Vitals", desc: "Improve loading and page stability." },
              { icon: <Target className="w-6 h-6 text-[#a78bfa]" />, title: "On-Page Targeting", desc: "Give each page a clear search topic." },
              { icon: <BarChart2 className="w-6 h-6 text-[#a78bfa]" />, title: "Content Clusters", desc: "Link related pages around one subject." },
            ].map((item, i) => (
              <div key={i} className="bg-[#0A0F1A] border border-white/5 p-6 rounded-2xl">
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: DRIVE ORGANIC TRAFFIC WITH EXPERT SEO */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-3 block">Organic Growth That Compounds</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-4">Drive Organic Traffic with Expert SEO</h2>
            <p className="text-gray-400 text-base">A good search plan combines keyword research, relevant links and regular review.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent">
              <h3 className="text-2xl font-bold mb-4 text-white">Commercial Keyword Research</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">We look for specific searches from people who need your service, especially phrases a newer website has a realistic chance to compete for.</p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">Specific long-tail keywords</li>
                <li className="flex items-center gap-2">Competitor and search results review</li>
                <li className="flex items-center gap-2">Keywords matched to the right page</li>
              </ul>
            </div>
            <div className="p-8 border border-[#4C1D95]/40 rounded-3xl bg-[#4C1D95]/10 relative">
              <div className="absolute -top-3 right-6 px-3 py-1 bg-[#8a4bfa] text-white text-xs font-black uppercase rounded-full tracking-wider">High Authority</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Off-Page Link Building</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">We reach out to relevant websites so your business can earn genuine mentions and links.</p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">Honest outreach</li>
                <li className="flex items-center gap-2">Relevant guest articles</li>
                <li className="flex items-center gap-2">No private blog networks or spam</li>
              </ul>
            </div>
            <div className="p-8 border border-white/10 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent">
              <h3 className="text-2xl font-bold mb-4 text-white">Continuous Monitoring &amp; ROI</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">We track impressions, clicks, keyword positions and enquiries, then decide what to improve next.</p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">Keyword position tracking</li>
                <li className="flex items-center gap-2">Monthly traffic and enquiry reports</li>
                <li className="flex items-center gap-2">Adjustments after search updates</li>
              </ul>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="bg-gradient-to-r from-[#4C1D95]/15 to-transparent border border-[#4C1D95]/30 rounded-[2.5rem] p-10 md:p-16 mb-32">
          <div className="max-w-3xl">
            <span className="text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-3 block">Demonstrated Performance</span>
            <h3 className="text-3xl font-black mb-6">Why Partner With WTechVerce for Professional SEO Services?</h3>
            <p className="text-gray-300 mb-8 leading-relaxed">You get a plan you can understand, work you can see and reports in plain language.</p>
            <ul className="space-y-4">
              {[
                "Recognized provider of professional SEO services specializing in technology agencies, B2B SaaS, and ecommerce.",
                "Corporate performance marketing solutions engineered around clear customer acquisition cost (CAC) objectives.",
                "Advanced data driven SEO campaigns built to rank for high-profit commercial keywords.",
                "Sustainable search engine marketing traffic growth that protects your business from Google core algorithm shifts.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-[#a78bfa] shrink-0 mt-0.5" /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-32">
          <div className="text-center mb-12">
            <span className="text-[#a78bfa] text-xs font-bold uppercase tracking-widest mb-2 block">Common Questions</span>
            <h2 data-text-reveal className="text-3xl font-black">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">How long does SEO take to show results?</h4>
              <p className="text-gray-400 leading-relaxed">
                It depends on your website, competition and starting point. New sites often need several months before steady impressions and clicks appear.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">What do your SEO services include?</h4>
              <p className="text-gray-400 leading-relaxed">
                Keyword research, technical fixes, on-page improvements, content planning, link outreach and regular reporting.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Can SEO help a brand new website?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes. A new site benefits from clear page targeting, specific long-tail keywords and useful content from the start.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 data-text-reveal className="text-4xl font-black mb-6">Ready to Dominate Google Search Results?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Get an in-depth audit of your current organic visibility, competitor backlink profiles, and an actionable roadmap for search dominance.
          </p>
          <Button href="/contact" variant="primary" size="lg" filled>
            Claim Your SEO Audit <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </main>
  );
}
