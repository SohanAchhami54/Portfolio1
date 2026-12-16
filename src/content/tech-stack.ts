import {
  SiFigma,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTypescript,
} from "react-icons/si";

import type { TechGroup } from "@/types/content";

export const TECH_STACK = {
  eyebrow: "The toolbox",
  title: "Tech stack",
  description: "What I build with every day, and the tools that keep the work organized.",
  groups: [
    {
      key: "stack",
      label: "Stack",
      items: [
        { name: "React", icon: SiReact },
        { name: "Next.js", icon: SiNextdotjs },
        { name: "JavaScript", icon: SiJavascript },
        { name: "TypeScript", icon: SiTypescript },
        { name: "MongoDB", icon: SiMongodb },
        { name: "PostgreSQL", icon: SiPostgresql },
      ],
    },
    {
      key: "tools",
      label: "Tools",
      items: [
        { name: "Git", icon: SiGit },
        { name: "Figma", icon: SiFigma },
        { name: "Postman", icon: SiPostman },
      ],
    },
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  groups: readonly TechGroup[];
};

/** Items by group, so other content (the hero counts) derives its numbers from the same list. */
export const STACK_ITEMS = TECH_STACK.groups[0].items;
export const TOOL_ITEMS = TECH_STACK.groups[1].items;
