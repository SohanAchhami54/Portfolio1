"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { FiArrowRight } from "react-icons/fi";

import ContactField from "@/components/modules/contact/contact-field";
import { sendMessage } from "@/components/modules/contact/send-message";
import type { SendMessageResult } from "@/components/modules/contact/send-message";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/content/contact";
import { cn } from "@/lib/utils/classnames";

type FormStatus = "idle" | "sending" | SendMessageResult["status"];

const STATUS_MESSAGE: Record<FormStatus, string> = {
  idle: "",
  sending: "",
  unavailable: CONTACT.unavailableMessage,
};

/** The contact form. Browser validation runs first, then `sendMessage` gets the values. */
export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const { fields } = CONTACT;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = data.get(key);
      return typeof value === "string" ? value : "";
    };

    setStatus("sending");
    const result = await sendMessage({
      name: read("name"),
      email: read("email"),
      subject: read("subject"),
      message: read("message"),
    });
    setStatus(result.status);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <ContactField name="name" copy={fields.name} isRequired />
      <ContactField name="email" type="email" copy={fields.email} isRequired />
      <ContactField name="subject" copy={fields.subject} className="md:col-span-2" />
      <ContactField name="message" copy={fields.message} className="md:col-span-2" isRequired isMultiline />

      <div className="md:col-span-2">
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? CONTACT.sendingLabel : CONTACT.submitLabel}
          <FiArrowRight aria-hidden="true" className="h-4 w-4" />
        </Button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn("text-sm text-fg-muted md:col-span-2", !STATUS_MESSAGE[status] && "sr-only")}
      >
        {STATUS_MESSAGE[status]}
      </p>
    </form>
  );
}
