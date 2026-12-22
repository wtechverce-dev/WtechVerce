import type { Metadata } from "next";
import GSAPScrollAnimations from "@/components/ui/GSAPScrollAnimations";

export const metadata: Metadata = {
  title: { absolute: "Website, App, SEO & Marketing Services | WTechVerce" },
  description:
    "Explore our website design, ecommerce store, mobile app, SEO and digital marketing services, built to help your business get found and grow online.",
  keywords: ["digital agency services", "WTechVerce"],
  alternates: {
    canonical: "https://wtechverce.com/services",
  },
  openGraph: {
    title: { absolute: "Website, App, SEO & Marketing Services | WTechVerce" },
    description:
      "Explore our website design, ecommerce store, mobile app, SEO and digital marketing services, built to help your business get found and grow online.",
    url: "https://wtechverce.com/services",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WTechVerce - Web & Software Development Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: { absolute: "Website, App, SEO & Marketing Services | WTechVerce" },
    description:
      "Explore our website design, ecommerce store, mobile app, SEO and digital marketing services, built to help your business get found and grow online.",
    images: ["/og-image.png"],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Global GSAP scanner — fires text-reveal on [data-text-reveal] elements */}
      <GSAPScrollAnimations />
      {children}
    </>
  );
}

