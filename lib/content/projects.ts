import type { Project } from "./types";

const PROJECTS: Project[] = [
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
    "sortOrder": 1,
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
    "sortOrder": 2,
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
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "emerald",
    "sortOrder": 3,
    "status": "published"
  },
  {
    "slug": "open-source-contributions",
    "title": "Open Source Contributions",
    "description": "Merged upstream pull requests to honox and PapaParse, with additional public work across Android, web frameworks, CSV tooling, and developer infrastructure.",
    "tags": [
      "honox",
      "PapaParse",
      "TypeScript",
      "JavaScript"
    ],
    "liveUrl": null,
    "githubUrl": "https://github.com/KanekiCraynet",
    "featured": true,
    "coverImageUrl": null,
    "coverColor": "indigo",
    "sortOrder": 4,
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
    "sortOrder": 5,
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
