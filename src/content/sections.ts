import type { SectionLink } from "@/types/content";

// Page sections in page order. The navbar, footer and active-section tracking read this list. Each
// `id` matches the `id` on that section's element, so anchor links (/#projects) keep working.
export const SECTIONS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const satisfies readonly SectionLink[];

export type SectionId = (typeof SECTIONS)[number]["id"];
