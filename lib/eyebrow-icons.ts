import {
  ArrowLeftRight,
  ArrowRightLeft,
  BadgeCheck,
  BookOpen,
  BookOpenCheck,
  BrainCircuit,
  Building2,
  Calculator,
  CalendarCheck,
  ChartColumn,
  CircleCheckBig,
  CircleHelp,
  Clapperboard,
  Compass,
  FileCheck2,
  Handshake,
  Heart,
  IndianRupee,
  Keyboard,
  LayoutDashboard,
  LayoutGrid,
  LibraryBig,
  Lightbulb,
  ListChecks,
  MapPin,
  MessageCircleQuestion,
  MonitorPlay,
  MousePointerClick,
  Phone,
  Plug,
  Puzzle,
  ReceiptIndianRupee,
  Rocket,
  Route,
  Scale,
  Settings2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * The icon shown in each heading pill ("eyebrow"), chosen to match its words.
 * Keys are the eyebrow text in lower case. Add a line here when you add a new
 * eyebrow; anything not listed gets the Sparkles icon.
 */
const EYEBROW_ICONS: Record<string, LucideIcon> = {
  // Product
  "the product": LayoutDashboard,
  features: LayoutGrid,
  "double entry, done for you": Scale,
  "keyboard-first": Keyboard,
  "feels familiar": Keyboard,
  "try it": MousePointerClick,
  insights: ChartColumn,
  controls: ShieldCheck,
  "works alone. better together.": Puzzle,
  integrations: Plug,
  "partners & connections": Handshake,
  partners: Handshake,
  "one flow": Workflow,
  "your month-end": CalendarCheck,
  // GST
  "gst & tds": ReceiptIndianRupee,
  "gstr-2b": FileCheck2,
  "output gst, automatically": Calculator,
  // AI
  "delta iaccount + ai": Sparkles,
  "iaccount + ai": BrainCircuit,
  "deltaiq · the ai inside delta iaccount": Sparkles,
  "meet deltaiq": Sparkles,
  "what you can ask": MessageCircleQuestion,
  "question library": LibraryBig,
  "trust first": ShieldCheck,
  "how it works": Settings2,
  "why it matters": Lightbulb,
  "from bahi-khata to ai": BookOpen,
  // Demos, films and leads
  "free demo": MonitorPlay,
  "free demo · no sign-up": MonitorPlay,
  "things to try": ListChecks,
  "from demo to your books": BookOpenCheck,
  "tour guide": Route,
  watch: Clapperboard,
  "plan finder": Compass,
  pricing: IndianRupee,
  // Moving to iAccount
  "switch to iaccount": ArrowRightLeft,
  "the move": Rocket,
  "how we get you live": Rocket,
  "with iaccount": CircleCheckBig,
  "sound familiar?": TriangleAlert,
  // Proof and company
  results: TrendingUp,
  "example result": TrendingUp,
  "before & after": ArrowLeftRight,
  proof: BadgeCheck,
  customers: Users,
  "about us": Building2,
  "what we believe": Heart,
  "how we work": Handshake,
  offices: MapPin,
  contact: Phone,
  industries: Building2,
  faq: CircleHelp,
};

export function eyebrowIcon(label: React.ReactNode): LucideIcon {
  if (typeof label !== "string") return Sparkles;
  return EYEBROW_ICONS[label.trim().toLowerCase()] ?? Sparkles;
}

/** For the check script: every label with an icon. */
export const eyebrowLabels = Object.keys(EYEBROW_ICONS);
