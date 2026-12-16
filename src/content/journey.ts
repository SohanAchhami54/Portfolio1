import type { JourneyStep } from "@/types/content";

export const JOURNEY = {
  eyebrow: "The path",
  title: "Where I'm headed",
  description:
    "Each step builds on the one before it, from classroom fundamentals to shipping whole products.",
  steps: [
    {
      stage: "Foundation",
      title: "BSc CSIT",
      detail: "Computer Science and Information Technology: the base for programming, databases and systems.",
    },
    {
      stage: "Frontend",
      title: "React and Next.js",
      detail: "Figma designs turned into responsive, accessible pages with TypeScript.",
    },
    {
      stage: "Backend",
      title: "APIs and data",
      detail: "Express APIs with auth, validation and background jobs, on MongoDB and PostgreSQL.",
    },
    {
      stage: "Full stack",
      title: "End to end",
      detail: "Owning a feature from the screen to the database, and shipping it.",
    },
  ],
} as const satisfies { eyebrow: string; title: string; description: string; steps: readonly JourneyStep[] };
