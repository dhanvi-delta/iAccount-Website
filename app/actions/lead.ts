"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { deliverLead } from "@/lib/leads";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,15}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.email("Please enter a valid email")]).optional(),
  company: z.string().trim().min(2, "Please enter your company").max(120),
  city: z.string().trim().max(60).optional(),
  industry: z.string().trim().max(60).optional(),
  teamSize: z.string().trim().max(30).optional(),
  currentSoftware: z.string().trim().max(60).optional(),
  language: z.string().trim().max(30).optional(),
  message: z.string().trim().max(1000).optional(),
  source: z.string().trim().max(40).default("website"),
});

export type LeadState = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<string, string>>;
};

const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 5;
}

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real people never fill this.
  if (formData.get("website")) return { ok: true, message: "Thank you." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return { ok: false, message: "Too many requests. Please call us on +91 79 4037 1010." };
  }

  const raw = Object.fromEntries(
    [
      "name",
      "phone",
      "email",
      "company",
      "city",
      "industry",
      "teamSize",
      "currentSoftware",
      "language",
      "message",
      "source",
    ].map((k) => [k, (formData.get(k) as string | null) ?? undefined]),
  );
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0]);
      errors[k] ??= issue.message;
    }
    return { ok: false, message: "Please check the highlighted fields.", errors };
  }

  try {
    await deliverLead({ ...parsed.data, email: parsed.data.email || undefined });
  } catch (e) {
    console.error(e);
    return { ok: false, message: "Something went wrong. Please call +91 79 4037 1010 or WhatsApp us." };
  }

  return {
    ok: true,
    message: "Thank you! Our team in Ahmedabad will call you to fix a time for your live demo.",
  };
}
