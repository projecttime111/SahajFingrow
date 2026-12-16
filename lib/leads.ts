// Shared lead types and validation (used on both client and server).
import { isBookableSlot, slotLabel } from "./slots";

export const STATUSES = ["New", "Contacted", "Meeting booked", "Won", "Lost"] as const;
export type LeadStatus = (typeof STATUSES)[number];

export const INTERESTS = ["Consultancy", "Sahaj Lens demo", "Custom AI solution", "Just exploring", "Other"] as const;

export type LeadInput = {
  source: "Chatbot" | "Contact form" | "Lens page";
  name: string;
  phone: string;
  email?: string;
  company?: string;
  interest: string;
  message?: string;
  /** ISO timestamp of the booked call, if any */
  meetingStart?: string;
  /** Human-readable meeting time, e.g. "Mon, 26 Oct, 11:00 IST" */
  meetingLabel?: string;
  lang: "en" | "hi";
  page?: string;
  /** Honeypot field. Real visitors never fill it. */
  website?: string;
};

export type Lead = Required<Omit<LeadInput, "website">> & {
  id: string;
  createdAt: string;
  status: LeadStatus;
  notes: string;
  calendarEventId: string;
};

export type Slot = { start: string; label: string };
export type SlotDay = { date: string; label: string; slots: Slot[] };

export const phoneOk = (p: string) => p.replace(/\D/g, "").length >= 10 && p.replace(/\D/g, "").length <= 13;
export const emailOk = (e?: string) => !e || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export function validateLead(x: unknown): { ok: true; lead: LeadInput } | { ok: false; error: string } {
  if (!x || typeof x !== "object") return { ok: false, error: "Invalid request" };
  const o = x as Record<string, unknown>;
  const lead: LeadInput = {
    source: (["Chatbot", "Contact form", "Lens page"].includes(o.source as string) ? o.source : "Contact form") as LeadInput["source"],
    name: clip(o.name, 80),
    phone: clip(o.phone, 20),
    email: clip(o.email, 120),
    company: clip(o.company, 120),
    interest: clip(o.interest, 60) || "Other",
    message: clip(o.message, 2000),
    meetingStart: clip(o.meetingStart, 40),
    meetingLabel: clip(o.meetingLabel, 80),
    lang: o.lang === "hi" ? "hi" : "en",
    page: clip(o.page, 120),
    website: clip(o.website, 200),
  };
  if (!lead.name) return { ok: false, error: "Name is required" };
  if (!phoneOk(lead.phone)) return { ok: false, error: "A valid phone number is required" };
  if (!emailOk(lead.email)) return { ok: false, error: "Email is not valid" };
  // These fields end up in emails and calendar invites sent from your Google account,
  // so links are refused: nobody can use the site to send a link in your name.
  if ([lead.name, lead.company, lead.interest].some(hasLink)) return { ok: false, error: "Please remove links from your name and company" };

  if (lead.meetingStart) {
    if (!isBookableSlot(lead.meetingStart)) return { ok: false, error: "That call time is not available. Please pick another slot." };
    if (hasLink(lead.message)) return { ok: false, error: "Please remove links from your message" };
    lead.meetingStart = new Date(lead.meetingStart).toISOString();
    lead.meetingLabel = slotLabel(lead.meetingStart, lead.lang);
  } else {
    lead.meetingLabel = "";
  }
  return { ok: true, lead };
}

const hasLink = (s?: string) => !!s && /https?:|:\/\/|www\./i.test(s);
