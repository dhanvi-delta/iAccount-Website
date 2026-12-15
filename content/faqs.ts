export type Faq = { q: string; a: string };

export type FaqGroup = { label: string; faqs: Faq[] };

export const homeFaqGroups: FaqGroup[] = [
  {
    label: "DeltaIQ AI",
    faqs: [
      {
        q: "What is “iAccount + AI”?",
        a: "Delta iAccount is the accounting software: vouchers, GST, reports and approvals. DeltaIQ is the AI assistant built into it. iAccount keeps the books; DeltaIQ reads them and answers your questions in plain words, with the source report linked.",
      },
      {
        q: "Do we need a separate app or login for DeltaIQ?",
        a: "No. DeltaIQ lives inside iAccount. Press Alt+K on any screen, or click the DeltaIQ button, and ask.",
      },
      {
        q: "Can DeltaIQ change my accounts?",
        a: "No. DeltaIQ only reads. It never enters, edits or deletes anything. It answers from the same reports you can open yourself.",
      },
      {
        q: "Who can see what in DeltaIQ?",
        a: "DeltaIQ works within each user’s rights. If someone can’t open a report in iAccount, DeltaIQ won’t answer from it for them.",
      },
      {
        q: "How do I know a DeltaIQ answer is right?",
        a: "Every answer links to the report it came from, so you can open the screen and see the same figures. AI can make mistakes, so the source is always one click away.",
      },
    ],
  },
  {
    label: "iAccount & GST",
    faqs: [
      {
        q: "Can I use iAccount without the rest of Delta iERP?",
        a: "Yes. Every Delta product works on its own or as part of iERP. Start with iAccount and add Inventory, Gate, Vendor Portal or PPC later without migrating your data.",
      },
      {
        q: "Is iAccount ready for GST, e-invoice and e-way bills?",
        a: "Yes. Sales invoices carry e-way bill details, and GSTR-1, GSTR-3B and GSTR-2B reconciliation run from your books. Delta also works with ClearTax for GST and e-invoice filing.",
      },
      {
        q: "Can iAccount handle several companies and branches?",
        a: "Yes. Run multiple companies and branches, switch financial years and split any statement by cost centre.",
      },
    ],
  },
  {
    label: "Getting started",
    faqs: [
      {
        q: "Can I try iAccount before talking to sales?",
        a: "Yes. Open the free demo: a working iAccount dashboard with dummy data, right in your browser. No sign-up, nothing to install. When you want to see it with your own kind of data, book a live demo.",
      },
      {
        q: "We use Tally or Excel today. Can we move?",
        a: "Yes. Delta’s team migrates your masters, ledgers and opening balances, and trains your staff in English, Hindi or Gujarati. iAccount also uses F-keys for the common vouchers, so your accountants feel at home quickly.",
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
    q: "What can I ask DeltaIQ?",
    a: "Anything your reports can answer: outstanding and overdue, sales trends, profit so far, top vendors, bank balances, branch comparisons and more. Ask the way you would ask your accountant.",
  },
  {
    q: "Does DeltaIQ post entries or change data?",
    a: "Never. It reads only. Entering and approving stay with your team.",
  },
  {
    q: "Will it show data a user shouldn’t see?",
    a: "No. DeltaIQ answers within the rights of the person asking, using the same reports they are allowed to open.",
  },
  {
    q: "Can I ask by voice?",
    a: "Yes, DeltaIQ has voice input as well as typing.",
  },
  {
    q: "What if the answer looks wrong?",
    a: "Every answer has a link to its source report. Open it and you’ll see the same figures, so nothing is taken on trust.",
  },
  {
    q: "How do I open it?",
    a: "Press Alt+K on any iAccount screen, or click the DeltaIQ button. Your recent chats are kept so you can pick up where you left off.",
  },
];
