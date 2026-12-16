import type { ContactFieldCopy, ContactFieldName } from "@/types/content";

export const CONTACT = {
  eyebrow: "Contact me",
  title: "Let's build something together",
  intro: "Have a project, an internship or just a question? Send a message and I'll get back to you.",
  fields: {
    name: { label: "Your name", placeholder: "Jane Doe" },
    email: { label: "Your email", placeholder: "you@example.com" },
    subject: { label: "Subject", placeholder: "What is this about?" },
    message: { label: "Message", placeholder: "Tell me a little about your idea" },
  } satisfies Record<ContactFieldName, ContactFieldCopy>,
  submitLabel: "Send message",
  sendingLabel: "Sending...",
  // The form has no backend yet, so no message is ever sent. Be upfront about it.
  unavailableMessage:
    "This form isn't connected yet, so your message was not sent. Please reach out through one of the profiles below.",
  socialsLabel: "Or find me here",
} as const;
