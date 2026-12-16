import { FaFacebookF, FaGithub, FaInstagram } from "react-icons/fa";

import type { OgImageCopy, SiteConfig, SocialLink } from "@/types/content";

// Site-wide config. Page metadata, structured data, the sitemap, robots.txt and every social link
// read from here, so each value is defined once.
const GIVEN_NAME = "Sohan";
const FAMILY_NAME = "Mijar";

export const SITE = {
  name: `${GIVEN_NAME} ${FAMILY_NAME}`,
  givenName: GIVEN_NAME,
  familyName: FAMILY_NAME,
  initials: "SM",
  // Set NEXT_PUBLIC_SITE_URL to the production origin (no trailing slash) in Vercel.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Sohan Mijar | Full-Stack Developer",
  description:
    "Portfolio of Sohan Mijar, a BSc CSIT student building web apps from the interface to the API with React, Next.js, TypeScript, MongoDB and PostgreSQL.",
  jobTitle: "Full-Stack Developer",
  locale: "en_US",
  knowsAbout: ["React", "Next.js", "JavaScript", "TypeScript", "MongoDB", "PostgreSQL", "Web development"],
} as const satisfies SiteConfig;

export const SOCIAL_LINKS = [
  { key: "github", label: "GitHub", href: "https://github.com/SohanAchhami54", icon: FaGithub },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/achhami_2002/",
    icon: FaInstagram,
  },
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/sohan.ac.2025",
    icon: FaFacebookF,
  },
] as const satisfies readonly SocialLink[];

export const OG_IMAGE = {
  alt: "Sohan Mijar, full-stack developer",
  eyebrow: "Full-Stack Developer",
  tagline: "From the interface to the API.",
  chips: ["React", "Next.js", "TypeScript", "MongoDB", "PostgreSQL"],
} as const satisfies OgImageCopy;
