import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Website, Ecommerce & SEO Project Portfolio | WTechVerce" },
  description:
    "See website, ecommerce, web app and SEO projects by WTechVerce, with the goals, challenges and solutions behind each project we delivered.",
  keywords: ["web design portfolio", "WTechVerce"],
  // ✅ This canonical applies to the /portfolio listing page.
  // Each portfolio detail page sets its own canonical via generateMetadata in [slug]/page.tsx
  alternates: {
    canonical: "https://wtechverce.com/portfolio",
  },

  openGraph: {
    title: { absolute: "Website, Ecommerce & SEO Project Portfolio | WTechVerce" },
    description:
      "See website, ecommerce, web app and SEO projects by WTechVerce, with the goals, challenges and solutions behind each project we delivered.",
    url: "https://wtechverce.com/portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WTechVerce Portfolio - Real Projects, Real Impact",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "Website, Ecommerce & SEO Project Portfolio | WTechVerce" },
    description:
      "See website, ecommerce, web app and SEO projects by WTechVerce, with the goals, challenges and solutions behind each project we delivered.",
    images: ["/og-image.png"],
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
