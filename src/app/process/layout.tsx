import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Our Website Design and Growth Process | WTechVerce" },
  description:
    "See how we plan, design, build, test and launch your website, then support its growth with SEO and marketing, with clear updates at every stage.",
  keywords: ["website design process", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/process",
  },
  openGraph: {
    title: { absolute: "Our Website Design and Growth Process | WTechVerce" },
    description:
      "See how we plan, design, build, test and launch your website, then support its growth with SEO and marketing, with clear updates at every stage.",
    url: "https://wtechverce.com/process",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WTechVerce Development Process",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "Our Website Design and Growth Process | WTechVerce" },
    description:
      "See how we plan, design, build, test and launch your website, then support its growth with SEO and marketing, with clear updates at every stage.",
    images: ["/og-image.png"],
  },
};

export default function ProcessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
