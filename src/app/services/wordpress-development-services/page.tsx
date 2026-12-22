import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle, Database, Layout, Shield, Zap, ShoppingCart, Code2, Layers, Check, Clock, Sparkles, Terminal, FileCode } from "lucide-react";
import Button from "@/components/ui/Button";
import NoiseTexture from "@/components/ui/NoiseTexture";

export const metadata: Metadata = {
  title: { absolute: "WordPress Website Design for Small Business | WTechVerce" },
  description:
    "Our WordPress website design gives small businesses a fast, secure and easy to edit site, with custom themes and on-page SEO setup included.",
  keywords: ["WordPress website design for small business", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/services/wordpress-development-services",
  },
  openGraph: {
    title: { absolute: "WordPress Website Design for Small Business | WTechVerce" },
    description:
      "Our WordPress website design gives small businesses a fast, secure and easy to edit site, with custom themes and on-page SEO setup included.",
    url: "https://wtechverce.com/services/wordpress-development-services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "WordPress Website Design for Small Business | WTechVerce" },
    description:
      "Our WordPress website design gives small businesses a fast, secure and easy to edit site, with custom themes and on-page SEO setup included.",
  },
};

export default function WordPressDevelopmentServicesPage() {
  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden pt-32 pb-24">
      {/* STRUCTURED DATA: SERVICE SCHEMA */}
      <Script id="service-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Custom WordPress Development Services & Enterprise CMS Solutions",
          "provider": {
            "@type": "Organization",
            "name": "WTechVerce",
            "url": "https://wtechverce.com"
          },
          "description": "WTechVerce is a custom WordPress development company providing professional WordPress development services, custom themes, plugin engineering, and WooCommerce platforms.",
          "areaServed": [
            { "@type": "Country", "name": "United States" },
            { "@type": "Country", "name": "United Kingdom" },
            { "@type": "Country", "name": "Canada" },
            { "@type": "Country", "name": "Australia" }
          ]
        })}
      </Script>

      {/* STRUCTURED DATA: FAQ SCHEMA */}
      <Script id="faq-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Why choose a custom theme over a ready-made one?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A custom theme includes only what your business needs, which keeps the site easier to manage and often faster."
              }
            },
            {
              "@type": "Question",
              "name": "Why use WordPress for a business website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It lets your team edit content easily, has a large plugin ecosystem and gives you control over your website."
              }
            },
            {
              "@type": "Question",
              "name": "Do you build custom WordPress plugins?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. When an existing plugin does not fit, we can build the feature your business needs."
              }
            },
            {
              "@type": "Question",
              "name": "Can WooCommerce handle a large catalogue?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, with suitable hosting, a lean setup and regular maintenance."
              }
            },
            {
              "@type": "Question",
              "name": "Will a rebuild affect my current traffic?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Rankings can move after any rebuild. We reduce the risk by mapping redirects, keeping useful content and testing before launch."
              }
            }
          ]
        })}
      </Script>

      <NoiseTexture />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* HERO SECTION */}
        <div className="max-w-4xl mb-20">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#6C24FA]/30 bg-[#6C24FA]/10 text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-6">
            Custom WordPress Development Company
          </div>
          <h1 data-text-reveal className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.05]">
            WordPress Website Design <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C24FA] to-[#b785fc]">for Small Business</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            Get a WordPress website your team can update without a developer. We design custom themes, keep plugins lean and set up on-page SEO, so your site stays fast, secure and easy to find.
          </p>
          <p className="text-base text-gray-400 leading-relaxed mb-10">We design WordPress themes, plugins and online stores that your team can manage with ease.</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary" size="lg" filled>
              Start Your WordPress Project <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              View WordPress Case Studies
            </Button>
          </div>
        </div>

        {/* SEARCH INTENT: PROBLEM TO SOLUTION FRAMING */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <span className="text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-3 block">Bespoke CMS Engineering</span>
            <h2 data-text-reveal className="text-3xl font-black mb-6">Why Choose a Custom WordPress Website</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">A ready-made theme is quick to install, but it often carries features you never use and limits what you can change.</p>
            <p className="text-gray-400 leading-relaxed mb-6">Clean templates and a lean plugin list make your site easier to maintain and update.</p>
            <p className="text-gray-400 leading-relaxed">Whether you need a blog, a company site or a store, we plan it around your goals.</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <Layout className="w-6 h-6 text-[#6C24FA]" />, title: "Custom Themes", desc: "A design made for your content." },
              { icon: <Code2 className="w-6 h-6 text-[#6C24FA]" />, title: "Custom Plugins", desc: "Features built around your workflow." },
              { icon: <ShoppingCart className="w-6 h-6 text-[#6C24FA]" />, title: "WooCommerce Stores", desc: "Sell products from your WordPress site." },
              { icon: <Zap className="w-6 h-6 text-[#6C24FA]" />, title: "Headless WordPress", desc: "WordPress editing with a separate frontend." },
            ].map((item, i) => (
              <div key={i} className="bg-[#0A0F1A] border border-white/5 p-6 rounded-2xl hover:border-[#6C24FA]/30 transition-colors">
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* COMPARISON MATRIX: CUSTOM WORDPRESS VS BLOATED TEMPLATES */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-3 block">Performance Comparison</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-4">Bespoke Custom WordPress vs. Bloated Commercial Themes</h2>
            <p className="text-gray-400 text-base">See how a custom build compares with a ready-made theme.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-white/10 rounded-2xl bg-[#0A0F1A]">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-gray-400">Technical Metric</th>
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-[#6C24FA]">Bespoke Custom WordPress</th>
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-gray-400">Commercial Page Builders</th>
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-gray-500">Generic Off-The-Shelf Themes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">Core Web Vitals &amp; Page Speed</td>
                  <td className="p-4 md:p-6 text-[#6C24FA]">Green 90+ PageSpeed scores; lean asset loading and instant LCP.</td>
                  <td className="p-4 md:p-6 text-gray-400">Scores of 25–45; excessive DOM depth, nested divs, and script bloat.</td>
                  <td className="p-4 md:p-6 text-gray-500">Unoptimized asset bundles with 40+ unused CSS/JS files.</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">Security &amp; Vulnerability Profile</td>
                  <td className="p-4 md:p-6 text-[#6C24FA]">Strict input sanitization, nonces, and minimal third-party plugin exposure.</td>
                  <td className="p-4 md:p-6 text-gray-400">Frequent CVE security patches required; high vulnerability surface.</td>
                  <td className="p-4 md:p-6 text-gray-500">Bundled outdated premium plugins that cannot be updated directly.</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">Editorial &amp; Content Management</td>
                  <td className="p-4 md:p-6 text-[#6C24FA]">Custom native Gutenberg blocks tailored strictly to your design system.</td>
                  <td className="p-4 md:p-6 text-gray-400">Complex visual drag-and-drop where editors easily break layouts.</td>
                  <td className="p-4 md:p-6 text-gray-500">Rigid theme option panels that fail when branding evolves.</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">SEO &amp; Semantic HTML Markup</td>
                  <td className="p-4 md:p-6 text-[#6C24FA]">Clean schema.org structured data, semantic headings, and fast crawlability.</td>
                  <td className="p-4 md:p-6 text-gray-400">Messy markup with multiple H1 tags and cluttered non-semantic code.</td>
                  <td className="p-4 md:p-6 text-gray-500">Generic schema defaults with missing business metadata.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CORE WORDPRESS CAPABILITIES */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-3 block">Engineering Capabilities</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-4">WordPress Development Services</h2>
            <p className="text-gray-400 text-base">We build themes and plugins, set up stores, move existing sites and look after security.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 rounded-3xl bg-[#0A0F1A] hover:border-[#6C24FA]/40 transition-colors">
              <Layout className="w-10 h-10 text-[#6C24FA] mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Custom Theme Engineering</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Your approved design turned into an editable theme.</p>
              <span className="text-xs text-[#6C24FA] font-semibold">ACF Pro · Gutenberg Blocks · Tailwind CSS</span>
            </div>

            <div className="p-8 border border-white/10 rounded-3xl bg-[#0A0F1A] hover:border-[#6C24FA]/40 transition-colors">
              <Code2 className="w-10 h-10 text-[#6C24FA] mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Custom Plugin Development</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Features built for your workflow when existing plugins do not fit.</p>
              <span className="text-xs text-[#6C24FA] font-semibold">OOP PHP · REST API · Webhooks · WP-CLI</span>
            </div>

            <div className="p-8 border border-white/10 rounded-3xl bg-[#0A0F1A] hover:border-[#6C24FA]/40 transition-colors">
              <ShoppingCart className="w-10 h-10 text-[#6C24FA] mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">WooCommerce Online Stores</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Stores with clear product pages and a simple checkout.</p>
              <span className="text-xs text-[#6C24FA] font-semibold">WooCommerce · Stripe · PayPal · Redis Cache</span>
            </div>

            <div className="p-8 border border-white/10 rounded-3xl bg-[#0A0F1A] hover:border-[#6C24FA]/40 transition-colors">
              <Zap className="w-10 h-10 text-[#6C24FA] mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Decoupled Headless WordPress</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Keep the WordPress editor and serve pages through a separate modern frontend.</p>
              <span className="text-xs text-[#6C24FA] font-semibold">WPGraphQL · Next.js · Vercel Edge · ISR</span>
            </div>

            <div className="p-8 border border-white/10 rounded-3xl bg-[#0A0F1A] hover:border-[#6C24FA]/40 transition-colors">
              <Shield className="w-10 h-10 text-[#6C24FA] mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Security Hardening &amp; Auditing</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Updates, backups and hardening to lower security risk.</p>
              <span className="text-xs text-[#6C24FA] font-semibold">Cloudflare WAF · SSL · Fail2ban · 2FA</span>
            </div>

            <div className="p-8 border border-white/10 rounded-3xl bg-[#0A0F1A] hover:border-[#6C24FA]/40 transition-colors">
              <Database className="w-10 h-10 text-[#6C24FA] mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Safe Migration &amp; 301 Preservation</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Move content, users and media with a redirect plan.</p>
              <span className="text-xs text-[#6C24FA] font-semibold">Zero Traffic Loss · URL Mapping · Schema Audit</span>
            </div>
          </div>
        </div>

        {/* OUR PROCESS */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-3 block">Proven Methodology</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black">How We Build and Test</h2>
            <p className="text-gray-400 text-base mt-4">We plan, design, build and test in clear stages, so you can review the work as it moves.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Information Architecture", desc: "We plan pages and menus." },
              { step: "02", title: "Custom Theme Coding", desc: "We turn the approved design into a theme." },
              { step: "03", title: "Plugin & API Integration", desc: "We connect the tools you use." },
              { step: "04", title: "Optimization & Launch", desc: "We test speed and forms, then launch." },
            ].map((s, i) => (
              <div key={i} className="relative p-8 border border-white/10 rounded-3xl bg-[#07091A]">
                <div className="text-5xl font-black text-white/5 mb-6">{s.step}</div>
                <h4 className="text-xl font-bold mb-3">{s.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RELEVANT WORDPRESS CASE STUDY & COMPARISON */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-3 block">Proven Execution</span>
              <h2 data-text-reveal className="text-3xl md:text-4xl font-black">Featured WordPress Case Study</h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-[#6C24FA] font-bold hover:underline mt-4 md:mt-0">
              Explore All Case Studies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/portfolio/wordpress-business-website-development" className="group bg-[#0A0F1A] border border-white/5 hover:border-[#6C24FA]/40 rounded-3xl p-8 transition-all">
              <span className="text-xs uppercase tracking-widest text-[#6C24FA] font-bold block mb-3">Custom Theme &amp; SEO Rebuild</span>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#6C24FA] transition-colors mb-4">
                Dental Clinic WordPress Website Rebuild
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Replaced a bloated third-party theme with a hand-coded custom WordPress theme, clean Gutenberg block architecture, local SEO schema markup, and integrated patient appointment booking workflows.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                Read Full Case Study <ArrowRight className="w-4 h-4 text-[#6C24FA]" />
              </span>
            </Link>

            <div className="bg-[#0A0F1A] border border-white/10 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#FD4F00] font-bold block mb-3">Architectural Comparison</span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  WordPress vs Custom Website: Which Fits Your Goals?
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Understand the strategic trade-offs between custom WordPress development and bespoke Next.js web applications regarding performance, budget, and long-term scalability.
                </p>
              </div>
              <Button href="/blog/wordpress-vs-custom-website" variant="outline" size="md">
                Read WordPress vs Custom Guide <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-32">
          <div className="text-center mb-10">
            <span className="text-[#6C24FA] text-xs font-bold uppercase tracking-widest mb-2 block">Common Questions</span>
            <h2 data-text-reveal className="text-3xl font-black">Frequently Asked Questions About WordPress CMS</h2>
          </div>
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Why choose a custom theme over a ready-made one?</h4>
              <p className="text-gray-400 leading-relaxed">
                A custom theme includes only what your business needs, which keeps the site easier to manage and often faster.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Why use WordPress for a business website?</h4>
              <p className="text-gray-400 leading-relaxed">
                It lets your team edit content easily, has a large plugin ecosystem and gives you control over your website.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Do you build custom WordPress plugins?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes. When an existing plugin does not fit, we can build the feature your business needs.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Can WooCommerce handle a large catalogue?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes, with suitable hosting, a lean setup and regular maintenance.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Will a rebuild affect my current traffic?</h4>
              <p className="text-gray-400 leading-relaxed">
                Rankings can move after any rebuild. We reduce the risk by mapping redirects, keeping useful content and testing before launch.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 data-text-reveal className="text-4xl font-black mb-6">Scale With a Custom WordPress Solution</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Get an enterprise CMS engineered for speed, clean editing, and long-term search engine visibility. Let us build a WordPress platform tailored to your brand.
          </p>
          <Button href="/contact" variant="primary" size="lg" filled>
            Start Your Project <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </main>
  );
}
