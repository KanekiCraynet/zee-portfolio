import type { SiteConfig } from "./types";

const SITE_CONFIG: SiteConfig = {
  "name": "Dzakri Phalosa Nugroho",
  "role": "Full-Stack Developer | Android & Open Source | Agentic QA",
  "bio": "I build production web and Android products with TypeScript, Kotlin, and Laravel, contribute merged fixes upstream, and work on agentic QA tooling. Available for remote clients and roles worldwide.",
  "longBio": "I am an Informatics graduate of Universitas Muhammadiyah Kendal Batang, graduating on 10 September 2026. I build web and Android products end to end, from database and API design to deployment, automated testing, and release verification. My current work includes Literate, an Android reading app with on-device translation, Muse Agentic Orchestra, an open-source framework for coordinating AI agents, and five merged upstream pull requests to zhinea/tinydroid, plus merged work in PapaParse and honox.",
  "email": "osanugroho03@gmail.com",
  "location": "Pekalongan, Central Java, Indonesia · Remote worldwide",
  "availability": "Open to remote work worldwide",
  "languages": "Indonesian (Native), English (Professional working)",
  "avatarUrl": "/avatar.png",
  "resumeUrl": null,
  "githubUrl": "https://github.com/KanekiCraynet",
  "linkedinUrl": "https://www.linkedin.com/in/phalosa-nugroho/",
  "instagramUrl": "https://www.instagram.com/its.zeein/",
  "statsProjects": "5+",
  "statsYears": "2",
  "statsSkills": "3",
  "tagline": "TypeScript, Kotlin Android, and Laravel products built for production, with agentic QA.",
  "profileLabel": "Open to remote work worldwide"
};

export async function getSiteConfig(): Promise<SiteConfig> {
  return SITE_CONFIG;
}
