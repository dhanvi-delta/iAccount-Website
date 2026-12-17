import { demoCompany } from "./demo-data";

export type Faq = { q: string; a: string };

export type FaqGroup = { label: string; faqs: Faq[] };

export const homeFaqGroups: FaqGroup[] = [
  {
    label: "GroNiq AI",
    faqs: [
      {
        q: "What is “GroNiq + AI”?",
        a: "GroNiq is the accounting software: vouchers, GST, reports and approvals. GroNiq AI is the AI assistant built into it. GroNiq keeps the books; GroNiq AI reads them and answers your questions in plain words, with the source report linked.",
      },
      {
        q: "Do we need a separate app or login for GroNiq AI?",
        a: "No. GroNiq AI lives inside GroNiq. Press Alt+K on any screen, or click the GroNiq AI button, and ask.",
      },
      {
        q: "Can GroNiq AI change my accounts?",
        a: "No. GroNiq AI only reads. It never enters, edits or deletes anything. It answers from the same reports you can open yourself.",
      },
      {
        q: "Who can see what in GroNiq AI?",
        a: "GroNiq AI works within each user’s rights. If someone can’t open a report in GroNiq, GroNiq AI won’t answer from it for them.",
      },
      {
        q: "How do I know a GroNiq AI answer is right?",
        a: "Every answer links to the report it came from, so you can open the screen and see the same figures. AI can make mistakes, so the source is always one click away.",
      },
    ],
  },
  {
    label: "GroNiq & GST",
    faqs: [
      {
        q: "Can I use GroNiq without the rest of Delta iERP?",
        a: "Yes. Every Delta product works on its own or as part of iERP. Start with GroNiq and add Inventory, Gate, Vendor Portal or PPC later without migrating your data.",
      },
      {
        q: "Is GroNiq ready for GST, e-invoice and e-way bills?",
        a: "Yes. Sales invoices carry e-way bill details, and GSTR-1, GSTR-3B and GSTR-2B reconciliation run from your books. Delta also works with ClearTax for GST and e-invoice filing.",
      },
      {
        q: "Can GroNiq handle several companies and branches?",
        a: "Yes. Run multiple companies and branches, switch financial years and split any statement by cost centre.",
      },
    ],
  },
  {
    label: "Getting started",
    faqs: [
      {
        q: "Can I try GroNiq before talking to sales?",
        a: "Yes. Try the sample demo: a working GroNiq dashboard with dummy data, right in your browser. No sign-up, nothing to install. When you want to see it with your own kind of data, book a live demo.",
      },
      {
        q: "We use Tally or Excel today. Can we move?",
        a: "Yes. Delta’s team migrates your masters, ledgers and opening balances, and trains your staff in English, Hindi or Gujarati. GroNiq also uses F-keys for the common vouchers, so your accountants feel at home quickly.",
      },
      {
        q: "Who sets it up and supports us?",
        a: "Delta’s own engineering team in Ahmedabad handles the requirement study, data migration, training and ongoing AMC support. No dealers in between.",
      },
    ],
  },
];

export const homeFaqs: Faq[] = homeFaqGroups.flatMap((g) => g.faqs);

export const aiFaqs: Faq[] = [
  {
    q: "What can I ask GroNiq AI?",
    a: "Anything your reports can answer: outstanding and overdue, sales trends, profit so far, top vendors, bank balances, branch comparisons and more. Ask the way you would ask your accountant.",
  },
  {
    q: "Does GroNiq AI post entries or change data?",
    a: "Never. It reads only. Entering and approving stay with your team.",
  },
  {
    q: "Will it show data a user shouldn’t see?",
    a: "No. GroNiq AI answers within the rights of the person asking, using the same reports they are allowed to open.",
  },
  {
    q: "Can I ask by voice?",
    a: "Yes, GroNiq AI has voice input as well as typing.",
  },
  {
    q: "What if the answer looks wrong?",
    a: "Every answer has a link to its source report. Open it and you’ll see the same figures, so nothing is taken on trust.",
  },
  {
    q: "How do I open it?",
    a: "Press Alt+K on any GroNiq screen, or click the GroNiq AI button. Your recent chats are kept so you can pick up where you left off.",
  },
];

/* Page FAQs, kept here so the site assistant can answer from them too. */
export const switchFaqs: Faq[] = [
  {
    q: "Will my accountants need to relearn everything?",
    a: "No. The common vouchers sit on familiar F-keys (F1 Cash Receipt, F2 Cash Payment, F3 Bank Receipt, F10 Bank Payment, F6 Contra), and every screen has a two-letter code. Training is hands-on, in English, Hindi or Gujarati.",
  },
  {
    q: "What do you migrate?",
    a: "Customer and vendor masters, the chart of accounts and ledgers, opening balances and open bills. The exact scope is agreed in the needs assessment.",
  },
  {
    q: "Can we keep using Tally for a while?",
    a: "Yes. Delta integrates with Tally where needed, so you can move at your own pace.",
  },
  {
    q: "How long does it take?",
    a: "It depends on your data and the modules you choose. Delta gives you a timeline after the needs assessment.",
  },
];

export const gstFaqs: Faq[] = [
  {
    q: "How does GSTR-2B reconciliation work in GroNiq?",
    a: "On the GST portal go to Returns → GSTR-2B, pick the month and download the JSON file. Upload it in GroNiq and it is matched against your purchase bills, so you can see what matches, what differs and what is missing.",
  },
  {
    q: "Are GSTR-1 and GSTR-3B prepared from my books?",
    a: "Yes. GSTR-1 and GSTR-3B are reports in GroNiq built from your posted vouchers, so there is no separate data entry.",
  },
  {
    q: "Does GroNiq handle e-way bills?",
    a: "Sales invoices carry e-way bill details, and the invoice list shows which invoices over the limit still need them.",
  },
  {
    q: "What about filing?",
    a: "Delta works with ClearTax, its GST and e-invoice filing partner, to connect filing with your books.",
  },
  {
    q: "Can I track TDS?",
    a: "Yes. GroNiq has a TDS Report and a TDS on Earlier Bills report.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: "Why isn't there a price list?",
    a: "Every business needs a different mix of users, companies and modules, and many need custom reports or approvals. We quote after a short call so you only pay for what you use.",
  },
  {
    q: "Can I start small and add modules later?",
    a: "Yes. Every Delta product works on its own or as part of iERP, so you can add modules later without migrating.",
  },
  {
    q: "What does every quote include?",
    a: "Implementation, data migration, training for your team in English, Hindi or Gujarati, and AMC support from Delta's engineering team.",
  },
];

export const sampleDemoFaqs: Faq[] = [
  {
    q: "Is this real data?",
    a: `No. ${demoCompany.name}, its customers, suppliers, banks and every figure are invented dummy data, made up for this demo.`,
  },
  {
    q: "Is anything I do saved?",
    a: "No. Invoices you raise live only in this browser tab. Refresh the page, or press Reset, and the demo starts again.",
  },
  {
    q: "Is this the full product?",
    a: "It is a guided slice of GroNiq: dashboard, sales invoices, receivables, payables, cash & bank, GST and a few reports. The full product has 19 modules, 160+ reports, approvals, fixed assets and more.",
  },
  {
    q: "Does GroNiq AI work in the demo?",
    a: "Yes. Ask anything about the dummy company's books, such as sales for a month, a customer's dues, GST or bank balances, in English, Hindi or Gujarati. Every figure is calculated from the books, never guessed. In GroNiq, GroNiq AI answers from your own books, within each person's rights.",
  },
  {
    q: "Can I see it with numbers like mine?",
    a: "Yes. Book a live demo and Delta's team will walk you through GroNiq and its AI on a business like yours, in English, Hindi or Gujarati.",
  },
];
