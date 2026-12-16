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
      detail:
        "Studying Computer Science and Information Technology: the base for programming, databases and how software systems fit together.",
    },
    {
      stage: "Frontend",
      title: "Interfaces with React and Next.js",
      detail:
        "Turning Figma designs into responsive, accessible pages with React, Next.js and TypeScript, with motion where it helps.",
    },
    {
      stage: "Backend",
      title: "APIs and data",
      detail:
        "Building Express APIs with authentication, validation and background jobs, backed by MongoDB and PostgreSQL, and testing them in Postman.",
    },
    {
      stage: "Full stack",
      title: "Whole products, end to end",
      detail:
        "Owning a feature from the screen to the database, and shipping software that people can rely on.",
    },
  ],
} as const satisfies { eyebrow: string; title: string; description: string; steps: readonly JourneyStep[] };
