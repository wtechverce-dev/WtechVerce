import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Contact Our Web Design and SEO Agency | WTechVerce" },
  description:
    "Tell us about your website, online store, app or marketing goals. Contact WTechVerce to discuss your project, timeline and budget with our team.",
  keywords: ["hire web design and SEO agency", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/contact",
  },
  openGraph: {
    title: { absolute: "Contact Our Web Design and SEO Agency | WTechVerce" },
    description:
      "Tell us about your website, online store, app or marketing goals. Contact WTechVerce to discuss your project, timeline and budget with our team.",
    url: "https://wtechverce.com/contact",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact WTechVerce - Start Your Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "Contact Our Web Design and SEO Agency | WTechVerce" },
    description:
      "Tell us about your website, online store, app or marketing goals. Contact WTechVerce to discuss your project, timeline and budget with our team.",
    images: ["/og-image.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
