import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle, ShoppingCart, CreditCard, BarChart, Smartphone, ShieldCheck, Store, Layers, Zap, RefreshCw, Code2, Check, Clock, TrendingUp, DollarSign } from "lucide-react";
import Button from "@/components/ui/Button";
import NoiseTexture from "@/components/ui/NoiseTexture";

export const metadata: Metadata = {
  title: { absolute: "Ecommerce Store Setup and SEO Services | WTechVerce" },
  description:
    "Launch a Shopify or WooCommerce store with clear product pages, smooth checkout and ongoing SEO that helps buyers find your products.",
  keywords: ["ecommerce store setup and SEO services", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/services/ecommerce-development-services",
  },
  openGraph: {
    title: { absolute: "Ecommerce Store Setup and SEO Services | WTechVerce" },
    description:
      "Launch a Shopify or WooCommerce store with clear product pages, smooth checkout and ongoing SEO that helps buyers find your products.",
    url: "https://wtechverce.com/services/ecommerce-development-services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "Ecommerce Store Setup and SEO Services | WTechVerce" },
    description:
      "Launch a Shopify or WooCommerce store with clear product pages, smooth checkout and ongoing SEO that helps buyers find your products.",
  },
};

export default function EcommerceDevelopmentServicesPage() {
  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden pt-32 pb-24">
      {/* STRUCTURED DATA: SERVICE SCHEMA */}
      <Script id="service-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "eCommerce Web Development Company & Online Store Solutions",
          "provider": {
            "@type": "Organization",
            "name": "WTechVerce",
            "url": "https://wtechverce.com"
          },
          "description": "WTechVerce is a full-cycle eCommerce web development company delivering custom Shopify Plus storefronts, B2B eCommerce portals, custom eCommerce development services, and scalable WooCommerce platforms.",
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
              "name": "Which ecommerce platforms do you work with?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We work with Shopify and WooCommerce, and suggest the option that fits your products, budget and daily workflow."
              }
            },
            {
              "@type": "Question",
              "name": "Do you help the store get found on Google?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We work on product and category pages, site structure and technical SEO, then keep improving based on search data."
              }
            },
            {
              "@type": "Question",
              "name": "Can you build a store with custom features?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Tell us how you sell, and we will plan the features your store needs around that process."
              }
            },
            {
              "@type": "Question",
              "name": "Do you work on B2B stores?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. A B2B store can include features such as account pricing, bulk orders and quote requests."
              }
            },
            {
              "@type": "Question",
              "name": "What makes a store convert better?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Fast pages, clear product information, visible delivery and return details and a short checkout all help shoppers buy."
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF8833]/30 bg-[#FF8833]/10 text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-6">
            eCommerce Engineering &amp; Architecture
          </div>
          <h1 data-text-reveal className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.05]">
            Ecommerce Store Setup <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8833] to-[#ffb885]">and SEO Services</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            We set up Shopify and WooCommerce stores with clear product pages and a simple checkout, then work on SEO so shoppers can find your products and buy with confidence.
          </p>
          <p className="text-base text-gray-400 leading-relaxed mb-10">We set up online stores for small and growing businesses, from product pages to checkout, then work on SEO so shoppers can find you.</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/contact" variant="primary" size="lg" filled>
              Launch Your eCommerce Store <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              Explore eCommerce Portfolio
            </Button>
          </div>
        </div>

        {/* HERO SHOWCASE IMAGE WITH SEMANTIC ALT */}
        <div className="relative w-full h-[320px] md:h-[460px] rounded-3xl overflow-hidden border border-white/10 mb-32 group shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80"
            alt="Ecommerce web development company dashboard and custom online store architecture"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02050A] via-[#02050A]/40 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#FF8833] font-bold">Conversion Rate Optimization</span>
              <h3 className="text-xl md:text-2xl font-bold text-white">Stores Planned for Easy Shopping and Simple Management</h3>
            </div>
            <span className="text-xs text-gray-400 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              Shopify Plus · Headless Next.js · WooCommerce · B2B
            </span>
          </div>
        </div>

        {/* SEARCH INTENT: PROBLEM TO SOLUTION FRAMING */}
        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <span className="text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-3 block">High-Converting Commerce</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-6">Why Generic Store Templates Destroy Checkout Conversion Rates</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">Slow pages, unclear product details and long checkouts make shoppers leave. A store should answer their questions and make buying simple.</p>
            <p className="text-gray-400 leading-relaxed mb-6">We build on Shopify or WooCommerce and choose the setup that fits your catalogue, budget and daily work.</p>
            <p className="text-gray-400 leading-relaxed">When your business needs something specific, we plan custom features around the way you sell.</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <Store className="w-6 h-6 text-[#FF8833]" />, title: "Shopify Plus Stores", desc: "Stores for brands with larger needs." },
              { icon: <Code2 className="w-6 h-6 text-[#FF8833]" />, title: "Shopify Apps", desc: "Add features your store is missing." },
              { icon: <Layers className="w-6 h-6 text-[#FF8833]" />, title: "B2B Wholesale Portals", desc: "Account pricing and bulk ordering." },
              { icon: <ShieldCheck className="w-6 h-6 text-[#FF8833]" />, title: "Secure Checkout", desc: "Payments handled through trusted providers." },
            ].map((item, i) => (
              <div key={i} className="bg-[#0A0F1A] border border-white/5 p-6 rounded-2xl">
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* COMPARISON MATRIX: HEADLESS & SHOPIFY PLUS VS MONOLITHIC & GENERIC */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-3 block">Platform Decision Matrix</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-4">Headless &amp; Shopify Plus vs. Standard Off-The-Shelf Stores</h2>
            <p className="text-gray-400 text-base">Compare the common ways to build a store and pick the one that suits your stage.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-white/10 rounded-2xl bg-[#0A0F1A]">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-gray-400">Commerce Metric</th>
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-[#FF8833]">Headless Next.js + Shopify</th>
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-gray-400">Shopify Plus (Custom Liquid)</th>
                  <th className="p-4 md:p-6 text-sm font-bold uppercase tracking-wider text-gray-500">Standard Pre-Made Theme</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">Page Speed &amp; Core Web Vitals</td>
                  <td className="p-4 md:p-6 text-[#FF8833]">Optimized Core Web Vitals; instant client-side routing; 95+ PageSpeed.</td>
                  <td className="p-4 md:p-6 text-gray-300">Fast 1.5–2s load times; clean asset trees and optimized images.</td>
                  <td className="p-4 md:p-6 text-gray-500">Sluggish 3.5–6s loads with 30+ plugin script bottlenecks.</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">Checkout Customization</td>
                  <td className="p-4 md:p-6 text-[#FF8833]">Complete UI freedom; custom 1-click checkout and bespoke upsells.</td>
                  <td className="p-4 md:p-6 text-gray-300">Checkout Extensibility; customized blocks and localized shipping rules.</td>
                  <td className="p-4 md:p-6 text-gray-500">Locked checkout interface; zero brand customization possible.</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">B2B &amp; Wholesale Capabilities</td>
                  <td className="p-4 md:p-6 text-[#FF8833]">Complex tiered pricing, net payment terms, and custom buyer portals.</td>
                  <td className="p-4 md:p-6 text-gray-300">Native Shopify B2B company profiles, price lists, and catalogs.</td>
                  <td className="p-4 md:p-6 text-gray-500">Requires brittle third-party apps that slow down collection pages.</td>
                </tr>
                <tr>
                  <td className="p-4 md:p-6 font-semibold text-white">Scalability Under Flash Sales</td>
                  <td className="p-4 md:p-6 text-[#FF8833]">Unlimited edge concurrency via global CDNs; zero server crashes.</td>
                  <td className="p-4 md:p-6 text-gray-300">High-volume infrastructure backed by Shopify&apos;s global cloud.</td>
                  <td className="p-4 md:p-6 text-gray-500">Prone to database lockups and cart timeouts during traffic surges.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CORE COMMERCE CAPABILITIES */}
        <div className="mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-3 block">Complete Commerce Mechanics</span>
            <h2 data-text-reveal className="text-3xl md:text-4xl font-black mb-4">What Your Online Store Can Include</h2>
            <p className="text-gray-400 text-base">The features below are planned according to your products, market and budget.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent">
              <h3 className="text-2xl font-bold mb-4 text-white">Seamless Payment Integrations</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">Offer payment methods your customers already use. Availability depends on your country and provider.</p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#FF8833]" /> Stripe, PayPal, Apple Pay, Google Pay</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#FF8833]" /> Klarna, Afterpay Buy Now Pay Later (BNPL)</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#FF8833]" /> Multi-currency checkout and automated sales tax</li>
              </ul>
            </div>
            <div className="p-8 border border-[#FF8833]/30 rounded-3xl bg-[#FF8833]/5 relative">
              <div className="absolute -top-3 right-6 px-3 py-1 bg-[#FF8833] text-black text-xs font-black uppercase rounded-full tracking-wider">High Conversion</div>
              <h3 className="text-2xl font-bold mb-4 text-white">Frictionless Checkout</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">A short, clear checkout helps shoppers finish their order without confusion.</p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">Address autofill where supported</li>
                <li className="flex items-center gap-2">Related product offers in the cart</li>
                <li className="flex items-center gap-2">Guest checkout option</li>
              </ul>
            </div>
            <div className="p-8 border border-white/10 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent">
              <h3 className="text-2xl font-bold mb-4 text-white">Inventory &amp; ERP Integration</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">Keep stock and orders in step with the business tools you already use.</p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">Inventory and dispatch sync</li>
                <li className="flex items-center gap-2">Low stock alerts and backorder rules</li>
                <li className="flex items-center gap-2">B2B catalogue views and invoices</li>
              </ul>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="bg-gradient-to-r from-[#FF8833]/10 to-transparent border border-[#FF8833]/20 rounded-[2.5rem] p-10 md:p-16 mb-32">
          <div className="max-w-3xl">
            <span className="text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-3 block">Why Partner With Us</span>
            <h2 className="text-3xl md:text-4xl font-black mb-6">An Online Store Built to Help You Sell</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">We look at your store from two sides: what makes buying easy for customers and what makes managing it easy for you.</p>
            <ul className="space-y-4">
              {[
                "High-performance store engineering with fast catalog rendering and Core Web Vitals optimization.",
                "Custom Shopify Plus development with custom Liquid sections and checkout extensibility.",
                "B2B eCommerce development services including wholesale portals, tier pricing, and ERP integration.",
                "Rigorous shopping cart architecture protecting customer transaction data with zero vendor lock-in.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-[#FF8833] shrink-0 mt-0.5" /> <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RELEVANT ECOMMERCE CASE STUDY */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-3 block">Proven Execution</span>
              <h2 data-text-reveal className="text-3xl md:text-4xl font-black">Featured eCommerce Projects</h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-[#FF8833] font-bold hover:underline mt-4 md:mt-0">
              View All Case Studies <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/portfolio/ecommerce-website-development" className="group bg-[#0A0F1A] border border-white/5 hover:border-[#FF8833]/40 rounded-3xl p-8 transition-all">
              <span className="text-xs uppercase tracking-widest text-[#FF8833] font-bold block mb-3">Headless eCommerce</span>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#FF8833] transition-colors mb-4">
                High-Conversion D2C Storefront Architecture
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Delivered a headless React storefront integrated with Shopify APIs, automated inventory sync, regional payment gateways, and a responsive mobile checkout flow.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                Explore Case Study <ArrowRight className="w-4 h-4 text-[#FF8833]" />
              </span>
            </Link>

            <Link href="/portfolio/restaurant-ordering-system" className="group bg-[#0A0F1A] border border-white/5 hover:border-[#00B4D8]/40 rounded-3xl p-8 transition-all">
              <span className="text-xs uppercase tracking-widest text-[#00B4D8] font-bold block mb-3">Online Ordering &amp; Payments</span>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#00B4D8] transition-colors mb-4">
                Restaurant Food Ordering &amp; Live Checkout System
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Engineered real-time mobile ordering, digital payment processing, and dispatch tracking that saved 30% in third-party marketplace commissions.
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                Explore Case Study <ArrowRight className="w-4 h-4 text-[#00B4D8]" />
              </span>
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-32">
          <div className="text-center mb-12">
            <span className="text-[#FF8833] text-xs font-bold uppercase tracking-widest mb-2 block">Common Questions</span>
            <h2 data-text-reveal className="text-3xl font-black">Frequently Asked Questions About eCommerce Development</h2>
          </div>
          <div className="space-y-6">
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Which ecommerce platforms do you work with?</h4>
              <p className="text-gray-400 leading-relaxed">
                We work with Shopify and WooCommerce, and suggest the option that fits your products, budget and daily workflow.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Do you help the store get found on Google?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes. We work on product and category pages, site structure and technical SEO, then keep improving based on search data.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Can you build a store with custom features?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes. Tell us how you sell, and we will plan the features your store needs around that process.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">Do you work on B2B stores?</h4>
              <p className="text-gray-400 leading-relaxed">
                Yes. A B2B store can include features such as account pricing, bulk orders and quote requests.
              </p>
            </div>
            <div className="border-b border-white/10 pb-6">
              <h4 className="text-lg font-bold mb-2">What makes a store convert better?</h4>
              <p className="text-gray-400 leading-relaxed">
                Fast pages, clear product information, visible delivery and return details and a short checkout all help shoppers buy.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 data-text-reveal className="text-4xl font-black mb-6">Ready to Scale Your eCommerce Revenue?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Get in touch with WTechVerce&apos;s ecommerce engineers to discuss your storefront vision, custom integrations, and growth strategy.
          </p>
          <Button href="/contact" variant="primary" size="lg" filled>
            Start Your eCommerce Project <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </main>
  );
}
