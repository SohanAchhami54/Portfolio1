import type { ContactFieldCopy, ContactFieldName } from "@/types/content";

export const CONTACT = {
  eyebrow: "Say hello",
  title: "Have something in mind?",
  intro:
    "Whether it is a project that needs a developer, an internship, or a question about something I built, I would like to hear it.",
  topicsLabel: "Good reasons to write",
  topics: [
    "Work and internship opportunities",
    "Questions about my projects",
    "Ideas worth building together",
  ],
  profilesLabel: "Find me online",
  formTitle: "Drop me a message",
  fields: {
    name: { label: "What should I call you?", placeholder: "Your name" },
    email: { label: "Where can I reply?", placeholder: "you@example.com" },
    subject: { label: "Topic", placeholder: "A few words on what this is about" },
    message: { label: "Your message", placeholder: "Share the details, the goal and any deadline" },
  } satisfies Record<ContactFieldName, ContactFieldCopy>,
  submitLabel: "Send it over",
  sendingLabel: "Sending...",
  // The form has no backend yet, so no message is ever sent. Be upfront about it.
  unavailableMessage:
    "Messages can't be delivered from this form yet, so nothing was sent. Please use one of the profiles on this page to reach me.",
} as const;
