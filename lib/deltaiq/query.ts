/**
 * GroNiq AI, step 1: turn a question into a structured query.
 *
 * The local parser below understands English plus common Hindi and Gujarati
 * words (romanised or in script). When an Anthropic API key is set, Claude
 * fills the same IQQuery shape instead (app/api/deltaiq/route.ts). Either way
 * the figures are then worked out by lib/deltaiq/answer.ts, never guessed.
 */
import {
  bankAccounts,
  demoCompany,
  months,
  recentInvoices,
  topCustomers,
  topSuppliers,
  topVendorsThisMonth,
  type Branch,
} from "@/content/demo-data";

export type Month = (typeof months)[number];

export const INTENTS = [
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
  "company",
  "help",
  "write_action",
  "forecast",
  "out_of_scope",
  "unknown",
] as const;
export type Intent = (typeof INTENTS)[number];

export const EXPENSE_HEADS = ["Materials", "Direct labour", "Salaries", "Rent & power", "Freight", "Other"] as const;
export type ExpenseHead = (typeof EXPENSE_HEADS)[number];

export type IQQuery = {
  intent: Intent;
  /** Months asked about. Empty = the whole year so far (April to November). */
  months: Month[];
  /** For comparisons: two periods. Both empty when nothing is compared. */
  compareA: Month[];
  compareB: Month[];
  /** "Which month was best / worst?" */
  rank: "best" | "worst" | null;
  branch: Branch | null;
  customer: string | null;
  supplier: string | null;
  invoice: string | null;
  bank: "ICICI" | "BoB" | "Cash" | null;
  tax: "CGST" | "SGST" | "IGST" | null;
  status: "Paid" | "Unpaid" | "Overdue" | null;
  expenseHead: ExpenseHead | null;
  direction: "in" | "out" | null;
  topN: number | null;
  /** A month after 30 Nov 2026 that the books cannot have yet (December to March). */
  futureMonth: string | null;
};

export const emptyQuery = (intent: Intent = "unknown"): IQQuery => ({
  intent,
  months: [],
  compareA: [],
  compareB: [],
  rank: null,
  branch: null,
  customer: null,
  supplier: null,
  invoice: null,
  bank: null,
  tax: null,
  status: null,
  expenseHead: null,
  direction: null,
  topN: null,
  futureMonth: null,
});

/** Every party name in the dummy books, for matching and for the AI prompt. */
export const customerNames = [
  ...new Set([...topCustomers.map((c) => c.name), ...recentInvoices.map((i) => i.customer)]),
];
export const supplierNames = [
  ...new Set([...topSuppliers.map((s) => s.name), ...topVendorsThisMonth.map((v) => v.name)]),
];
export const invoiceNumbers = recentInvoices.map((i) => i.no);
export const bankNames = bankAccounts.map((b) => b.name);
export const branches = demoCompany.branches;

/* ------------------------------------------------------------------ */
/* Normalising                                                          */
/* ------------------------------------------------------------------ */

/** Hindi and Gujarati words (script and romanised) mapped to English keywords. */
const TRANSLATE: [RegExp, string][] = [
  [/बिक्री|सेल्स|વેચાણ|વકરો/g, " sales "],
  [/मुनाफा|मुनाफ़ा|लाभ|नफा|नफ़ा|નફો|લાભ/g, " profit "],
  [/खर्च|ખર્ચ|ખર્ચો/g, " expenses "],
  [/बैंक|બેંક|બૅન્ક/g, " bank "],
  [/पैसा|पैसे|રૂપિયા|પૈસા/g, " money "],
  [/नकद|રોકડ/g, " cash "],
  [/उधार|बकाया|बाकी|બાકી|ઉધાર|લેણું|લેણા/g, " outstanding "],
  [/जीएसटी|જીએસટી/g, " gst "],
  [/खरीद|ખરીદી/g, " purchases "],
  [/ग्राहक|ગ્રાહક/g, " customers "],
  [/इस महीने|આ મહિને|આ મહિનાનું/g, " this month "],
  [/पिछले महीने|ગયા મહિને/g, " last month "],
  [/कितना|कितने|કેટલા|કેટલું|કેટલો/g, " how much "],
  [/\b(bikri|bikree|vechan|vechaan|vakro)\b/g, " sales "],
  [/\b(munafa|munafaa|nafa|nafaa|nafo|naffo|labh|labhh)\b/g, " profit "],
  [/\b(kharch|kharcha|kharche|kharcho)\b/g, " expenses "],
  [/\b(paisa|paise|paisaa|rupiya|rupiya)\b/g, " money "],
  [/\b(rokad|nakad|nakadi)\b/g, " cash "],
  [/\b(udhaar|udhar|baaki|baki|bakaya|lena|lene|lenu|lena baaki)\b/g, " outstanding "],
  [/\b(dena|dene|devanu|chukana|chukvana)\b/g, " payable "],
  [/\b(kharidi|khareedi|kharid|khareed)\b/g, " purchases "],
  [/\b(grahak|graahak)\b/g, " customers "],
  [/\b(is mahine|is mahina|aa mahine|aa mahina|iss mahine|this mahina)\b/g, " this month "],
  [/\b(pichhle mahine|pichle mahine|gaya mahine|gaye mahine|gaya mahina)\b/g, " last month "],
  [/\b(kitna|kitne|kitni|ketla|ketlu|ketlo|ketli)\b/g, " how much "],
  [/\b(sabse zyada|sabse jyada|sauthi vadhu|sauthi vadhare)\b/g, " highest "],
  [/\b(sabse kam|sauthi ochhu|sauthi ochha)\b/g, " lowest "],
  [/\b(kaun|kon|kyo|kaya|kayo|kona)\b/g, " which "],
];

export function normalise(text: string) {
  let t = ` ${text.toLowerCase()} `;
  for (const [re, en] of TRANSLATE) t = t.replace(re, en);
  t = t
    .replace(/[’']/g, "")
    .replace(/[?!.,;:()"“”]/g, " ")
    .replace(/\s+/g, " ");
  return ` ${t.trim()} `;
}

/** Whether the question is in Hindi or Gujarati (script or common romanised words). */
export function questionLanguage(text: string): "Gujarati" | "Hindi" | null {
  if (/[઀-૿]/.test(text)) return "Gujarati";
  if (/[ऀ-ॿ]/.test(text)) return "Hindi";
  const t = text.toLowerCase();
  if (/\b(ketla|ketlu|ketlo|chhe|che|aaje|aa mahine|kem|nafo|vechan|ma)\b/.test(t)) return "Gujarati";
  if (/\b(kitna|kitne|hai|hain|kya|mahine|munafa|kharcha|bharna|kaun)\b/.test(t)) return "Hindi";
  return null;
}

/* ------------------------------------------------------------------ */
/* Periods                                                              */
/* ------------------------------------------------------------------ */

const MONTH_ALIASES: [RegExp, Month | "Dec" | "Jan" | "Feb" | "Mar"][] = [
  [/\bapr(il)?\b/, "Apr"],
  [/\bjune?\b/, "Jun"],
  [/\bjuly?\b/, "Jul"],
  [/\baug(ust)?\b/, "Aug"],
  [/\bsep(t|tember)?\b/, "Sep"],
  [/\boct(ober)?\b/, "Oct"],
  [/\bnov(ember)?\b/, "Nov"],
  [/\bdec(ember)?\b/, "Dec"],
  [/\bjan(uary)?\b/, "Jan"],
  [/\bfeb(ruary)?\b/, "Feb"],
  [/\bmarch\b/, "Mar"],
];
// "may" is also a verb, so only read it as a month next to month-like words.
const MAY =
  /\b(in|for|of|during|since|from|to|till|until|vs|versus|and|than|month of)\s+may\b|\bmay\s+(sales|profit|expenses|month|vs|versus|and|to|till|cash|gst|figures|numbers)\b|^\s*may\s*$/;

const idx = (m: Month) => months.indexOf(m);
const range = (a: Month, b: Month): Month[] => {
  const [i, j] = [idx(a), idx(b)].sort((x, y) => x - y);
  return months.slice(i, j + 1) as Month[];
};

type Mention = { at: number; months: Month[]; future?: string };

function monthMentions(t: string): Mention[] {
  const out: Mention[] = [];
  const push = (at: number, ms: Month[], future?: string) => out.push({ at, months: ms, future });
  for (const [re, m] of MONTH_ALIASES) {
    const g = new RegExp(re.source, "g");
    let x: RegExpExecArray | null;
    while ((x = g.exec(t))) {
      if ((months as readonly string[]).includes(m)) push(x.index, [m as Month]);
      else push(x.index, [], m);
    }
  }
  const may = MAY.exec(t);
  if (may) push(may.index + may[0].indexOf("may"), ["May"]);

  const phrases: [RegExp, Month[]][] = [
    [/\b(this|current) month\b|\bmonth to date\b|\bmtd\b/, ["Nov"]],
    [/\b(last|previous|past|prior) month\b/, ["Oct"]],
    [/\b(this|current) quarter\b|\bq3\b|\bthird quarter\b|\bqtd\b/, ["Oct", "Nov"]],
    [/\b(last|previous|past|prior) quarter\b|\bq2\b|\bsecond quarter\b/, ["Jul", "Aug", "Sep"]],
    [/\bq1\b|\bfirst quarter\b/, ["Apr", "May", "Jun"]],
    [/\bfirst half\b|\bh1\b|\bhalf year\b|\bhalf-year\b/, ["Apr", "May", "Jun", "Jul", "Aug", "Sep"]],
    [/\b(last|past|previous) (3|three) months\b/, ["Sep", "Oct", "Nov"]],
    [/\b(last|past|previous) (6|six) months\b/, ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]],
    [/\b(last|past|previous) (2|two) months\b/, ["Oct", "Nov"]],
  ];
  for (const [re, ms] of phrases) {
    const x = re.exec(t);
    if (x) push(x.index, ms);
  }
  if (/\b(q4|fourth quarter|next month|next quarter)\b/.test(t))
    push(t.search(/\b(q4|fourth quarter|next month|next quarter)\b/), [], "later");
  return out.sort((a, b) => a.at - b.at);
}

function readPeriods(t: string) {
  const ms = monthMentions(t);
  const future = ms.find((m) => m.future)?.future ?? null;
  const known = ms.filter((m) => m.months.length);
  const compare = /\b(vs|versus|compare|compared|comparison|against|than|difference between)\b/.test(t);

  // "since August" → August to November.
  const since = /\b(since|from|after)\s+(\w+)/.exec(t);
  // "April to June", "Apr-Jun", "between July and September".
  const joined: Month[][] = [];
  for (let i = 0; i < known.length; i++) {
    const a = known[i];
    const b = known[i + 1];
    if (b && a.months.length === 1 && b.months.length === 1) {
      const between = t.slice(a.at, b.at).replace(/\b(compared|compare|relative|next) to\b/g, " ");
      if (
        /\b(to|till|until|through|thru|se)\b|[-–]/.test(between) ||
        (/\bbetween\b/.test(t.slice(0, a.at)) && !compare)
      ) {
        joined.push(range(a.months[0], b.months[0]));
        i++;
        continue;
      }
    }
    joined.push(a.months);
  }
  if (since && joined.length === 1 && joined[0].length === 1 && t.indexOf(since[0]) <= (known[0]?.at ?? 0)) {
    joined[0] = range(joined[0][0], "Nov");
  }

  if (compare && joined.length >= 2) {
    return {
      months: [...new Set([...joined[0], ...joined[1]])] as Month[],
      compareA: joined[0],
      compareB: joined[1],
      future,
    };
  }
  // "Nov vs Oct" where only one side was named: compare with the month before.
  if (
    compare &&
    joined.length === 1 &&
    joined[0].length === 1 &&
    joined[0][0] !== "Apr" &&
    /\b(vs|versus|compared)\s+(last|previous|prior)\b/.test(t)
  ) {
    const m = joined[0][0];
    return {
      months: [months[idx(m) - 1], m] as Month[],
      compareA: [m],
      compareB: [months[idx(m) - 1]] as Month[],
      future,
    };
  }
  const flat = [...new Set(joined.flat())].sort((a, b) => idx(a) - idx(b));
  return { months: flat, compareA: [] as Month[], compareB: [] as Month[], future };
}

/* ------------------------------------------------------------------ */
/* Entities                                                             */
/* ------------------------------------------------------------------ */

const STOP = new Set([
  "and",
  "co",
  "the",
  "pvt",
  "ltd",
  "&",
  "corp",
  "projects",
  "foods",
  "traders",
  "builders",
  "fabricators",
  "electricals",
  "seeds",
  "motors",
  "cables",
  "packaging",
  "hardware",
  "logistics",
  "steel",
  "infra",
  "agro",
]);

/** Match a party by its distinctive first word(s), e.g. "aarav", "prime steel". */
function findParty(t: string, names: string[]) {
  let best: { name: string; score: number } | null = null;
  for (const name of names) {
    const words = name.toLowerCase().replace(/[.&]/g, " ").split(/\s+/).filter(Boolean);
    const key = words.filter((w) => !STOP.has(w));
    let score = 0;
    for (const w of key) if (new RegExp(`\\b${w}\\b`).test(t)) score += 2;
    if (t.includes(words.join(" "))) score += 3;
    if (score > 0 && (!best || score > best.score)) best = { name, score };
  }
  return best?.name ?? null;
}

const has = (t: string, re: RegExp) => re.test(t);

/* ------------------------------------------------------------------ */
/* Intent                                                               */
/* ------------------------------------------------------------------ */

const SIGNALS: Record<Exclude<Intent, "unknown">, RegExp[]> = {
  receivables: [
    /\bowes? us\b|\bowed to us\b|\bowe us\b/,
    /\b(top|biggest|largest|main) (\d+ |three |five )?customers?\b|\bcustomers? (owe|list)\b/,
    /\breceivables?\b/,
    /\boutstanding\b/,
    /\bcollect(ion|ions)?\b/,
    /\bfollow(ing)? up\b|\bchase\b|\bremind\b/,
    /\bdebtors?\b/,
    /\bwho owes\b/,
    /\bcustomer balance\b/,
  ],
  overdue: [
    /\boverdue\b/,
    /\bpast due\b|\bpast-due\b/,
    /\bageing\b|\baging\b/,
    /\blate pay(ers|ment)\b|\bdelayed\b/,
    /\b(60|90)\+? days\b/,
  ],
  sales: [/\bsales?\b/, /\brevenue\b/, /\bturnover\b/, /\bbilling\b/, /\bsold\b/, /\bselling\b/],
  expenses: [
    /\bexpenses?\b/,
    /\bcosts?\b/,
    /\bspen[dt]\b|\bspending\b/,
    /\bmaterials?\b|\blabou?r\b|\bsalar(y|ies)\b|\brent\b|\bpower\b|\belectricity\b|\bfreight\b|\btransport\b|\bwages\b/,
  ],
  profit: [
    /\bprofit(s|ability)?\b/,
    /\bmargins?\b/,
    /\bp ?& ?l\b|\bp and l\b|\bpnl\b/,
    /\bearn(ed|ing|ings)?\b/,
    /\bloss\b/,
    /\bbottom line\b/,
  ],
  cash_bank: [
    /\bbank\b/,
    /\bcash\b/,
    /\bbalance\b/,
    /\bmoney\b/,
    /\bfunds?\b/,
    /\bliquidity\b/,
    /\bicici\b|\bbaroda\b|\bbob\b/,
  ],
  cash_flow: [
    /\bcash ?flow\b/,
    /\binflows?\b|\boutflows?\b/,
    /\bcash (moved|movement|trend|position)\b/,
    /\bburn\b/,
    /\bmonth-?end balance\b/,
  ],
  bank_transactions: [
    /\btransactions?\b/,
    /\breceipts?\b/,
    /\b(recent|latest|last) (payments?|entries)\b/,
    /\bpayments? (received|made)\b/,
    /\bstatement\b/,
    /\bneft\b|\bupi\b|\bcheque\b|\brtgs\b/,
  ],
  payables: [
    /\bpayables?\b/,
    /\bwe owe\b|\bdo we owe\b|\bowe (to )?(suppliers|vendors)\b/,
    /\bcreditors?\b/,
    /\b(bills?|suppliers?|vendors?) (to pay|due)\b/,
    /\bpay (to )?(suppliers|vendors)\b/,
    /\bdue (this|next) week\b/,
    /\bpayable\b/,
  ],
  purchases: [
    /\bpurchases?\b|\bpurchased\b/,
    /\bbought\b|\bbuy(ing)?\b/,
    /\bvendors?\b/,
    /\bsuppliers?\b/,
    /\bprocure(ment)?\b/,
  ],
  gst: [
    /\bgst\b/,
    /\bgstr ?-?3b\b|\b3b\b/,
    /\bgstr ?-?1\b/,
    /\binput (tax )?credit\b|\bitc\b/,
    /\boutput tax\b/,
    /\bcgst\b|\bsgst\b|\bigst\b/,
    /\btax (to pay|payable|liability|due)\b/,
    /\bbharna\b|\bbharvanu\b/,
  ],
  gstr2b: [
    /\b2b\b|\bgstr ?-?2b\b/,
    /\breconcil/,
    /\bmismatch(es)?\b|\bmatch(ing|ed)?\b/,
    /\bmissing (bills|invoices)\b/,
  ],
  invoices: [
    /\binvoices?\b/,
    /\binv ?-?\d{3,4}\b/,
    /\bbills? (raised|issued)\b/,
    /\b(unpaid|pending|paid) (bills|invoices)\b/,
    /\be-?way\b/,
  ],
  company: [
    /\bcompany\b/,
    /\bbranch(es)?\b/,
    /\bfinancial year\b|\bfy\b/,
    /\bas on\b|\bdata date\b|\bwhich date\b/,
    /\babout (this|the) (demo|company|data)\b/,
    /\bgstin\b|\bstate\b/,
  ],
  help: [
    /\bhelp\b/,
    /\bwhat can (you|i)\b/,
    /\bwhat do you (know|do)\b/,
    /^\s*(hi|hello|hey|namaste|namaskar|kem cho|good (morning|afternoon|evening))\b/,
    /\bwho are you\b/,
    /\bhow (do|does) (this|it|groniq|deltaiq) work\b/,
  ],
  write_action: [],
  forecast: [
    /\bforecast\b/,
    /\bpredict(ion)?\b/,
    /\bprojection\b|\bproject(ed)?\b/,
    /\bwill (we|i|it|sales|profit)\b/,
    /\bexpected?\b/,
    /\bnext (month|quarter|year)\b/,
  ],
  out_of_scope: [
    /\bstock\b|\binventory\b|\bwarehouse\b|\bgodown\b/,
    /\bpayroll\b|\battendance\b|\bemployees?\b|\bstaff (list|count)\b/,
    /\bweather\b|\bcricket\b|\bnews\b/,
    /\bshare price\b|\bsensex\b|\bnifty\b|\bcrypto\b/,
    /\bloan\b|\bemi\b|\binterest rate\b/,
    /\bpassword\b|\blogin\b/,
  ],
};

const WEIGHT: Partial<Record<Intent, number>> = {
  cash_flow: 2,
  gstr2b: 1.6,
  overdue: 1.4,
  bank_transactions: 1.2,
  payables: 1.3,
  write_action: 3,
};

const WRITE =
  /^\s*(please\s+|can you\s+|could you\s+|pls\s+)?(create|make|raise|post|delete|remove|edit|change|update|cancel|record|enter|add|approve|send|file|pay)\b/;
const QUESTION_START =
  /^\s*(show|what|whats|which|how|list|give|tell|who|when|where|is|are|do|did|does|why|find|get)\b/;

export function parseQuestion(text: string): IQQuery {
  const t = normalise(text);
  const q = emptyQuery();
  const periods = readPeriods(t);
  q.months = periods.months;
  q.compareA = periods.compareA;
  q.compareB = periods.compareB;
  q.futureMonth = periods.future;

  q.customer = findParty(t, customerNames);
  q.supplier = findParty(t, supplierNames);
  if (q.customer && q.supplier) q.supplier = null;

  const inv = /\binv ?-? ?(\d{3,4})\b|\binvoice (no\.? |number |#)?(\d{3,4})\b|#(\d{4})\b/.exec(t);
  if (inv) {
    const n = inv[1] ?? inv[3] ?? inv[4];
    q.invoice = `INV-${n}`;
  }
  if (/\bahm[ae]dabad\b|\bamdavad\b|\bahmadabad\b/.test(t)) q.branch = "Ahmedabad";
  else if (/\bsurat\b/.test(t)) q.branch = "Surat";
  else if (/\bindore\b/.test(t)) q.branch = "Indore";

  if (/\bicici\b/.test(t)) q.bank = "ICICI";
  else if (/\bbaroda\b|\bbob\b|\bcash credit\b/.test(t)) q.bank = "BoB";
  else if (/\bcash in hand\b|\bpetty cash\b|\bcash on hand\b/.test(t)) q.bank = "Cash";

  if (/\bcgst\b/.test(t)) q.tax = "CGST";
  else if (/\bsgst\b/.test(t)) q.tax = "SGST";
  else if (/\bigst\b/.test(t)) q.tax = "IGST";

  if (/\bunpaid\b|\bpending\b|\bopen\b|\bnot paid\b/.test(t)) q.status = "Unpaid";
  else if (/\boverdue\b|\bpast due\b/.test(t)) q.status = "Overdue";
  else if (/\bpaid\b|\bsettled\b|\bcleared\b/.test(t)) q.status = "Paid";

  if (/\bmaterials?\b|\braw material/.test(t)) q.expenseHead = "Materials";
  else if (/\blabou?r\b|\bwages\b/.test(t)) q.expenseHead = "Direct labour";
  else if (/\bsalar(y|ies)\b/.test(t)) q.expenseHead = "Salaries";
  else if (/\brent\b|\bpower\b|\belectricity\b/.test(t)) q.expenseHead = "Rent & power";
  else if (/\bfreight\b|\btransport\b|\bshipping\b|\blogistics cost\b/.test(t)) q.expenseHead = "Freight";
  else if (/\bother (expenses|costs)\b|\bmisc/.test(t)) q.expenseHead = "Other";

  if (/\b(received|receipts?|came in|incoming|inflow|credited|money in)\b/.test(t)) q.direction = "in";
  else if (/\b(paid out|payments? made|went out|outgoing|outflow|debited|money out|we paid)\b/.test(t))
    q.direction = "out";

  const top = /\btop ?(\d{1,2}|three|five|ten)\b/.exec(t);
  if (top) q.topN = { three: 3, five: 5, ten: 10 }[top[1] as "three"] ?? Number(top[1]);

  const monthy = /\bmonths?\b|\bmahin/.test(t);
  if (monthy || /\b(best|worst|peak)\b/.test(t)) {
    if (/\b(best|highest|most|maximum|max|peak|record|strongest|biggest|top)\b/.test(t)) q.rank = "best";
    else if (/\b(worst|lowest|least|minimum|min|weakest|slowest|smallest|poorest)\b/.test(t)) q.rank = "worst";
  }

  // Score every intent.
  const scores = new Map<Intent, number>();
  for (const [intent, res] of Object.entries(SIGNALS) as [Exclude<Intent, "unknown">, RegExp[]][]) {
    const hits = res.reduce((s, re) => s + (has(t, re) ? 1 : 0), 0);
    if (hits) scores.set(intent, hits * (WEIGHT[intent] ?? 1));
  }
  if (WRITE.test(t) && !QUESTION_START.test(t)) scores.set("write_action", 10);
  const bump = (i: Intent, n: number) => scores.set(i, (scores.get(i) ?? 0) + n);

  // Disambiguation rules.
  if (scores.has("cash_flow")) scores.delete("cash_bank");
  if (
    scores.has("cash_bank") &&
    (q.rank || q.months.length > 1 || /\btrend\b|\bmonth-?end\b|\bgrew\b|\bgrow(th)?\b/.test(t))
  ) {
    bump("cash_flow", (scores.get("cash_bank") ?? 0) + 1);
    scores.delete("cash_bank");
  }
  if (
    scores.has("gstr2b") &&
    !/\b2b\b|\bgstr ?-?2b\b|\breconcil|\bitc\b|\bsupplier bills?\b|\bpurchase bills?\b/.test(t) &&
    !scores.has("gst")
  )
    scores.delete("gstr2b");
  if (scores.has("gstr2b")) scores.delete("gst");
  if (q.invoice) bump("invoices", 5);
  if (q.customer && !scores.has("invoices") && !scores.has("sales")) bump("receivables", 2);
  if (q.customer && scores.has("sales")) {
    bump("invoices", (scores.get("sales") ?? 0) + 1);
    scores.delete("sales");
  }
  if (q.supplier)
    bump(scores.has("purchases") && !/\bowe\b|\bdue\b|\bpay(able)?\b/.test(t) ? "purchases" : "payables", 2);
  if (scores.has("purchases") && /\b(owe|due|pay|payable|creditors)\b/.test(t)) bump("payables", 2);
  if (/\bwe owe\b|\bdo we owe\b/.test(t)) {
    bump("payables", 3);
    scores.delete("receivables");
  }
  if (scores.has("overdue") && scores.has("invoices") && q.status === "Overdue") bump("invoices", 1);
  if (scores.has("overdue")) bump("overdue", scores.has("receivables") ? 0.5 : 0);
  if (q.expenseHead && !scores.has("profit")) bump("expenses", 1);
  if (scores.has("profit") && scores.has("sales") && /\bmargin|\bprofit\b/.test(t)) bump("profit", 1);
  if (scores.has("expenses") && scores.has("sales") && !scores.has("profit")) {
    // "sales and expenses" → a profit view shows both.
    bump("profit", Math.min(scores.get("sales")!, scores.get("expenses")!) + 0.5);
  }
  if (scores.has("bank_transactions") && scores.has("cash_bank")) scores.delete("cash_bank");
  if (q.futureMonth) bump("forecast", 2.5);
  if (scores.has("company") && scores.size > 1 && /\bbranch(es)?\b/.test(t)) {
    scores.set("company", 0.5); // "Surat branch receivables" is about receivables.
  }
  if (scores.has("help") && scores.size > 1) scores.delete("help");
  if (
    scores.has("out_of_scope") &&
    [...scores.keys()].some((k) => k !== "out_of_scope" && k !== "help" && (scores.get(k) ?? 0) >= 2)
  ) {
    scores.delete("out_of_scope");
  }
  if (q.status && !scores.size && /\bbills?\b/.test(t)) bump("invoices", 1);

  let best: Intent = "unknown";
  let top_ = 0;
  const order: Intent[] = [
    "write_action",
    "invoices",
    "gstr2b",
    "overdue",
    "receivables",
    "payables",
    "purchases",
    "cash_flow",
    "bank_transactions",
    "profit",
    "expenses",
    "sales",
    "gst",
    "cash_bank",
    "forecast",
    "company",
    "out_of_scope",
    "help",
  ];
  for (const i of order) {
    const s = scores.get(i) ?? 0;
    if (s > top_) {
      top_ = s;
      best = i;
    }
  }
  if (best === "unknown" && (q.customer || q.branch)) best = "receivables";
  if (best === "unknown" && q.supplier) best = "payables";
  if (best === "unknown" && q.months.length) best = "sales";
  q.intent = best;
  return q;
}
