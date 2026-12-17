import {
  ArrowRight,
  Banknote,
  Calendar,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileMinus,
  FilePlus,
  FileText,
  House,
  Inbox,
  Landmark,
  LogOut,
  Package,
  ReceiptIndianRupee,
  RefreshCw,
  Search,
  Tag,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Mark } from "@/components/ui/logo";
import {
  bankAccounts,
  bankTransactions,
  demoCompany,
  monthlySales,
  months,
  profitBridge,
  totals,
} from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inr, inrShort } from "@/lib/format";

/**
 * GroNiq mobile app screens, rebuilt in code from the team's Figma designs
 * (indigo-to-teal header, period pill, white cards, tab bar). Every figure is
 * dummy data for the invented company in content/demo-data.ts; the few
 * figures that are not in that file are illustrative.
 * TODO (owner): confirm these match the app that ships.
 */
export const APP_W = 340;
export const APP_H = 760;

const rs = (n: number) => inr(Math.abs(n), { paise: false });
const GRAD = "bg-linear-to-br from-[#4c49d9] to-[#08b5bb]";

export type ScreenKey = "summary" | "sales" | "receipt" | "bank" | "profit" | "signin";
export const screenNames: Record<ScreenKey, string> = {
  summary: "Summary",
  sales: "Sales by month",
  receipt: "Receipts",
  bank: "Bank",
  profit: "Profit & Loss",
  signin: "Sign in",
};

/** The phone body, fixed at 340 × 760 so screens line up and can be scaled. */
export function AppPhone({ screen, label, className }: { screen: ScreenKey; label?: string; className?: string }) {
  const body = {
    summary: <Summary />,
    sales: <Sales />,
    receipt: <Receipt />,
    bank: <Bank />,
    profit: <Profit />,
    signin: <SignIn />,
  }[screen];
  return (
    <div
      role="img"
      aria-label={label ?? `GroNiq mobile app, ${screenNames[screen]} screen, dummy data for ${demoCompany.short}`}
      className={cn(
        "rounded-[2.8rem] bg-white p-2.5 shadow-[0_50px_90px_-40px_rgb(76_73_217/0.55),0_0_0_1px_rgb(4_34_43/0.08)]",
        className,
      )}
      style={{ width: APP_W + 20 }}
    >
      <div className="relative overflow-hidden rounded-[2.3rem] bg-[#f8fafc] text-[#1c1b1f]" style={{ height: APP_H }}>
        {body}
      </div>
    </div>
  );
}

/** Scales a phone down for the row on the home page, keeping its layout box right. */
export function ScaledPhone({ scale, children }: { scale: number; children: React.ReactNode }) {
  return (
    <div className="shrink-0" style={{ width: (APP_W + 20) * scale, height: (APP_H + 20) * scale }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: APP_W + 20 }}>{children}</div>
    </div>
  );
}

/* ---------------- shared parts ---------------- */

function StatusBar({ light }: { light?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between px-5 pt-3 text-xs font-semibold", light && "text-white")}>
      <span>9:41</span>
      <span className="h-5 w-20 rounded-full bg-black/80" aria-hidden />
      <span className={cn("h-2.5 w-4 rounded-sm border", light ? "border-white" : "border-ink-900")} aria-hidden />
    </div>
  );
}

function Header({ title, sub, home }: { title: string; sub: string; home?: boolean }) {
  return (
    <div className={cn("rounded-b-[2.5rem] px-5 pt-3 pb-14 text-white", GRAD)}>
      <StatusBar light />
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {home ? (
            <span className="grid size-12 place-items-center rounded-full border-2 border-white bg-white/25 text-sm font-bold">
              GQ
            </span>
          ) : (
            <span className="grid size-11 place-items-center rounded-full bg-white/25">
              <ChevronLeft className="size-5" aria-hidden />
            </span>
          )}
          <div>
            <p className="text-base font-bold">{title}</p>
            <p className="text-sm text-white/90">{sub}</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          {(home ? [RefreshCw, LogOut] : [FileText, Search]).map((I, k) => (
            <span key={k} className="grid size-11 place-items-center rounded-full bg-white/25">
              <I className="size-5" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Period() {
  return (
    <div className="relative z-10 mx-4 -mt-8 flex items-center justify-between rounded-full bg-white px-4 py-3 shadow-[0_8px_24px_-10px_rgb(76_73_217/0.4)]">
      <ChevronLeft className="size-4 text-ink-700" aria-hidden />
      <span className="flex items-center gap-2 text-sm font-semibold text-[#4c49d9]">
        <Calendar className="size-4" aria-hidden /> 01 Apr 26 - 30 Nov 26
      </span>
      <ChevronRight className="size-4 text-ink-700" aria-hidden />
    </div>
  );
}

const tabs: { label: string; icon: LucideIcon }[] = [
  { label: "Home", icon: House },
  { label: "Receipt", icon: FileText },
  { label: "People", icon: Users },
  { label: "Box", icon: Package },
  { label: "Chart", icon: ChartColumn },
];

function TabBar({ active }: { active: string }) {
  return (
    <div className="absolute inset-x-3 bottom-3 flex justify-between rounded-2xl bg-white px-3 py-2 shadow-[0_6px_24px_-8px_rgb(4_34_43/0.35)]">
      {tabs.map(({ label, icon: Icon }) => (
        <span
          key={label}
          className={cn(
            "flex w-14 flex-col items-center gap-0.5 text-xs",
            label === active ? "font-semibold text-[#4c49d9]" : "text-[#8e8e93]",
          )}
        >
          <Icon className="size-5" aria-hidden />
          {label}
        </span>
      ))}
    </div>
  );
}

function Total({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
      <p className="text-sm text-[#727272]">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 flex items-center gap-2 text-xs text-[#727272]">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#eafce6] px-2 py-0.5 font-semibold text-[#26bb08]">
          <TrendingUp className="size-3" aria-hidden /> 15%
        </span>
        {note}
      </p>
    </div>
  );
}

function Pills({ items, active }: { items: string[]; active: string }) {
  return (
    <div className="mt-4 flex gap-2 px-4 text-xs font-semibold">
      {items.map((p) => (
        <span
          key={p}
          className={cn(
            "rounded-full px-3.5 py-1.5",
            p === active ? "bg-[#4c49d9] text-white" : "border border-line bg-white text-[#727272]",
          )}
        >
          {p}
        </span>
      ))}
    </div>
  );
}

/* ---------------- screens ---------------- */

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

function Summary() {
  return (
    <>
      <Header title="GroNiq" sub="Admin Login" home />
      <Period />
      <div className="mt-4 grid grid-cols-2 gap-2.5 px-4">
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
      <div className="mt-4 flex items-center justify-between px-4 text-sm">
        <span className="font-semibold text-[#727272]">Quick Access</span>
        <span className="font-semibold text-[#4c49d9]">View All</span>
      </div>
      <div className="mt-2 flex gap-2.5 px-4">
        <div className="flex h-20 w-40 shrink-0 flex-col justify-between rounded-xl bg-linear-to-br from-[#26bb08] to-[#d7f8d0] p-3 text-sm font-medium text-white">
          <ArrowRight className="size-4" aria-hidden /> PO Approval
        </div>
        <div className="flex h-20 w-40 shrink-0 flex-col justify-between rounded-xl bg-linear-to-br from-[#d5a106] to-[#f6e7b6] p-3 text-sm font-medium text-white">
          <ArrowRight className="size-4" aria-hidden /> GRN View
        </div>
      </div>
      <TabBar active="Home" />
    </>
  );
}

function Sales() {
  const max = Math.max(...monthlySales);
  return (
    <>
      <Header title="Sales" sub="Track your sales" />
      <Period />
      <Total label="Total Gross Amount" value={inrShort(totals.salesYtd)} note="vs last year" />
      <div className="mx-4 mt-3 rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
        <p className="text-sm font-semibold text-[#727272]">Month by month (₹ lakh)</p>
        <div className="mt-3 flex h-24 items-end gap-2">
          {monthlySales.map((v, i) => (
            <span key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span
                className={cn(
                  "w-full flex-none rounded-t-md",
                  i === monthlySales.length - 1 ? "bg-[#d68848]" : "bg-[#e4ad7f]/70",
                )}
                style={{ height: `${(v / max) * 70}%` }}
              />
              <span className="text-xs text-[#8e8e93]">{months[i]}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mx-4 mt-3 divide-y divide-line/70 rounded-2xl bg-white px-4 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
        {[...monthlySales]
          .reverse()
          .slice(0, 4)
          .map((v, k) => (
            <div key={k} className="flex items-center justify-between py-3 text-sm">
              <span>{months[monthlySales.length - 1 - k]}-2026</span>
              <span className="font-bold text-[#4c49d9]">₹{v.toFixed(2)} L</span>
            </div>
          ))}
      </div>
      <TabBar active="Chart" />
    </>
  );
}

function Receipt() {
  const rows = bankTransactions.filter((t) => t.amount > 0);
  return (
    <>
      <Header title="Receipt" sub="Track all your receipts" />
      <Period />
      <Total label="Total Receipts" value="₹86.4 L" note="this period" />
      <Pills items={["Month", "Bill", "Ledger"]} active="Bill" />
      <div className="mx-4 mt-3 divide-y divide-line/70 rounded-2xl bg-white px-4 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
        {rows.map((t) => (
          <div key={t.text} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{t.text.replace(/^(NEFT|UPI|Cheque) from /, "")}</p>
              <p className="text-xs text-[#8e8e93]">
                {t.date} · {t.account}
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-[#26bb08]">{rs(t.amount)}</span>
          </div>
        ))}
      </div>
      <TabBar active="Receipt" />
    </>
  );
}

function Bank() {
  return (
    <>
      <Header title="Bank" sub="Your bank accounts" />
      <Period />
      <Total label="Total in bank and cash" value={rs(totals.cashAndBank)} note="3 accounts" />
      <div className="mx-4 mt-3 space-y-2.5">
        {bankAccounts.map((b) => (
          <div
            key={b.name}
            className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-[0_1px_3px_rgb(4_34_43/0.07)]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#e7e7fc] text-[#4c49d9]">
              {b.kind === "cash" ? (
                <Banknote className="size-5" aria-hidden />
              ) : (
                <Landmark className="size-5" aria-hidden />
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{b.name.split(" · ")[0]}</span>
              <span className="block text-xs text-[#8e8e93]">{b.name.split(" · ")[1] ?? "On hand"}</span>
            </span>
            <span className="text-sm font-bold text-[#26bb08]">{inrShort(b.balance)}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 px-4 text-sm font-semibold text-[#727272]">Recent entries</p>
      <div className="mx-4 mt-2 divide-y divide-line/70 rounded-2xl bg-white px-4 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
        {bankTransactions.slice(0, 3).map((t) => (
          <div key={t.text} className="flex items-center justify-between gap-3 py-2.5">
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-medium">{t.text}</span>
              <span className="block text-xs text-[#8e8e93]">
                {t.date} · {t.account}
              </span>
            </span>
            <span className={cn("shrink-0 text-[13px] font-bold", t.amount > 0 ? "text-[#26bb08]" : "text-[#bb0808]")}>
              {rs(t.amount)}
            </span>
          </div>
        ))}
      </div>
      <TabBar active="Box" />
    </>
  );
}

function Profit() {
  const get = (l: string) => profitBridge.find((p) => p.label === l)!.value;
  const lakh = (v: number) => `₹${Math.abs(v).toFixed(1)} L`;
  return (
    <>
      <Header title="Profit & Loss" sub="Your profit and loss" />
      <Period />
      <div className="mx-4 mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          ["Revenue", get("Sales"), "text-[#4c49d9]"],
          ["Gross profit", get("Gross profit"), "text-[#26bb08]"],
          ["Net profit", get("Net profit"), "text-[#d5a106]"],
        ].map(([l, v, c]) => (
          <div key={l as string} className="rounded-xl bg-white p-2.5 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
            <p className="text-xs text-[#727272]">{l}</p>
            <p className={cn("mt-0.5 text-sm font-bold", c as string)}>{lakh(v as number)}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 px-4 text-sm font-semibold text-[#727272]">Detailed breakdown</p>
      <div className="mx-4 mt-2 divide-y divide-line/70 rounded-2xl bg-white px-4 shadow-[0_1px_3px_rgb(4_34_43/0.07)]">
        {profitBridge
          .filter((p) => p.kind === "minus" || p.label === "Sales")
          .map((p) => (
            <div key={p.label} className="flex items-center justify-between py-2.5 text-sm">
              <span>{p.label === "Sales" ? "Sales account (+)" : `${p.label} (-)`}</span>
              <span className={cn("font-bold", p.value > 0 ? "text-[#26bb08]" : "text-[#bb0808]")}>
                {lakh(p.value)}
              </span>
            </div>
          ))}
      </div>
      <div className="mx-4 mt-3 flex items-center justify-between rounded-xl bg-[#eafce6] px-4 py-3 text-sm font-semibold">
        <span>Net Profit</span>
        <span className="text-[#26bb08]">{lakh(get("Net profit"))}</span>
      </div>
      <TabBar active="Chart" />
    </>
  );
}

function SignIn() {
  return (
    <div className={cn("h-full", GRAD)}>
      <StatusBar light />
      <p className="mt-8 text-center text-xl font-semibold text-white">Welcome Back</p>
      <p className="text-center text-sm text-white/90">Sign In</p>
      <div className="mx-auto mt-6 grid size-28 place-items-center rounded-3xl bg-white shadow-lg">
        <span className="flex flex-col items-center">
          <Mark className="h-14 w-auto" sizes="56px" />
          <span className="mt-1 text-base font-bold text-[#08b5bb]">GroNiq</span>
        </span>
      </div>
      <div className="mx-5 mt-7 rounded-3xl bg-white p-5 text-[#1c1b1f] shadow-xl">
        <p className="border-b border-line pb-2 text-sm">(+91) India</p>
        <p className="mt-4 border-b border-line pb-2 text-sm text-[#8e8e93]">Enter your mobile number</p>
        <p className="mt-8 text-center text-sm text-[#49454f]">We will send you one time password (OTP)</p>
        <span className="mx-auto mt-5 grid size-14 place-items-center rounded-full bg-[#4c49d9] text-white">
          <ArrowRight className="size-6" aria-hidden />
        </span>
        <p className="mt-6 text-center text-xs text-[#8e8e93]">Powered by Delta Infosoft</p>
      </div>
      <p className="mt-4 text-center text-xs text-white/80">App Version 1.0.5</p>
    </div>
  );
}
