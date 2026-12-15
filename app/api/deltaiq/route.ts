import { aiEnabled, aiQuery } from "@/lib/deltaiq/ai";
import { answerQuery } from "@/lib/deltaiq/answer";

/**
 * POST { question } → { ai: true, answer } when Claude is configured, or
 * { ai: false } so the browser answers with the local parser. Either way the
 * figures come from lib/deltaiq/answer.ts.
 */

const hits = new Map<string, number[]>();
const LIMIT = 20; // questions per visitor per 10 minutes

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  if (!aiEnabled()) return Response.json({ ai: false });

  let question = "";
  try {
    const body = (await request.json()) as { question?: unknown };
    question = typeof body.question === "string" ? body.question.trim() : "";
  } catch {
    return Response.json({ ai: true, error: "bad-request" }, { status: 400 });
  }
  if (!question || question.length > 300) return Response.json({ ai: true, error: "bad-request" }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) return Response.json({ ai: true, error: "rate-limited" }, { status: 429 });

  const query = await aiQuery(question);
  if (!query) return Response.json({ ai: true, error: "unavailable" }, { status: 503 });
  return Response.json({ ai: true, answer: { ...answerQuery(query, question), via: "ai" } });
}
