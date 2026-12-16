import type { IQAnswer } from "@/content/deltaiq";

let aiOff = false;

/**
 * Answer a typed question. Asks the server first (Claude reads the question
 * when an API key is set); falls back to the built-in parser instantly when
 * the AI is off, slow or unavailable. The figures always come from the books.
 */
export async function resolveAnswer(question: string): Promise<IQAnswer> {
  // The engine and the dummy books load only when someone asks a question.
  const local = async (): Promise<IQAnswer> => ({
    ...(await import("./answer")).answerQuestion(question),
    via: "local",
  });
  if (aiOff) return local();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch("/api/deltaiq", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ question }),
      signal: ctrl.signal,
    });
    const data = (await res.json()) as { ai?: boolean; answer?: IQAnswer };
    if (data.ai === false) aiOff = true;
    if (data.answer) return data.answer;
  } catch {
    /* offline, slow or blocked: answer locally */
  } finally {
    clearTimeout(timer);
  }
  return local();
}
