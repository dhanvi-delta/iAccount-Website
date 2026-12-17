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
  "inside groniq": LayoutGrid,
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
  "groniq · accounts + ai": Sparkles,
  "groniq + ai": BrainCircuit,
  "groniq ai · the ai inside groniq": Sparkles,
  "meet groniq ai": Sparkles,
  "what you can ask": MessageCircleQuestion,
  "question library": LibraryBig,
  "trust first": ShieldCheck,
  "how it works": Settings2,
  "why it matters": Lightbulb,
  "from bahi-khata to ai": BookOpen,
  // Demos, films and leads
  "sample demo": MonitorPlay,
  "sample demo · no sign-up": MonitorPlay,
  "live demo": CalendarCheck,
  "things to try": ListChecks,
  "from demo to your books": BookOpenCheck,
  "tour guide": Route,
  watch: Clapperboard,
  "plan finder": Compass,
  pricing: IndianRupee,
  // Moving to GroNiq
  "switch to groniq": ArrowRightLeft,
  "switch from tally or excel": ArrowRightLeft,
  "the move": Rocket,
  "how we get you live": Rocket,
  "with groniq": CircleCheckBig,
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
