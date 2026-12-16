import type { ContactFieldName } from "@/types/content";

export type ContactMessage = Record<ContactFieldName, string>;

export type SendMessageResult = { status: "unavailable" };

/**
 * Sends the contact form. There is no backend yet, so nothing is sent and the form says so.
 * When the backend exists, replace the body with the request and widen `SendMessageResult`
 * (for example with `success` and `error`); the form already handles whatever the result is.
 */
export async function sendMessage(message: ContactMessage): Promise<SendMessageResult> {
  void message;
  return { status: "unavailable" };
}
