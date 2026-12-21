import type { Metadata } from "next";
import FounderPageClient from "@/components/FounderPageClient";
import { founderProfile } from "@/data/team";

export const metadata: Metadata = {
  title: "Waheed Ahmed — Founder & CEO | 6+ Years Custom Web Developer",
  description:
    "Meet Waheed Ahmed, Founder & CEO of WTechVerce and a custom web developer with 6+ years of experience in Web Development, Next.js, React.js, WordPress, Shopify, SEO, SaaS, and App Development.",
  alternates: {
    canonical: "https://wtechverce.com/founder",
  },
  openGraph: {
    type: "profile",
    url: "https://wtechverce.com/founder",
    title: "Waheed Ahmed — Founder & CEO | WTechVerce",
    description: founderProfile.bio,
    images: [
      {
        url: "/Waheed-Ahmed.png",
        width: founderProfile.width,
        height: founderProfile.height,
        alt: founderProfile.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waheed Ahmed — Founder & CEO | WTechVerce",
    description: founderProfile.bio,
    images: ["/Waheed-Ahmed.png"],
  },
};

export default function FounderPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founderProfile.name,
    jobTitle: founderProfile.role,
    description: founderProfile.bio,
    url: "https://wtechverce.com/founder",
    image: "https://wtechverce.com/Waheed-Ahmed.png",
    email: founderProfile.email,
    telephone: "+92-313-7102600",
    worksFor: {
      "@type": "Organization",
      name: "WTechVerce",
      url: "https://wtechverce.com",
    },
    knowsAbout: founderProfile.skills.map((s) => s.name),
    sameAs: founderProfile.socials.map((s) => s.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <FounderPageClient />
    </>
  );
}
