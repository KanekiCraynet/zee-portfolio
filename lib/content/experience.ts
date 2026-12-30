import type { Experience } from "./types";

const EXPERIENCES: Experience[] = [
  {
    "slug": "independent-software-developer",
    "company": "Independent / Freelance",
    "role": "Software Developer",
    "period": "2025 — Present",
    "description": "Building Literate for Android and Muse Agentic Orchestra, shipping public releases with automated tests, CI, external code review, and live verification. Also contributing five merged pull requests to zhinea/tinydroid, plus merged work in PapaParse and honox.",
    "technologies": [
      "Kotlin",
      "TypeScript",
      "Laravel",
      "Supabase",
      "GitHub Actions"
    ],
    "sortOrder": 0
  },
  {
    "slug": "lestari-jaya-bangsa",
    "company": "PT Lestari Jaya Bangsa",
    "role": "Web Developer Intern",
    "period": "Feb 2025 — Jul 2025",
    "description": "Built a company profile website independently from scratch as the sole developer. Backend: Laravel 12, SQLite, Redis queue/cache, Laravel Sanctum, Spatie Permissions for three-level RBAC, and Spatie Media Library. Frontend: Tailwind CSS v4, Alpine.js, Chart.js, Vite, and Axios.",
    "technologies": [
      "Laravel 12",
      "SQLite",
      "Redis",
      "Sanctum",
      "Spatie Permissions",
      "Tailwind CSS",
      "Alpine.js",
      "Chart.js"
    ],
    "sortOrder": 1
  },
  {
    "slug": "warnet",
    "company": "Internet Café",
    "role": "Part-time Staff, Customer Service & IT Operations",
    "period": "Jan 2025 — Aug 2025",
    "description": "Handled front-desk billing and customer requests, monitored the network, diagnosed common connection issues, and performed routine workstation and device checks.",
    "technologies": [
      "Networking",
      "Billing System",
      "Hardware",
      "Troubleshooting"
    ],
    "sortOrder": 2
  },
  {
    "slug": "komdigi",
    "company": "Ministry of Communication and Digital Affairs",
    "role": "Administration & IT Support Intern",
    "period": "Jun 2023 — Dec 2023",
    "description": "Managed daily administration, official document filing, and incoming/outgoing mail, while assisting staff with network and IT device issues.",
    "technologies": [
      "Administration",
      "IT Support",
      "Troubleshooting",
      "Networking"
    ],
    "sortOrder": 3
  }
];

export async function getExperiences(): Promise<Experience[]> {
  return EXPERIENCES;
}
