import { FadeIn } from "@/components/animations/fade-in";
import { SectionHeader } from "@/components/ui/section-header";

const strengths = [
  {
    title: "End-to-end product delivery",
    description:
      "I work across database design, APIs, frontend, Android, deployment, and release verification, so features arrive as usable products rather than isolated screens.",
  },
  {
    title: "Evidence before claims",
    description:
      "Automated tests, CI, external code review, and live checks are part of my workflow. Public repositories and merged upstream pull requests back up the work shown here.",
  },
  {
    title: "Web and Android in one stack",
    description:
      "Laravel and TypeScript cover web products, while Kotlin and Jetpack Compose cover Android. That makes cross-platform product work easier to coordinate and maintain.",
  },
  {
    title: "Ready for remote collaboration",
    description:
      "I am targeting international clients and remote roles, with clear written updates, documented decisions, and English professional working proficiency.",
  },
];

const portfolioNotes = [
  {
    question: "What can clients evaluate here?",
    answer:
      "Public products, merged open-source contributions, the technologies used in each project, and the delivery discipline behind releases.",
  },
  {
    question: "Which roles fit best?",
    answer:
      "Full-stack, Laravel, TypeScript, and Kotlin Android roles, plus freelance product builds that need backend, frontend, and deployment handled together.",
  },
  {
    question: "Where is Dzakri based?",
    answer:
      "Pekalongan, Central Java, Indonesia, working remotely with clients and teams worldwide.",
  },
];

export function SeoContentSection() {
  return (
    <section id="services" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <SectionHeader
            label="Why Work With Me"
            title="Proof of work, not just a list of technologies."
            description="For international clients and remote teams evaluating a Laravel, TypeScript, and Kotlin Android developer."
          />
        </FadeIn>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {strengths.map((strength, index) => (
            <FadeIn key={strength.title} delay={index * 0.08}>
              <article className="surface-card h-full rounded-[2rem] p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                  {strength.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {strength.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.16}>
          <div className="mt-8 rounded-[2rem] border border-border bg-card/70 p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              How to read this portfolio
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {portfolioNotes.map((note) => (
                <div key={note.question}>
                  <h3 className="text-base font-semibold text-foreground">{note.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{note.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
