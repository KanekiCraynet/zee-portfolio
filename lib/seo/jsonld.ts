import type { SiteConfig, Project } from "@/lib/content";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./constants";

export function buildWebsiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
  };
}

export function buildWebPageJsonLd() {
  return {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "Dzakri Phalosa Nugroho | Full-Stack Developer",
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    mainEntity: { "@id": `${SITE_URL}/#person` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
      ],
    },
  };
}

export function buildPersonJsonLd(config: SiteConfig) {
  const sameAs = [
    config.githubUrl,
    config.linkedinUrl,
    config.instagramUrl,
  ].filter(Boolean) as string[];

  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: config.name,
    alternateName: ["Zee", "Dzakri", "Phalosa Nugroho"],
    url: SITE_URL,
    image: {
      "@type": "ImageObject",
      url: config.avatarUrl ?? `${SITE_URL}/avatar.png`,
      width: 400,
      height: 400,
    },
    email: config.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pekalongan",
      addressRegion: "Jawa Tengah",
      addressCountry: "ID",
    },
    sameAs,
    jobTitle: config.role,
    description: config.bio,
    nationality: {
      "@type": "Country",
      name: "Indonesia",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Muhammadiyah Kendal Batang",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Batang",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
    },
    knowsAbout: [
      "Web Development",
      "Full Stack Development",
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Alpine.js",
      "Tailwind CSS",
      "MySQL",
      "SQLite",
      "Redis",
      "REST API",
      "IT Support",
      "Android Development",
      "Jetpack Compose",
      "Linux",
      "Cloudflare Workers",
      "Git",
      "AI Agent Orchestration",
      "Company Profile Website",
      "Dashboard Admin",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: {
        "@type": "City",
        name: "Pekalongan",
      },
      description: "Building production web and Android products for remote clients and teams worldwide",
      skills: "Laravel, TypeScript, Kotlin, Android, PHP, JavaScript, PostgreSQL, MySQL",
    },
  };
}

export function buildProjectItemListJsonLd(projects: Project[]) {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#featured-projects`,
    name: "Selected projects by Dzakri Phalosa Nugroho",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url: project.liveUrl ?? project.githubUrl ?? `${SITE_URL}/#projects`,
        about: project.tags,
      },
    })),
  };
}

export function buildServiceJsonLd() {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/#web-development-service`,
    name: "Remote Full-Stack Development Services",
    serviceType: "Full-Stack Web and Android Development",
    provider: { "@id": `${SITE_URL}/#person` },
    areaServed: [{ "@type": "Place", name: "Worldwide (remote)" }],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: SITE_URL,
    },
    description:
      "Laravel and TypeScript web products, Kotlin Android apps, APIs, dashboards, deployment, testing, and maintenance for remote clients worldwide.",
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/#contact`,
      priceCurrency: "USD",
    },
  };
}

const FAQ_QUESTIONS = [
  {
    question: "Who is Dzakri Phalosa Nugroho?",
    answer:
      "An Informatics graduate of Universitas Muhammadiyah Kendal Batang and a full-stack developer based in Pekalongan, Indonesia, available for remote clients and roles worldwide.",
  },
  {
    question: "What is Dzakri's core tech stack?",
    answer:
      "Laravel, TypeScript, and Kotlin Android, supported by PHP, JavaScript, Next.js, React, Jetpack Compose, PostgreSQL, MySQL, Redis, Supabase, and Cloudflare.",
  },
  {
    question: "Is Dzakri available for remote work?",
    answer:
      "Yes. Dzakri is open to remote freelance, contract, and full-time opportunities with international clients and teams.",
  },
  {
    question: "What public work proves his experience?",
    answer:
      "Five merged upstream pull requests to zhinea/tinydroid, Literate, Muse Agentic Orchestra, KomikStream, and merged work in PapaParse and honox.",
  },
];

export function buildFaqJsonLd() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ_QUESTIONS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleJsonLd({
  title,
  description,
  slug,
  publishedTime,
  modifiedTime,
  image,
}: {
  title: string;
  description: string;
  slug: string;
  publishedTime: string;
  modifiedTime?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}/blog/${slug}`,
    datePublished: publishedTime,
    dateModified: modifiedTime || publishedTime,
    author: {
      "@type": "Person",
      name: "Dzakri Phalosa Nugroho",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Dzakri Phalosa Nugroho",
      url: SITE_URL,
    },
    ...(image && {
      image: {
        "@type": "ImageObject",
        url: image,
      },
    }),
  };
}
