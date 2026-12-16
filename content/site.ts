/**
 * Company facts, taken from deltainfosoft.com (Dec 2026).
 * Edit here; every page reads from this file.
 */
export const site = {
  name: "GroNiq",
  fullName: "GroNiq · Accounts + AI",
  /** The AI assistant inside GroNiq. TODO (owner): confirm the name (the product earlier called it GroNiq AI). */
  aiName: "GroNiq AI",
  domain: "groniq.ai",
  company: "Delta Infosoft Pvt. Ltd.",
  tagline: "Accounts + AI. Built to help you grow.",
  description:
    "GroNiq is GST-ready accounting software for Indian businesses with AI built in. Ask your books in plain words and get the figure, a chart and the report behind it.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://groniq.ai",
  // TODO (owner): customer sign-in URL. The header hides "Sign in" while this is null.
  signInUrl: null as string | null,
  deltaUrl: "https://www.deltainfosoft.com",
  founded: 2010,
  phone: "+91 79 4037 1010",
  phoneHref: "tel:+917940371010",
  email: "info@deltainfosoft.com",
  whatsapp: "+91 84012 81010",
  whatsappHref:
    "https://wa.me/918401281010?text=Hello%20Delta%20Infosoft%2C%20I%20would%20like%20a%20demo%20of%20GroNiq.",
  stats: [
    { value: 400, suffix: "+", label: "Projects delivered" },
    { value: 250, suffix: "+", label: "Businesses served" },
    { value: 15, suffix: "+", label: "Years in Indian workflows" },
    { value: 98, suffix: "%", label: "Client retention" },
  ],
  offices: [
    {
      city: "Ahmedabad",
      label: "Headquarters",
      address: "A-701, Safal Profitaire, Opp. Ramada Hotel, Corporate Road, Satellite, Ahmedabad, Gujarat 380015",
    },
    {
      city: "Palanpur",
      label: "Office",
      address:
        "Corporate House, 18, Ahmedabad–Palanpur Hwy, opp. Radhe Krishna Party Plot, Laxmipura, Palanpur, Gujarat 385001",
    },
    {
      city: "Jaipur",
      label: "Branch",
      address: "3rd Floor, Mahima Trinity Mall, Swej Farm Rd, Radha Vihar, Govindpuri, Jaipur, Rajasthan 302019",
    },
  ],
  social: [
    { label: "LinkedIn", href: "https://in.linkedin.com/company/delta-infosoft-pvt-ltd" },
    { label: "YouTube", href: "https://www.youtube.com/@deltainfosoft7175" },
    { label: "Facebook", href: "https://www.facebook.com/deltainfosofterp/" },
    { label: "Instagram", href: "https://www.instagram.com/delta_infosoft/" },
    { label: "X", href: "https://x.com/delta_infosoft" },
  ],
  partners: [
    { name: "ClearTax", role: "GST & e-invoice filing partner" },
    { name: "Zoho", role: "Implementation partner" },
    { name: "Odoo", role: "Implementation partner" },
    { name: "DoubleTick", role: "WhatsApp partner" },
  ],
  /** Kinds of business GroNiq is built for. No real client names: the site shows dummy data only. */
  builtFor: [
    "Pump makers",
    "Engineering works",
    "EPC contractors",
    "Traders & distributors",
    "Cold storage",
    "Solar EPC",
    "Fabricators",
    "Agro processors",
    "Schools & campuses",
    "Multi-branch businesses",
  ],
} as const;

/**
 * ILLUSTRATIVE stories. Invented roles and businesses, no real people or
 * clients: the site shows dummy data only. Replace with real stories only with
 * each client's written permission (see docs/TODO-owner.md).
 */
export const stories = [
  {
    quote:
      "Month-end used to mean late nights matching ledgers from three branches. Now the trial balance is live, and the branch view is one filter away.",
    role: "Accounts head",
    business: "Pump manufacturer with 3 branches",
    initials: "AH",
  },
  {
    quote:
      "Before my morning call I ask GroNiq AI who owes us money. I get the list, the past-due amount and the report behind it.",
    role: "Owner",
    business: "Trading & distribution firm",
    initials: "OW",
  },
  {
    quote: "GSTR-2B matching shows the bills that differ before we claim credit, not after a notice arrives.",
    role: "Tax consultant",
    business: "Engineering works",
    initials: "TC",
  },
] as const;

/**
 * ILLUSTRATIVE results for the dummy company in content/demo-data.ts
 * (Kesar Demo Industries). Not measured at a real customer.
 */
export const exampleResults = [
  {
    area: "Month-end close",
    before: "6 working days, with figures pulled from four spreadsheets",
    after: "3 working days, with GST reports live all month",
    highlight: true,
  },
  {
    area: "GSTR-2B check",
    before: "Half a day matching supplier bills by hand",
    after: "44 bills checked in minutes: 38 match, 3 differ, 3 missing",
  },
  {
    area: "Collections",
    before: "Overdue list made by hand every Friday",
    after: "GroNiq AI names the 4 customers holding ₹12.49 lakh past due, any time",
  },
  {
    area: "Owner questions",
    before: "Seven clicks across three reports",
    after: "One question, answered in seconds with the report link",
  },
] as const;
