import type { Project } from "./types";

const PROJECTS: Project[] = [
  {
    "slug": "tinydroid",
    "title": "Tinydroid — Upstream Contributions",
    "description": "Android compatibility layer (zhinea/tinydroid): 5 merged upstream PRs — lent-app lookup (#63), serve layout (#65), media-effects race (#127), archive extraction cap (#128), and activity result cancellation (#140).",
    "tags": [
      "Android",
      "Java",
      "Rust",
      "Open Source",
      "Agentic QA"
    ],
    "liveUrl": null,
    "githubUrl": "https://github.com/zhinea/tinydroid/pulls?q=is%3Apr+author%3AKanekiCraynet+is%3Amerged",
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "indigo",
    "sortOrder": 1,
    "status": "published"
  },
  {
    "slug": "literate",
    "title": "Literate — Android Reading App",
    "description": "A Kotlin and Jetpack Compose reading app for novels and comics, with multi-provider catalogs, synchronized collections and progress, downloads, Supabase Row Level Security, and VoxNexus on-device translation.",
    "tags": [
      "Kotlin",
      "Jetpack Compose",
      "Supabase",
      "Android"
    ],
    "liveUrl": "https://kuromanga.id/",
    "githubUrl": "https://github.com/KanekiCraynet/literate",
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "emerald",
    "sortOrder": 2,
    "status": "published"
  },
  {
    "slug": "muse-agentic-orchestra",
    "title": "Muse Agentic Orchestra",
    "description": "An open-source framework for coordinating AI agents with task routing, structured contracts and handoffs, quality gates, registries, and evidence-based delivery checks.",
    "tags": [
      "TypeScript",
      "AI Agents",
      "Open Source",
      "Automation"
    ],
    "liveUrl": null,
    "githubUrl": "https://github.com/KanekiCraynet/muse-agentic-orchestra",
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "violet",
    "sortOrder": 3,
    "status": "published"
  },
  {
    "slug": "komikstream",
    "title": "KomikStream — Reading Platform (Paused)",
    "description": "Manga, manhwa, and manhua reading platform with catalog, multi-mode reader, bookmarks, and reading history. React Router 7, TypeScript, Prisma. Currently paused.",
    "tags": [
      "React Router 7",
      "TypeScript",
      "Prisma",
      "Tailwind CSS"
    ],
    "liveUrl": null,
    "githubUrl": "https://github.com/KanekiCraynet/komikstream",
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "violet",
    "sortOrder": 4,
    "status": "published"
  },
  {
    "slug": "open-source-contributions",
    "title": "Open Source Contributions",
    "description": "Merged upstream pull requests to zhinea/tinydroid (5), PapaParse, and honox, with additional public work across Android, web frameworks, CSV tooling, and developer infrastructure.",
    "tags": [
      "tinydroid",
      "PapaParse",
      "honox",
      "TypeScript"
    ],
    "liveUrl": null,
    "githubUrl": "https://github.com/KanekiCraynet",
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "indigo",
    "sortOrder": 5,
    "status": "published"
  },
  {
    "slug": "company-profile-lestari-jaya-bangsa",
    "title": "Company Profile — PT Lestari Jaya Bangsa",
    "description": "A full-stack company profile built independently during an internship, with Laravel backend, role-based access control, media management, caching, queues, and a modern frontend.",
    "tags": [
      "Laravel",
      "Tailwind CSS",
      "Redis",
      "SQLite",
      "Alpine.js"
    ],
    "liveUrl": null,
    "githubUrl": "https://github.com/KanekiCraynet/profile-company",
    "featured": false,
    "coverImageUrl": null,
    "coverColor": "emerald",
    "sortOrder": 9,
    "status": "published"
  },
  {
    "slug": "ppob-platform",
    "title": "Top-up and Bill Payment Platform",
    "description": "A multi-service platform for game top-ups, e-wallet top-ups, and bill payments with payment-gateway API integration and transaction validation.",
    "tags": [
      "CodeIgniter 4",
      "MySQL",
      "Payment API"
    ],
    "liveUrl": null,
    "githubUrl": null,
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "violet",
    "sortOrder": 10,
    "status": "published"
  }
];

export async function getProjects(): Promise<Project[]> {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find(p => p.slug === slug);
}

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  if (!project.tags.length) return [];
  const scored = PROJECTS
    .filter(p => p.slug !== project.slug)
    .map(p => ({
      project: p,
      matches: p.tags.filter(tag => project.tags.includes(tag)).length,
    }))
    .filter(({ matches }) => matches > 0)
    .sort((a, b) => b.matches - a.matches)
    .slice(0, limit)
    .map(({ project }) => project);
  return scored;
}
