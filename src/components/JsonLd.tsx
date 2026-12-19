
// JSON-LD Structured Data for WTechVerce
export default function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WTechVerce",
    url: "https://wtechverce.com",
    logo: "https://wtechverce.com/wtech.png",
    description:
      "WTechVerce is a website development company and web development agency providing custom web development services, responsive websites, eCommerce development, and web applications for businesses worldwide.",
    email: "wtechverce.io@gmail.com",
    telephone: "+92-313-7102600",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
      addressRegion: "Pakistan",
    },
    sameAs: [
      "https://www.linkedin.com/company/wtechverce",
      "https://twitter.com/wtechverce",
      "https://github.com/wtechverce",
      "https://www.facebook.com/wtechverce",
    ],
    foundingDate: "2024",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: "10",
    },
    knowsAbout: [
      "Website Development Company",
      "Web Development Agency",
      "Custom Web Development Services",
      "Custom Website Development Services",
      "Website Design and Development Services",
      "Ecommerce Web Development",
      "WordPress Development",
      "Web Application Development",
      "Custom Software Development",
      "Mobile App Development",
      "UI/UX Design",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "WTechVerce",
    url: "https://wtechverce.com",
    description:
      "WTechVerce is a website development company and web development agency offering custom website and web application development services.",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "WTechVerce",
    url: "https://wtechverce.com",
    email: "wtechverce.io@gmail.com",
    telephone: "+92-313-7102600",
    description:
      "WTechVerce provides website development, custom web development, WordPress development, eCommerce development, website redesign, and web application development services.",
    priceRange: "$$",
    currenciesAccepted: "USD, PKR",
    paymentAccepted: "Bank Transfer, PayPal",
    areaServed: [
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "Canada" },
      { "@type": "Country", "name": "Australia" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "WTechVerce Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Web Development Services",
            description:
              "Custom website development and high-performance React, Next.js, and Node.js web applications.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "WordPress Development",
            description:
              "WordPress website development and customized WordPress solutions for businesses.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ecommerce Web Development",
            description:
              "eCommerce website development using Shopify and WooCommerce.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Website Redesign",
            description:
              "Website redesign and improvements to existing business websites.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Software Development",
            description:
              "Custom business software, internal tools, and complex web applications.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile App Development",
            description:
              "Mobile application development for business requirements.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SaaS Development",
            description:
              "Custom SaaS product development and web-based software platforms.",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
    </>
  );
}
