import { PROJECTS } from "@/content/projects";
import { SITE } from "@/content/site";
import { STACK_ITEMS, TOOL_ITEMS } from "@/content/tech-stack";

export const HERO = {
  greeting: "Hi I am",
  name: SITE.name,
  role: SITE.jobTitle,
  primaryCta: "Hire Me",
  secondaryCta: "View Projects",
  portraitLabel: `${SITE.name}, shown as initials inside orbiting technology icons`,
  stats: [
    { value: PROJECTS.length, suffix: "+", label: "Projects" },
    { value: STACK_ITEMS.length, suffix: "", label: "Technologies" },
    { value: TOOL_ITEMS.length, suffix: "", label: "Tools" },
  ],
} as const;
