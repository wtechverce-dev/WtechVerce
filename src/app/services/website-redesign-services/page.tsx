import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { ArrowRight, RefreshCw, Code, LineChart, Shield } from "lucide-react";
import Button from "@/components/ui/Button";
import NoiseTexture from "@/components/ui/NoiseTexture";

export const metadata: Metadata = {
  title: { absolute: "Website Redesign Services Without SEO Loss | WTechVerce" },
  description: "Refresh an outdated website with a faster, cleaner design while we map redirects and protect the pages, content and rankings you already have.",
  alternates: {
    canonical: "https://wtechverce.com/services/website-redesign-services",
  },
};

export default function WebsiteRedesignServicesPage() {
  return (
    <main className="min-h-screen bg-[#02050A] text-white overflow-x-hidden pt-32 pb-24">
      <Script id="service-schema" type="application/ld+json" strategy="beforeInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Website Redesign",
          "provider": {
            "@type": "Organization",
            "name": "WTechVerce"
          },
          "description": "Website redesign for small businesses, with a cleaner layout, better speed and planned redirects.",
          "areaServed": [
            { "@type": "Country", "name": "United States" },
            { "@type": "Country", "name": "United Kingdom" },
            { "@type": "Country", "name": "Canada" },
            { "@type": "Country", "name": "Australia" }
          ]
        })}
      </Script>

      <NoiseTexture />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mb-20">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors">
            ← Back to Services
          </Link>
          <h1 data-text-reveal className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.05]">
            Website Redesign <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FD4F00] to-[#ff8c42]">Without SEO Loss</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed mb-10">
            Refresh an outdated website without starting your search visibility from zero. We review what already works, plan redirects, keep valuable content and rebuild the pages that hold you back.
          </p>
          <Button href="/contact" variant="primary" size="lg" filled>
            Audit Your Website <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-16 mb-32">
          <div>
            <h2 data-text-reveal className="text-3xl font-black mb-6">A New Look That Keeps Your SEO in Mind</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              A redesign can affect your Google rankings if pages or addresses change without a plan. We map old URLs, set up 301 redirects and check key pages after launch to reduce that risk.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: <RefreshCw className="w-6 h-6 text-[#FD4F00]" />, title: "UX Audit", desc: "Find where visitors leave." },
              { icon: <LineChart className="w-6 h-6 text-[#FD4F00]" />, title: "SEO Preservation", desc: "Redirects and content planned." },
              { icon: <Code className="w-6 h-6 text-[#FD4F00]" />, title: "Tech Modernization", desc: "A faster, easier to update site." },
              { icon: <Shield className="w-6 h-6 text-[#FD4F00]" />, title: "Careful Launch", desc: "Tested before it goes live." },
            ].map((item, i) => (
              <div key={i} className="bg-[#0A0F1A] border border-white/5 p-6 rounded-2xl">
                <div className="mb-4">{item.icon}</div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
