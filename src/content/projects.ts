import type { Project } from "@/types/content";

// Project links point at the GitHub profile's repositories. Update a link here if a repository is
// named differently.
const GITHUB = "https://github.com/SohanAchhami54";

export const PROJECTS_SECTION = {
  eyebrow: "Selected work",
  title: "Projects",
  description:
    "Three full-stack builds, each shipped end to end: the interface, the API and the database behind it.",
  stackLabel: "Tech used",
  toolsLabel: "Tools used",
  viewLabel: "View on GitHub",
} as const;

export const PROJECTS = [
  {
    slug: "rental-app",
    title: "Bike Rental App",
    summary: "A bike rental marketplace with owner and admin dashboards.",
    description:
      "Riders browse bikes, book a date range and pay through eSewa. Owners list and manage their bikes, and a separate admin panel oversees users, bookings and purchases. A scheduled job expires bookings that were never paid.",
    highlights: [
      "Three React apps: rider client, owner dashboard and admin panel",
      "Booking flow with eSewa payment and automatic expiry",
      "Image uploads to ImageKit, JWT auth in cookies",
    ],
    stack: ["React", "Express", "MongoDB", "Tailwind CSS", "Node.js"],
    tools: ["Git", "Postman", "ImageKit", "eSewa"],
    link: `${GITHUB}/Rental_app`,
    visual: "rental",
    visualLabel:
      "Animated diagram: a rider books a bike, the API stores it in MongoDB and payment completes.",
  },
  {
    slug: "authentication-and-authorization",
    title: "Authentication and Authorization",
    summary: "A complete sign-up and sign-in system with OTP verification.",
    description:
      "Users register, verify a one-time code, sign in and stay signed in with a secure cookie. Protected routes check the token, and a password reset link covers forgotten passwords. Accounts that never verify are cleaned up automatically.",
    highlights: [
      "OTP verification by email or phone",
      "JWT sessions with protected routes",
      "Forgot and reset password flow, plus a cleanup job for unverified users",
    ],
    stack: ["React", "Express", "MongoDB", "JWT", "Node.js"],
    tools: ["Git", "Postman", "Nodemailer", "Twilio"],
    link: `${GITHUB}/Authentication_and_Authorization`,
    visual: "auth",
    visualLabel: "Animated diagram: a sign-up form, a one-time code check and a token granting access.",
  },
  {
    slug: "college-niet",
    title: "College NIET Website",
    summary: "A college website with academics, faculty, notices and a library system.",
    description:
      "A Next.js site that presents programs, faculty and notices to students, with a login-protected admin area. The library module handles book issue, return and borrower records.",
    highlights: [
      "Program and faculty pages generated from structured data",
      "Admin area with login and token handling",
      "Library module for issuing and returning books",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "TanStack Query", "Material UI"],
    tools: ["Git", "Postman", "Axios", "Motion"],
    link: `${GITHUB}/CollegeNIET`,
    visual: "college",
    visualLabel:
      "Animated diagram: a college page layout with a notice board and a library book moving in and out.",
  },
] as const satisfies readonly Project[];
