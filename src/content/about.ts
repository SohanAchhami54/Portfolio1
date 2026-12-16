import { SITE } from "@/content/site";

export const ABOUT = {
  eyebrow: "About me",
  title: "Building the whole thing, screen to database",
  paragraphs: [
    `I'm ${SITE.name}, a BSc CSIT student who likes seeing an idea work from the first click to the last query. I started on the frontend with React and Next.js, and I'm growing into the backend with Express, MongoDB and PostgreSQL.`,
    "I care about interfaces that feel clear and quick, APIs that are easy to reason about, and code that the next person can read. Git keeps my work tidy, Figma is where layouts start, and Postman is where every endpoint gets tested.",
  ],
  facts: [
    { label: "Studying", value: "BSc CSIT" },
    { label: "Focus", value: "Frontend to backend" },
    { label: "Works with", value: "React, Next.js, TypeScript" },
    { label: "Data", value: "MongoDB, PostgreSQL" },
  ],
} as const;
