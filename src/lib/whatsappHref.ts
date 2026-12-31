import { CONTACT } from "@/lib/academyFacts";

/** WhatsApp link with the message already typed. Safe to call in server and client components. */
export const whatsappHref = (message: string) => `${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
