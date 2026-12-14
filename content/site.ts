/**
 * Company facts, taken from deltainfosoft.com (Dec 2026).
 * Edit here; every page reads from this file.
 */
export const site = {
  name: "iAccount",
  fullName: "Delta iAccount",
  company: "Delta Infosoft Pvt. Ltd.",
  tagline: "Your accounts. Now with answers.",
  description:
    "iAccount is Delta Infosoft's GST-ready accounting software for Indian businesses, with DeltaIQ, a built-in AI assistant that reads your live books and answers in plain words, with a link to the report behind every number.",
  // TODO (owner): confirm the production domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://iaccount.deltainfosoft.com",
  // TODO (owner): customer sign-in URL. The header hides "Sign in" while this is null.
  signInUrl: null as string | null,
  deltaUrl: "https://www.deltainfosoft.com",
  founded: 2010,
  phone: "+91 79 4037 1010",
  phoneHref: "tel:+917940371010",
  email: "info@deltainfosoft.com",
  whatsapp: "+91 84012 81010",
  whatsappHref:
    "https://wa.me/918401281010?text=Hello%20Delta%20Infosoft%2C%20I%20would%20like%20a%20demo%20of%20iAccount.",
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
  // TODO (owner): confirm permission to show each client name on the iAccount site.
  clients: [
    "Waterman Industries",
    "Duke Plasto Technique",
    "Desire Energy Solutions",
    "Rotodel Pumps",
    "Grundfos",
    "L&T",
  ],
} as const;

export const testimonials = [
  {
    quote:
      "Delta Infosoft transformed our pump manufacturing workflow. Material shortages are flagged early, and our dispatch reliability jumped dramatically.",
    name: "Duke Plasto Leadership",
    role: "Manufacturing client, Gujarat",
    initials: "DP",
  },
  {
    quote:
      "Managing 3,000+ models across design, PPC, quality, stores, and service in one browser-based ERP gave our management live clarity.",
    name: "Waterman Operations Team",
    role: "Pump manufacturer, Ahmedabad",
    initials: "WI",
  },
  {
    quote:
      "The biggest advantage with Delta is their local Ahmedabad team. Support and new report customisations happen quickly without endless delays.",
    name: "Gaurav Gupta",
    role: "Managing Director, Desire Energy Solutions",
    initials: "GG",
  },
] as const;

export const results = [
  {
    client: "iAccount Financial Suite",
    before: "Slow month-end closing across spreadsheets",
    after: "50% faster month-end closing with live GST reports",
    highlight: true,
  },
  {
    client: "Duke Plasto Technique (iERP)",
    before: "60% on-time delivery & manual BOM tracking",
    after: "98% on-time delivery & 35% less production downtime",
  },
  {
    client: "Waterman Industries (iERP)",
    before: "3,000+ pump models managed on disconnected tools",
    after: "72+ components per product synced across every department",
  },
  {
    client: "MyTime HR & Payroll",
    before: "Manual attendance registers & delayed salaries",
    after: "99.9% payroll accuracy & 40% less HR admin time",
  },
] as const;
