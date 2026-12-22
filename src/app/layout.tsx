import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import Script from "next/script";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  // 🚀 Core SEO 🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀
  metadataBase: new URL("https://wtechverce.com"),
 title: {
  default: "Web Design & SEO Agency for Small Businesses | WTechVerce",
  template: "%s | WTechVerce",
},
 description:
  "WTechVerce builds websites, online stores and apps, then grows them with SEO and digital marketing for small businesses and startups worldwide.",
  keywords: ["web design and SEO agency for small businesses", "WTechVerce"],
  authors: [{ name: "WTechVerce", url: "https://wtechverce.com" }],
  creator: "WTechVerce",
  publisher: "WTechVerce",
  category: "technology",

  // ─── Canonical & Alternates ─────────────────────────────────────────────────
  alternates: {
    canonical: "https://wtechverce.com",
  },

  // 🚀 Open Graph (Facebook, WhatsApp, LinkedIn previews) 🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wtechverce.com",
    siteName: "WTechVerce",
   title: { absolute: "Web Design & SEO Agency for Small Businesses | WTechVerce" },
description:
  "WTechVerce builds websites, online stores and apps, then grows them with SEO and digital marketing for small businesses and startups worldwide.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WTechVerce - Web Design & SEO Agency",
        type: "image/png",
      },
    ],
  },

  // 🚀 Twitter / X Cards 🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀🚀
  twitter: {
    card: "summary_large_image",
    site: "@wtechverce",
    creator: "@wtechverce",
   title: { absolute: "Web Design & SEO Agency for Small Businesses | WTechVerce" },
description:
  "WTechVerce builds websites, online stores and apps, then grows them with SEO and digital marketing for small businesses and startups worldwide.",
    images: ["/og-image.png"],
  },


  // ─── Robots ─────────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ─── Verification (Uses environment variable if provided) ──────────
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),


  // ─── App Metadata ────────────────────────────────────────────────────────────
  applicationName: "WTechVerce",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <head>
        <link rel="icon" type="image/jpeg" href="/wtechvercefavicon.jpeg" sizes="any" />
        <link rel="apple-touch-icon" href="/wtechvercefavicon.jpeg" />
        <meta name="theme-color" content="#050505" />
        <meta name="color-scheme" content="dark" />
        <JsonLd />
        {/* Google Analytics - load on browser idle to protect initial mobile performance */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EGLJGCFRP6"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EGLJGCFRP6');
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-[#050505] text-white antialiased selection:bg-[#8A2BE2] selection:text-white font-sans flex flex-col">
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

