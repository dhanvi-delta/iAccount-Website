/**
 * The website assistant's brain: decide whether a question is about GroNiq
 * (answered from lib/assistant/knowledge.ts) or about the demo company's
 * books (answered by the GroNiq AI engine in lib/deltaiq), and pick
 * suggestions that suit the page the visitor is on.
 */
import { industries } from "@/content/industries";
import { normalise, parseQuestion, type Intent } from "@/lib/deltaiq/query";
import { knowledge, type KBEntry, type Topic } from "./knowledge";

const STOP = new Set(
  "the a an and or of to in on for with is are be can could would should do does did you your we our us me my i it its this that what which who how why when where will there their them they about from at by as any some please tell show give groniq get have has had want need know kya hai ka ki ke".split(
    " ",
  ),
);

const stem = (w: string) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w);
const tokens = (t: string) =>
  t
    .split(/[^a-z0-9+&-]+/)
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map(stem);

function clean(q: string) {
  return normalise(q).replace(/\s+/g, " ");
}

export type Scored = { entry: KBEntry; score: number };

/** Words so common in questions that they should only nudge the score. */
const WEAK = new Set([
  "demo",
  "delta",
  "groniq",
  "help",
  "call",
  "app",
  "online",
  "team",
  "company",
  "partner",
  "tax",
  "returns",
]);

/** Score every knowledge entry against the question. */
export function searchKnowledge(question: string, pageTopic?: Topic | null): Scored[] {
  const t = clean(question);
  const words = new Set(tokens(t));
  const scored: Scored[] = [];
  for (const entry of knowledge) {
    let score = 0;
    for (const key of entry.keys) {
      if (key.includes(" ")) {
        if (t.includes(` ${key} `) || t.includes(key)) score += 6;
      } else if (new RegExp(`(^|[^a-z0-9])${key.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&")}([^a-z0-9]|$)`).test(t)) {
        score += WEAK.has(key) ? 1.5 : 3;
      }
    }
    const titleWords = tokens(entry.title.toLowerCase());
    for (const w of titleWords) if (words.has(w)) score += 1.6;
    let body = 0;
    for (const w of tokens(entry.text.toLowerCase()).slice(0, 40)) if (words.has(w)) body += 0.35;
    score += Math.min(body, 2);
    if (pageTopic && entry.topic === pageTopic) score += 0.8;
    if (score > 0) scored.push({ entry, score });
  }
  return scored.sort((a, b) => b.score - a.score);
}

/** Questions about the demo company's books go to the GroNiq AI engine. */
const BOOK_INTENTS = new Set<Intent>([
  "receivables",
  "overdue",
  "sales",
  "expenses",
  "profit",
  "cash_bank",
  "cash_flow",
  "bank_transactions",
  "payables",
  "purchases",
  "gst",
  "gstr2b",
  "invoices",
]);

/** Words that mark a question about the product rather than the books. */
const PRODUCT_CUE =
  /\b(groniq|does it|can it|can i|can we|do you|is there|support|supports|feature|features|module|modules|price|pricing|cost|plans?|trial|contact|tally|migrat\w*|switch\w*|implement\w*|training|install|cloud|industr\w*|company|delta|partner|integrat\w*|safe|secure|language|hindi|gujarati|software|product|file|files|filing|how does|what is gst)\b/;

export type Route = { kind: "site"; entry: KBEntry; related: KBEntry[] } | { kind: "books" } | { kind: "unknown" };

export function routeQuestion(question: string, pageTopic?: Topic | null): Route {
  const lower = ` ${question.toLowerCase()} `;
  const q = parseQuestion(question);
  const books = BOOK_INTENTS.has(q.intent);
  const productish = PRODUCT_CUE.test(lower);
  const hits = searchKnowledge(question, pageTopic);
  const best = hits[0];
  const site = (): Route => ({
    kind: "site",
    entry: best.entry,
    related: hits
      .slice(1)
      .filter((h) => h.score >= 3 && h.entry.title !== best.entry.title)
      .slice(0, 2)
      .map((h) => h.entry),
  });

  if (books && !productish) return { kind: "books" };
  if (best && best.score >= 4) return site();
  if (books || q.intent === "write_action" || q.intent === "forecast" || q.intent === "out_of_scope") {
    return { kind: "books" };
  }
  if (best && best.score >= 2.4) return site();
  return { kind: "unknown" };
}

/* ------------------------------------------------------------------ */
/* Page context                                                          */
/* ------------------------------------------------------------------ */

export type PageContext = { label: string; topic: Topic | null; suggestions: string[] };

export function pageContext(path: string): PageContext {
  const ind = industries.find((i) => path === `/industries/${i.slug}`);
  if (ind) {
    return {
      label: ind.name,
      topic: "industries",
      suggestions: [`How does GroNiq help ${ind.name.toLowerCase()}?`, "Which plan suits us?", "How do I book a demo?"],
    };
  }
  const map: [RegExp, PageContext][] = [
    [
      /^\/$/,
      {
        label: "Home",
        topic: null,
        suggestions: ["What is GroNiq?", "How does pricing work?", "How much GST do we pay this month?"],
      },
    ],
    [
      /^\/pricing/,
      {
        label: "Pricing",
        topic: "pricing",
        suggestions: ["How does pricing work?", "What does every quote include?", "Which plan suits a manufacturer?"],
      },
    ],
    [
      /^\/features/,
      {
        label: "Features",
        topic: "features",
        suggestions: ["What can GroNiq do?", "How do approvals work?", "Does GroNiq handle multiple branches?"],
      },
    ],
    [
      /^\/ai/,
      {
        label: "GroNiq AI",
        topic: "ai",
        suggestions: [
          "Is GroNiq AI safe?",
          "Which languages can I ask in?",
          "Which customers should we follow up for payment?",
        ],
      },
    ],
    [
      /^\/gst-tds/,
      {
        label: "GST & TDS",
        topic: "gst",
        suggestions: [
          "Does GroNiq do GSTR-2B matching?",
          "Who files GST returns?",
          "How much GST do we pay this month?",
        ],
      },
    ],
    [
      /^\/free-demo/,
      {
        label: "Free demo",
        topic: "demo",
        suggestions: ["Is this real data?", "Is anything I do saved?", "How much is past due in Surat?"],
      },
    ],
    [
      /^\/watch/,
      { label: "Watch", topic: "demo", suggestions: ["What is GroNiq?", "Can I try it?", "How do I book a demo?"] },
    ],
    [
      /^\/industries/,
      {
        label: "Industries",
        topic: "industries",
        suggestions: [
          "Which industries is GroNiq for?",
          "How does GroNiq help a pump manufacturer?",
          "How do I book a demo?",
        ],
      },
    ],
    [
      /^\/switch-to-groniq/,
      {
        label: "Switch to GroNiq",
        topic: "switch",
        suggestions: ["Can I move from Tally?", "How does implementation work?", "What support do I get?"],
      },
    ],
    [
      /^\/integrations/,
      {
        label: "Integrations",
        topic: "features",
        suggestions: ["What does GroNiq connect with?", "Is Delta a ClearTax partner?", "Can I add Inventory later?"],
      },
    ],
    [
      /^\/customers/,
      {
        label: "Customers",
        topic: "company",
        suggestions: ["Who makes GroNiq?", "What changes with GroNiq?", "How do I book a demo?"],
      },
    ],
    [
      /^\/about/,
      {
        label: "About",
        topic: "company",
        suggestions: ["Who makes GroNiq?", "Where are your offices?", "How do I book a demo?"],
      },
    ],
    [
      /^\/(contact|demo)/,
      {
        label: path.startsWith("/demo") ? "Book a demo" : "Contact",
        topic: "contact",
        suggestions: ["How do I book a demo?", "Where are your offices?", "What happens after I book?"],
      },
    ],
  ];
  for (const [re, ctx] of map) if (re.test(path)) return ctx;
  return {
    label: "This page",
    topic: null,
    suggestions: ["What is GroNiq?", "What can GroNiq do?", "How do I book a demo?"],
  };
}

export const startSuggestions = [
  "What can you do?",
  "What is GroNiq?",
  "How does pricing work?",
  "Which customers should we follow up for payment?",
];
