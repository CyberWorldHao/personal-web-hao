import type { BaseSection } from "./profile";

type Link = { label: string; url: string };

export const contactLabels = {
  email: "Email",
  phone: "Phone",
  locations: "Location",
  socials: "Elsewhere",
};

export const formLabels = {
  name: "Your name",
  email: "Email address",
  session: "Gathering",
  general: "General enquiry",
  message: "Message",
  notes: "Anything we should know? (optional)",
  website: "Leave this field empty",
  nameError: "Enter your name.",
  emailError: "Enter a valid email address.",
  messageError: "Add a short message.",
  draft: "Open email draft",
  draftHint: "Review and send your message in your email app.",
  draftReady: "Send the draft in your email app to finish. If it didn’t open, use the email link.",
  submit: "Send message",
  sending: "Sending…",
  sent: "Thanks, your message was sent.",
  error: "We couldn’t send your message. Try again or email us directly.",
};

export const shareLabels = {
  share: "Share my profile",
  copy: "Copy link",
  copied: "Link copied",
  manual: "Copy this link manually",
};

export type FormSettings = {
  subject: string;
  endpoint?: string;
  rsvp?: boolean;
  labels?: Partial<typeof formLabels>;
};

export interface ContactBlock extends BaseSection {
  type: "contact";
  email: string;
  phone?: string;
  locations?: Link[];
  socials?: Link[];
  form?: FormSettings;
  labels?: Partial<typeof contactLabels>;
}

export interface ShareBlock extends BaseSection {
  type: "share";
  message: string;
  labels?: Partial<typeof shareLabels>;
}


export function whatsappHref(message: string, url: string) {
  return `https://wa.me/?text=${encodeURIComponent(`${message} ${url}`)}`;
}
