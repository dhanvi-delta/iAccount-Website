import {
  Banknote,
  Calendar,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FilePlus,
  FileMinus,
  FileText,
  House,
  Inbox,
  Landmark,
  LogOut,
  Package,
  ReceiptIndianRupee,
  RefreshCw,
  Tag,
  Users,
  Wallet,
  Workflow,
  BookOpen,
  UserRound,
  ChartPie,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { demoCompany, totals } from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inrShort } from "@/lib/format";

/**
 * The GroNiq mobile app "Summary" screen, rebuilt from the team's Figma design
 * (indigo-to-teal header, period picker, ten figure tiles, quick access, tab bar).
 * Every figure is dummy data for the invented company in content/demo-data.ts;
 * the figures not in that file are illustrative.
 */
type Tile = { label: string; value: string; icon: LucideIcon; tint: string; ink: string };

const tiles: Tile[] = [
  {
    label: "Sales",
    value: inrShort(totals.salesYtd),
    icon: ReceiptIndianRupee,
    tint: "bg-[#fce6e6]",
    ink: "text-[#bb0808]",
  },
  {
    label: "Receivables",
    value: inrShort(totals.receivable),
    icon: Inbox,
    tint: "bg-[#d0f7f8]",
    ink: "text-[#08b5bb]",
  },
  {
    label: "Purchase",
    value: inrShort(totals.purchasesThisMonth),
    icon: Tag,
    tint: "bg-[#e7e7fc]",
    ink: "text-[#4c49d9]",
  },
  { label: "Payables", value: inrShort(totals.payable), icon: Wallet, tint: "bg-[#fdf3d4]", ink: "text-[#d5a106]" },
  { label: "Receipt", value: "₹86.4 L", icon: FileText, tint: "bg-[#eafce6]", ink: "text-[#26bb08]" },
  { label: "Payment", value: "₹74.2 L", icon: CreditCard, tint: "bg-[#fce6f8]", ink: "text-[#b808bb]" },
  { label: "Bank", value: inrShort(totals.bank), icon: Landmark, tint: "bg-[#eafce6]", ink: "text-[#26bb08]" },
  { label: "Cash", value: inrShort(totals.cash), icon: Banknote, tint: "bg-[#fce6f8]", ink: "text-[#b808bb]" },
  { label: "Credit Note", value: "₹4.2 L", icon: FileMinus, tint: "bg-[#fbeee3]", ink: "text-[#d68848]" },
  { label: "Debit Note", value: "₹2.9 L", icon: FilePlus, tint: "bg-[#e7e7fc]", ink: "text-[#4c49d9]" },
];

const quick: { label: string; icon: LucideIcon }[] = [
  { label: "Flow", icon: Workflow },
  { label: "Day Book", icon: BookOpen },
  { label: "User", icon: UserRound },
  { label: "Analytics", icon: ChartPie },
];

const tabs: { label: string; icon: LucideIcon }[] = [
  { label: "Home", icon: House },
  { label: "Receipt", icon: FileText },
  { label: "People", icon: Users },
  { label: "Box", icon: Package },
  { label: "Chart", icon: ChartColumn },
];

export function AppSummaryPhone({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={`GroNiq mobile app, Summary screen for ${demoCompany.short}: sales ${tiles[0].value}, receivables ${tiles[1].value}, purchase ${tiles[2].value}, payables ${tiles[3].value}, plus receipts, payments, bank, cash, credit and debit notes`}
      className={cn(
        "mx-auto w-full max-w-[340px] rounded-[2.8rem] bg-white p-2.5 shadow-[0_50px_90px_-40px_rgb(76_73_217/0.55),0_0_0_1px_rgb(4_34_43/0.08)]",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[2.3rem] bg-[#f8fafc] pb-20 text-[#1c1b1f]">
        {/* Header */}
        <div className="rounded-b-[2.5rem] bg-linear-to-br from-[#4c49d9] to-[#08b5bb] px-5 pt-3 pb-16 text-white">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>9:41</span>
            <span className="h-5 w-20 rounded-full bg-black/80" aria-hidden />
            <span className="h-2.5 w-4 rounded-sm border border-white" aria-hidden />
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full border-2 border-white bg-white/25 text-sm font-bold">
                GQ
              </span>
              <div>
                <p className="text-base font-bold">GroNiq</p>
                <p className="text-sm text-white/90">Admin Login</p>
              </div>
            </div>
            <div className="flex gap-2.5">
              {[RefreshCw, LogOut].map((I, k) => (
                <span key={k} className="grid size-11 place-items-center rounded-full bg-white/25">
                  <I className="size-5" aria-hidden />
                </span>
              ))}
            </div>
          </div>
        </div>
        {/* Period */}
        <div className="relative z-10 mx-4 -mt-9 flex items-center justify-between rounded-full bg-white px-4 py-3 shadow-[0_8px_24px_-10px_rgb(76_73_217/0.4)]">
          <ChevronLeft className="size-4 text-ink-700" aria-hidden />
          <span className="flex items-center gap-2 text-sm font-semibold text-[#4c49d9]">
            <Calendar className="size-4" aria-hidden /> 01 Apr 26 - 30 Nov 26
          </span>
          <ChevronRight className="size-4 text-ink-700" aria-hidden />
        </div>
        {/* Figures */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 px-4">
          {tiles.map(({ label, value, icon: Icon, tint, ink }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-xl bg-white p-2.5 shadow-[0_1px_3px_rgb(4_34_43/0.07)]"
            >
              <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg", tint, ink)}>
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] leading-tight text-[#49454f]">{label}</span>
                <span className={cn("block text-[15px] font-bold", ink)}>{value}</span>
              </span>
            </div>
          ))}
        </div>
        {/* Cards + quick access */}
        <div className="mt-5 flex items-center justify-between px-4 text-sm">
          <span className="font-semibold text-[#727272]">Credit Note</span>
          <span className="font-semibold text-[#4c49d9]">View All</span>
        </div>
        <div className="no-scrollbar mt-2 flex gap-2.5 overflow-hidden px-4">
          <div className="flex h-24 w-40 shrink-0 flex-col justify-between rounded-xl bg-linear-to-br from-[#26bb08] to-[#d7f8d0] p-3 text-sm font-medium text-white">
            <span className="grid size-6 place-items-center rounded-full bg-white/70 text-[#26bb08]">
              <FileText className="size-3.5" aria-hidden />
            </span>
            PO Approval
          </div>
          <div className="flex h-24 w-40 shrink-0 flex-col justify-between rounded-xl bg-linear-to-br from-[#d5a106] to-[#f6e7b6] p-3 text-sm font-medium text-white">
            <span className="grid size-6 place-items-center rounded-full bg-white/70 text-[#d5a106]">
              <FileText className="size-3.5" aria-hidden />
            </span>
            PO Approval
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between px-4 text-sm">
          <span className="font-semibold text-[#727272]">Quick Access</span>
          <span className="font-semibold text-[#4c49d9]">View All</span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1 px-3">
          {quick.map(({ label, icon: Icon }) => (
            <span key={label} className="flex flex-col items-center gap-1 text-xs text-[#727272]">
              <span className="grid size-12 place-items-center rounded-full bg-white text-[#4c49d9] shadow-sm">
                <Icon className="size-5" aria-hidden />
              </span>
              {label}
            </span>
          ))}
        </div>
        {/* Tab bar */}
        <div className="absolute inset-x-3 bottom-3 flex justify-between rounded-2xl bg-white px-3 py-2 shadow-[0_6px_24px_-8px_rgb(4_34_43/0.35)]">
          {tabs.map(({ label, icon: Icon }, i) => (
            <span
              key={label}
              className={cn(
                "flex w-14 flex-col items-center gap-0.5 text-xs",
                i === 0 ? "font-semibold text-[#4c49d9]" : "text-[#8e8e93]",
              )}
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
