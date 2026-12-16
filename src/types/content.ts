import type { IconType } from "react-icons";

// Shapes of the content in src/content. Cross-cutting types only: a type used by a single component
// lives next to that component.

export type SiteConfig = {
  name: string;
  /** The two parts of `name`, styled separately in the logo. */
  givenName: string;
  familyName: string;
  /** Short mark shown in the logo badge and the favicon. */
  initials: string;
  /** Canonical origin, no trailing slash. */
  url: string;
  title: string;
  description: string;
  jobTitle: string;
  /** Open Graph locale, for example "en_US". */
  locale: string;
  /** Topics for the Person structured data. */
  knowsAbout: readonly string[];
};

export type SocialKey = "github" | "instagram" | "facebook";

export type SocialLink = { key: SocialKey; label: string; href: string; icon: IconType };

/** Text drawn on the generated Open Graph image (the link preview card). */
export type OgImageCopy = {
  alt: string;
  eyebrow: string;
  tagline: string;
  chips: readonly string[];
};

export type SectionLink = { id: string; label: string };

export type TechItem = { name: string; icon: IconType };

export type TechGroupKey = "stack" | "tools";

export type TechGroup = { key: TechGroupKey; label: string; items: readonly TechItem[] };

export type ProjectVisualKey = "rental" | "auth" | "college";

export type Project = {
  slug: string;
  title: string;
  /** One line that says what the project is. */
  summary: string;
  description: string;
  /** What it does, as short bullet points. */
  highlights: readonly string[];
  stack: readonly string[];
  tools: readonly string[];
  link: string;
  visual: ProjectVisualKey;
  /** Accessible description of the animated visual. */
  visualLabel: string;
};

export type JourneyStep = { stage: string; title: string; detail: string };

export type ContactFieldName = "name" | "email" | "subject" | "message";

export type ContactFieldCopy = { label: string; placeholder: string };
