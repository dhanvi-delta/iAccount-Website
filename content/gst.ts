/**
 * Copy for the home page's GST section. No figures and no invented supplier names:
 * it explains how GSTR-2B matching works and what GroNiq covers.
 * The outcome names (Matched, Amount differs, Missing in books, Missing in 2B) are the
 * ones the product's reconciliation uses.
 */

export const gstr2bSteps = [
  {
    id: "download",
    title: "Download",
    text: "Get your GSTR-2B JSON from the GST portal. It is the list of bills your suppliers have filed.",
  },
  {
    id: "upload",
    title: "Upload",
    text: "Drop it into GroNiq. Nothing to re-type and no spreadsheet to build.",
  },
  {
    id: "match",
    title: "Match",
    text: "GroNiq checks every supplier invoice against your purchase bills and sorts the result for you.",
  },
] as const;

export const gstr2bOutcomes = [
  {
    id: "matched",
    label: "Matched",
    tone: "teal",
    meaning: "The supplier filed it and your books agree.",
    action: "Claim the credit.",
  },
  {
    id: "differs",
    label: "Amount differs",
    tone: "amber",
    meaning: "Both sides have the bill, but the amounts are not the same.",
    action: "Check the bill, then correct it or ask the supplier.",
  },
  {
    id: "missing-books",
    label: "Missing in books",
    tone: "rose",
    meaning: "The supplier filed a bill you have not entered.",
    action: "Enter it, or ask about it.",
  },
  {
    id: "missing-2b",
    label: "Missing in 2B",
    tone: "violet",
    meaning: "You booked a bill the supplier has not filed.",
    action: "Ask the supplier to file before you claim.",
  },
] as const;

export const gstCoverage = [
  {
    id: "returns",
    title: "GSTR-1 & GSTR-3B",
    text: "Built from posted sales and purchase vouchers, for the GSTIN and month you pick.",
  },
  {
    id: "eway",
    title: "E-way bill details",
    text: "Captured on the sales invoice, with a count of invoices still pending.",
  },
  {
    id: "tds",
    title: "TDS reports",
    text: "TDS Report and TDS on Earlier Bills, ready for your returns.",
  },
  {
    id: "rcm",
    title: "RCM register",
    text: "Reverse-charge purchases in their own register.",
  },
  {
    id: "msme",
    title: "MSME supplier payments",
    text: "See what is due to MSME suppliers, and the payment cycle for every vendor.",
  },
] as const;
