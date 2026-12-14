import "server-only";

export type Lead = {
  name: string;
  phone: string;
  email?: string;
  company: string;
  city?: string;
  industry?: string;
  teamSize?: string;
  currentSoftware?: string;
  language?: string;
  message?: string;
  source: string;
};

/**
 * Where demo requests go. Set LEAD_WEBHOOK_URL (Zoho CRM / Delta iCRM / any
 * webhook) to forward each lead as JSON. TODO (owner): choose the destination.
 */
export async function deliverLead(lead: Lead) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    console.info("[lead] LEAD_WEBHOOK_URL not set; lead not forwarded:", { ...lead, phone: "***" });
    return;
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Lead webhook failed: ${res.status}`);
}
