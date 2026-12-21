export interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  shortRole: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  /** Matched studio backdrop gradient so object-contain leaves zero visible seam */
  backdrop: string;
  accent: "#FD4F00" | "#6C24FA";
  accentSecondary: string;
  description: string;
  skills: string[];
  isFounder?: boolean;
  experienceLabel?: string;
  profileHref?: string;
  /** Brief spotlight tagline for modal / highlight */
  focusLine: string;
}

export const founderProfile = {
  name: "Waheed Ahmed",
  role: "Founder & CEO",
  headlineRole: "Custom Web Developer · SaaS Architect · SEO Strategist",
  yearsExperience: 6,
  experienceBadge: "6+ Years · Custom Web Developer",
  foundedYear: "2024",
  company: "WTechVerce",
  email: "wtechverce.io@gmail.com",
  phone: "+92 313-7102600",
  phoneHref: "tel:+923137102600",
  location: "Pakistan · Serving Clients Worldwide",
  image: "/Waheed-Ahmed.png",
  imageAlt: "Waheed Ahmed — Founder & CEO of WTechVerce",
  width: 1086,
  height: 1448,
  backdrop:
    "radial-gradient(ellipse 90% 50% at 50% 0%, #736F70 0%, #6E6B6C 55%, #686566 100%)",
  bio: "Founder & CEO with expertise in web development, SaaS solutions, and SEO. Passionate about building innovative digital products, leading development teams, and helping businesses grow through technology.",
  extendedBio: [
    "With 6+ years of hands-on experience as a custom web developer, Waheed Ahmed turns ambitious business ideas into fast, scalable, and conversion-ready digital products. From custom-coded web platforms and modern React / Next.js applications to full SaaS products, WordPress builds, Shopify stores, and mobile apps, every project is engineered for real-world performance.",
    "Beyond writing clean, maintainable code, Waheed brings deep technical SEO thinking and strategic leadership to every engagement. As Founder & CEO of WTechVerce, he leads a specialized team of developers, SEO strategists, and digital marketers helping startups and growing businesses scale with confidence.",
  ],
  skills: [
    {
      name: "Web Development",
      category: "Engineering",
      accent: "#FD4F00" as const,
      summary:
        "End-to-end custom website architecture engineered for speed, responsive layouts, clean code, and long-term maintainability.",
    },
    {
      name: "Next.js",
      category: "Frontend & Full-Stack",
      accent: "#6C24FA" as const,
      summary:
        "SEO-first server rendering, App Router systems, dynamic routes, performance tuning, and production-ready web platforms.",
    },
    {
      name: "React.js",
      category: "Frontend & UI",
      accent: "#FD4F00" as const,
      summary:
        "Interactive, component-driven interfaces, dashboards, and smooth user experiences built for complex business workflows.",
    },
    {
      name: "WordPress",
      category: "CMS Solutions",
      accent: "#6C24FA" as const,
      summary:
        "Custom WordPress websites, tailored themes, flexible content workflows, and manageable business sites built to convert.",
    },
    {
      name: "Shopify",
      category: "eCommerce",
      accent: "#FD4F00" as const,
      summary:
        "High-converting Shopify storefronts, custom sections, streamlined product flows, and smooth checkout experiences.",
    },
    {
      name: "SEO",
      category: "Organic Growth",
      accent: "#6C24FA" as const,
      summary:
        "Technical foundations, clean site structure, Core Web Vitals optimization, and search strategies built right into development.",
    },
    {
      name: "SaaS Development",
      category: "Product Engineering",
      accent: "#FD4F00" as const,
      summary:
        "Scalable multi-user SaaS platforms with custom dashboards, authentication, role workflows, and growth-ready architecture.",
    },
    {
      name: "App Development",
      category: "Digital Products",
      accent: "#6C24FA" as const,
      summary:
        "Modern web and mobile app experiences designed around real user needs, reliable APIs, and cross-device performance.",
    },
  ],
  journey: [
    {
      step: "01",
      period: "Years 1 – 2",
      title: "Custom Web Development Foundations",
      accent: "#FD4F00" as const,
      description:
        "Started building custom websites from the ground up — mastering responsive layouts, clean frontend engineering, backend logic, and core web performance standards for real business use cases.",
      highlights: ["Custom Coding", "Responsive Systems", "Performance Basics"],
    },
    {
      step: "02",
      period: "Years 3 – 4",
      title: "CMS, eCommerce & Technical SEO Mastery",
      accent: "#6C24FA" as const,
      description:
        "Expanded into WordPress, Shopify, and search-focused web engineering — combining conversion-driven design with technical SEO so client sites both look sharp and rank organically.",
      highlights: ["WordPress & Shopify", "Technical SEO", "Conversion UX"],
    },
    {
      step: "03",
      period: "Years 5 – 6",
      title: "SaaS, Modern Stacks & Founding WTechVerce",
      accent: "#FD4F00" as const,
      description:
        "Transitioned into full-stack React.js, Next.js, SaaS product architecture, and app development — founding WTechVerce in 2024 to lead a dedicated agency team serving clients worldwide.",
      highlights: ["Next.js & React.js", "SaaS & Apps", "Agency Leadership"],
    },
  ],
  pillars: [
    {
      title: "Built For Speed & Scale",
      description:
        "Every line of code is structured for fast load times, clean maintainability, and future business expansion.",
      accent: "#FD4F00" as const,
    },
    {
      title: "SEO-Ready From Day One",
      description:
        "Development and search strategy work together so every launch starts with a strong organic foundation.",
      accent: "#6C24FA" as const,
    },
    {
      title: "Product & Business Mindset",
      description:
        "Technology only matters when it drives outcomes — leads, sales, retention, and smoother operations.",
      accent: "#FD4F00" as const,
    },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/wtechverce" },
    { label: "Twitter / X", href: "https://twitter.com/wtechverce" },
    { label: "GitHub", href: "https://github.com/wtechverce" },
    { label: "Facebook", href: "https://www.facebook.com/wtechverce" },
  ],
};

export const teamMembers: TeamMember[] = [
  {
    id: "waheed-ahmed",
    index: "01",
    name: "Waheed Ahmed",
    role: "Founder & CEO",
    shortRole: "Founder & CEO",
    image: "/Waheed-Ahmed.png",
    imageAlt: "Waheed Ahmed — Founder & CEO at WTechVerce",
    width: 1086,
    height: 1448,
    backdrop:
      "radial-gradient(ellipse 90% 50% at 50% 0%, #736F70 0%, #6E6B6C 55%, #686566 100%)",
    accent: "#FD4F00",
    accentSecondary: "#6C24FA",
    description: founderProfile.bio,
    skills: [
      "Web Development",
      "Next.js",
      "React.js",
      "WordPress",
      "Shopify",
      "SEO",
      "SaaS Development",
      "App Development",
    ],
    isFounder: true,
    experienceLabel: "6+ Years Experience",
    profileHref: "/founder",
    focusLine: "Custom Web Developer · Product Leader · Growth Architect",
  },
  {
    id: "umair-aliraza",
    index: "02",
    name: "Umair AliRaza",
    role: "SEO Specialist",
    shortRole: "SEO Specialist",
    image: "/umair-aliraza.png",
    imageAlt: "Umair AliRaza — SEO Specialist at WTechVerce",
    width: 1254,
    height: 1254,
    backdrop:
      "radial-gradient(ellipse 90% 55% at 50% 0%, #817E80 0%, #797676 58%, #706D6D 100%)",
    accent: "#6C24FA",
    accentSecondary: "#FD4F00",
    description:
      "Data-driven SEO Specialist focused on boosting organic visibility and qualified search traffic. Experienced in keyword research, on-page and technical SEO, competitor analysis, link building, and Google Search Console optimization for sustainable rankings.",
    skills: [
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO",
      "Off-Page SEO & Link Building",
      "Competitor Analysis",
      "Google Search Console (GSC)",
    ],
    focusLine: "Organic Rankings · Search Strategy · GSC Analytics",
  },
  {
    id: "naveed-ahmed",
    index: "03",
    name: "Naveed Ahmed",
    role: "Digital Marketing Specialist",
    shortRole: "Digital Marketing",
    image: "/Naveed - Ahmed.png",
    imageAlt: "Naveed Ahmed — Digital Marketing Specialist at WTechVerce",
    width: 1086,
    height: 1448,
    backdrop:
      "radial-gradient(ellipse 90% 50% at 50% 0%, #666564 0%, #646363 58%, #606161 100%)",
    accent: "#FD4F00",
    accentSecondary: "#6C24FA",
    description:
      "Results-oriented Digital Marketing Specialist who turns audience insights into measurable business growth. Skilled in digital marketing strategy, social media and content marketing, campaign management, audience targeting, and high-intent lead generation.",
    skills: [
      "Digital Marketing Strategy",
      "Social Media Marketing",
      "Content Marketing",
      "Lead Generation",
      "Marketing Campaign Management",
      "Audience Research & Targeting",
    ],
    focusLine: "Growth Campaigns · Social Strategy · Lead Generation",
  },
  {
    id: "irfan-irshad",
    index: "04",
    name: "Irfan Irshad",
    role: "WordPress & Local SEO",
    shortRole: "WordPress & Local SEO",
    image: "/irfan-irshad.png",
    imageAlt: "Irfan Irshad — WordPress & Local SEO Specialist at WTechVerce",
    width: 1116,
    height: 1410,
    backdrop:
      "radial-gradient(ellipse 90% 50% at 50% 0%, #686467 0%, #666466 58%, #615F62 100%)",
    accent: "#6C24FA",
    accentSecondary: "#FD4F00",
    description:
      "WordPress & Local SEO Specialist building fast, scalable, and search-ready websites. Proficient in Elementor, WooCommerce, speed optimization, keyword research, and technical on-page SEO to help businesses stand out and convert local traffic.",
    skills: [
      "WordPress Development",
      "Elementor & WooCommerce",
      "On-Page SEO",
      "Technical SEO",
      "Website Speed Optimization",
      "Keyword Research & Optimization",
    ],
    focusLine: "Elementor & WooCommerce · Speed · Local Rankings",
  },
  {
    id: "m-mursleen",
    index: "05",
    name: "M. Mursleen",
    role: "Custom Web Developer",
    shortRole: "Custom Web Developer",
    image: "/m-mursleen.png",
    imageAlt: "M. Mursleen — Custom Web Developer at WTechVerce",
    width: 1166,
    height: 1349,
    backdrop:
      "radial-gradient(ellipse 90% 50% at 50% 0%, #636267 0%, #605F64 58%, #59595E 100%)",
    accent: "#FD4F00",
    accentSecondary: "#6C24FA",
    description:
      "Custom Web Developer crafting clean, responsive, and high-performing websites from the ground up. Skilled in HTML5, CSS3, JavaScript, PHP, seamless API integrations, and tailored WordPress development built around unique business requirements.",
    skills: [
      "HTML5 & CSS3",
      "JavaScript",
      "PHP Development",
      "Custom Website Development",
      "API Integration",
      "WordPress Development",
    ],
    focusLine: "HTML5/JS/PHP · API Integrations · Tailored Builds",
  },
];

export const specialistMembers = teamMembers.filter((m) => !m.isFounder);
