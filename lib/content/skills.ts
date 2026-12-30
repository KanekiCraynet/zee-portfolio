import type { SkillCategory } from "./types";

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    "category": "Core Development",
    "iconKey": "SiLaravel",
    "skills": [
      {
        "name": "TypeScript",
        "iconKey": null
      },
      {
        "name": "Kotlin",
        "iconKey": null
      },
      {
        "name": "Laravel",
        "iconKey": "SiLaravel"
      },
      {
        "name": "PHP",
        "iconKey": "SiPhp"
      },
      {
        "name": "JavaScript",
        "iconKey": "SiJavascript"
      },
      {
        "name": "Next.js",
        "iconKey": null
      },
      {
        "name": "React",
        "iconKey": null
      },
      {
        "name": "Jetpack Compose",
        "iconKey": null
      }
    ]
  },
  {
    "category": "Backend & Data",
    "iconKey": "SiMysql",
    "skills": [
      {
        "name": "MySQL",
        "iconKey": "SiMysql"
      },
      {
        "name": "PostgreSQL",
        "iconKey": null
      },
      {
        "name": "SQLite",
        "iconKey": null
      },
      {
        "name": "Redis",
        "iconKey": null
      },
      {
        "name": "Supabase",
        "iconKey": null
      },
      {
        "name": "REST API",
        "iconKey": null
      },
      {
        "name": "Laravel Sanctum",
        "iconKey": null
      },
      {
        "name": "CodeIgniter 4",
        "iconKey": "SiCodeigniter"
      }
    ]
  },
  {
    "category": "Delivery & Quality",
    "iconKey": "SiGithub",
    "skills": [
      {
        "name": "Git / GitHub",
        "iconKey": "SiGithub"
      },
      {
        "name": "CI/CD",
        "iconKey": null
      },
      {
        "name": "Agentic QA",
        "iconKey": null
      },
      {
        "name": "Automated Testing",
        "iconKey": null
      },
      {
        "name": "Code Review",
        "iconKey": null
      },
      {
        "name": "Cloudflare",
        "iconKey": null
      },
      {
        "name": "Linux",
        "iconKey": "SiLinux"
      },
      {
        "name": "Tailwind CSS",
        "iconKey": null
      },
      {
        "name": "Alpine.js",
        "iconKey": null
      }
    ]
  },
  {
    "category": "Operations",
    "iconKey": "SiLinux",
    "skills": [
      {
        "name": "IT Support",
        "iconKey": null
      },
      {
        "name": "Network Troubleshooting",
        "iconKey": null
      },
      {
        "name": "System Monitoring",
        "iconKey": null
      },
      {
        "name": "Documentation",
        "iconKey": null
      },
      {
        "name": "Remote Collaboration",
        "iconKey": null
      }
    ]
  }
];

export async function getSkillCategories(): Promise<SkillCategory[]> {
  return SKILL_CATEGORIES;
}
