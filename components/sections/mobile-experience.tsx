import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  ChartLine,
  CheckCheck,
  ChevronLeft,
  Ellipsis,
  LayoutGrid,
  MessageCircle,
  Mic,
  Phone,
  Plus,
  Search,
  Smartphone,
  Sparkles,
  TriangleAlert,
  Users,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import {
  bankAccounts,
  bankTransactions,
  demoCompany,
  monthlySales,
  months,
  recentInvoices,
  topCustomers,
  totals,
} from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inr, inrShort } from "@/lib/format";

/**
 * "Mobile experience": GroNiq on a phone and the GroNiq bot on WhatsApp, drawn
 * as four phone screens. Every figure comes from the dummy company in
 * content/demo-data.ts.
 * TODO (owner): confirm what the mobile app and the WhatsApp bot do today
 * (docs/TODO-owner.md item 32), and adjust the screens and points to match.
 */

const rs = (n: number) => inr(n, { paise: false });
const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

const lateCustomers = topCustomers.filter((c) => c.overdue > 0);
const aarav = topCustomers[0];
const aaravInvoices = recentInvoices
  .filter((i) => i.customer === aarav.name)
  .map((i) => ({ ...i, total: Math.round(i.taxable * (1 + i.gstRate / 100)) }));
const aaravPayment = bankTransactions.find((t) => t.text.includes(aarav.name));

const points = [
  {
    icon: Smartphone,
    t: "Dashboard on the go",
    d: "Sales, cash, dues and GST at a glance, from the same books your accountant uses.",
  },
  { icon: Users, t: "Parties and dues", d: "Every customer's balance, past-due amount and invoices, one tap away." },
  {
    icon: MessageCircle,
    t: "Reminders on WhatsApp",
    d: "Send a payment reminder with the amount due, straight from the party's page.",
  },
  {
    icon: Sparkles,
    t: "Ask the WhatsApp bot",
    d: "Balances, dues, sales or GST: ask in English, Hindi or Gujarati and get the figure.",
  },
];

export function MobileExperience() {
  return (
    <section id="mobile" className="scroll-mt-24 overflow-hidden py-12 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Mobile experience"
          title={
            <>
              Your accounts in your pocket. <span className="text-gradient">And on WhatsApp.</span>
            </>
          }
          lead="Check sales, cash, dues and GST from your phone, or just message the GroNiq bot on WhatsApp. Same books, same numbers, wherever you are."
        />

        {/* The canvas: four phones, like the screens your team will use */}
        <div className="relative mt-12 rounded-[2.5rem] bg-[#eef3f0] px-4 py-8 sm:px-8 sm:py-10">
          <span className="absolute -top-3.5 right-8 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-500 shadow-sm">
            Dummy data
          </span>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:justify-items-center sm:gap-8 sm:overflow-visible sm:px-0 xl:grid-cols-4 xl:gap-6">
            <PhoneFrame
              label={`GroNiq app, Overview: sales this year ${inrShort(totals.salesYtd)}, to collect ${inrShort(totals.receivable)}, GST to pay ${inrShort(totals.gstPayable)}`}
            >
              <OverviewScreen />
            </PhoneFrame>
            <PhoneFrame
              label={`GroNiq app, Parties: ${totals.customers} customers, ${inrShort(totals.receivable)} to collect, ${lateCustomers.length} past due`}
            >
              <PartiesScreen />
            </PhoneFrame>
            <PhoneFrame
              label={`GroNiq app, party details for ${aarav.name}: ${rs(aarav.outstanding)} outstanding, ${rs(aarav.overdue)} past due, with a Send reminder button`}
            >
              <PartyScreen />
            </PhoneFrame>
            <PhoneFrame
              label="GroNiq bot on WhatsApp: asks for the bank balance, who owes the most, and sends a reminder in Gujarati"
              whatsapp
            >
              <WhatsAppScreen />
            </PhoneFrame>
          </div>
          <p className="mt-4 text-center text-xs text-ink-500 sm:hidden">Swipe to see all four screens</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {points.map(({ icon: Icon, t, d }) => (
            <li key={t} className="fold rounded-3xl border border-line bg-white p-4 sm:p-6">
              <p className="flex flex-col items-start gap-2.5 font-semibold text-ink-900 sm:flex-row sm:items-center sm:gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon className="size-5" aria-hidden />
                </span>
                {t}
              </p>
              <p className="mt-3 hidden text-[15px] leading-relaxed text-ink-600 sm:block">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col items-center gap-3">
          <ButtonLink href="/demo">
            See it in a live demo <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/mobile" variant="secondary">
            See the mobile app
          </ButtonLink>
          <p className="text-sm text-ink-500">Screens show dummy data for an invented company, {demoCompany.name}.</p>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- phone frame and shared bits ---------------- */

function PhoneFrame({ label, whatsapp, children }: { label: string; whatsapp?: boolean; children: React.ReactNode }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="w-[272px] shrink-0 snap-center rounded-[2.6rem] bg-white p-2.5 shadow-[0_40px_70px_-35px_rgb(4_34_43/0.5),0_0_0_1px_rgb(4_34_43/0.06)]"
    >
      <div
        className={cn(
          "relative flex h-[584px] flex-col overflow-hidden rounded-[2.1rem] text-ink-900",
          whatsapp ? "bg-[#efeae2]" : "bg-[#f5f7f4]",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function StatusBar({ light }: { light?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between px-5 pt-3 text-xs font-semibold", light && "text-white")}>
      <span>9:41</span>
      <span className="h-5 w-20 rounded-full bg-night-950" aria-hidden />
      <span className="flex items-center gap-1" aria-hidden>
        <span className={cn("h-2.5 w-4 rounded-sm border", light ? "border-white" : "border-ink-900")} />
      </span>
    </div>
  );
}

function BottomNav({ active }: { active: "Overview" | "Parties" }) {
  const items = [
    { k: "Overview", icon: LayoutGrid },
    { k: "Parties", icon: Users },
    { k: "Reports", icon: ChartLine },
    { k: "More", icon: Ellipsis },
  ] as const;
  return (
    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-night-900 p-1.5 text-white">
      {items.map(({ k, icon: Icon }) =>
        k === active ? (
          <span
            key={k}
            className="flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-2 text-xs font-semibold"
          >
            <Icon className="size-4" aria-hidden /> {k}
          </span>
        ) : (
          <span key={k} className="grid size-9 place-items-center text-white/70">
            <Icon className="size-4.5" aria-hidden />
          </span>
        ),
      )}
    </div>
  );
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl bg-white p-3.5 shadow-[0_1px_2px_rgb(4_34_43/0.06)]", className)}>{children}</div>
  );
}

/* ---------------- 1 · Overview ---------------- */

function OverviewScreen() {
  const W = 220;
  const H = 48;
  const max = Math.max(...monthlySales) * 1.1;
  const pts = monthlySales.map((v, i) => [(i * W) / (monthlySales.length - 1), H - (v / max) * H]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const bankTotal = bankAccounts.reduce((s, b) => s + b.balance, 0);
  return (
    <>
      <StatusBar />
      <div className="flex items-start justify-between px-4 pt-4">
        <div>
          <p className="text-xs text-ink-500">{demoCompany.short} · 30 Nov</p>
          <p className="text-xl font-bold tracking-tight">Overview</p>
        </div>
        <div className="flex gap-1.5">
          <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm">
            <Bell className="size-4" aria-hidden />
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
            KD
          </span>
        </div>
      </div>
      <div className="space-y-2 px-3 pt-3">
        <div className="rounded-2xl bg-linear-to-br from-brand-600 to-brand-800 p-3.5 text-white">
          <div className="flex items-center justify-between">
            <p className="text-xs text-brand-100">Sales, year to date</p>
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">Apr–Nov</span>
          </div>
          <p className="mt-1 text-2xl font-bold tracking-tight">{inrShort(totals.salesYtd)}</p>
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">
            <ArrowUpRight className="size-3.5" aria-hidden /> {totals.salesGrowthVsLastYear} vs last year
          </span>
          <svg viewBox={`0 -4 ${W} ${H + 8}`} className="mt-2 w-full" aria-hidden>
            <defs>
              <linearGradient id="mx-sales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} L${W} ${H} L0 ${H} Z`} fill="url(#mx-sales)" />
            <path d={line} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill="#f8b030" />
          </svg>
          <div className="flex justify-between text-xs text-brand-100">
            <span>{months[0]}</span>
            <span className="font-semibold text-white">{months[months.length - 1]}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <Card>
            <p className="text-xs text-ink-500">To collect</p>
            <p className="mt-0.5 text-lg font-bold tracking-tight">{inrShort(totals.receivable)}</p>
            <p className="text-xs font-medium text-rose-600">{inrShort(totals.overdue)} late</p>
          </Card>
          <Card>
            <p className="text-xs text-ink-500">GST · Nov</p>
            <p className="mt-0.5 text-lg font-bold tracking-tight">{inrShort(totals.gstPayable)}</p>
            <p className="text-xs text-ink-500">GSTR-3B</p>
          </Card>
        </div>
        <Card>
          <div className="flex items-baseline justify-between">
            <p className="text-xs text-ink-500">Cash & bank</p>
            <p className="text-base font-bold">{inrShort(bankTotal)}</p>
          </div>
          <div className="mt-2 flex h-2 overflow-hidden rounded-full" aria-hidden>
            {bankAccounts.map((b, i) => (
              <span
                key={b.name}
                className={["bg-brand-600", "bg-accent-400", "bg-brand-200"][i]}
                style={{ width: `${(b.balance / bankTotal) * 100}%` }}
              />
            ))}
          </div>
          <p className="mt-1.5 text-xs text-ink-500">{bankAccounts.length} accounts</p>
        </Card>
      </div>
      <BottomNav active="Overview" />
    </>
  );
}

/* ---------------- 2 · Parties ---------------- */

function PartiesScreen() {
  const lateShare = (totals.overdue / totals.receivable) * 100;
  return (
    <>
      <StatusBar />
      <div className="flex items-center justify-between px-4 pt-4">
        <p className="text-xl font-bold tracking-tight">Parties</p>
        <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm">
          <Plus className="size-4" aria-hidden />
        </span>
      </div>
      <div className="mx-3 mt-3 flex items-center gap-2 rounded-full bg-white px-3.5 py-2.5 text-xs text-ink-500 shadow-sm">
        <Search className="size-4" aria-hidden /> Search customer
      </div>
      <div className="grid grid-cols-[1.25fr_1fr] gap-2.5 px-3 pt-3">
        <div className="rounded-2xl bg-linear-to-br from-brand-600 to-brand-800 p-3.5 text-white">
          <p className="text-xs text-brand-100">To collect</p>
          <p className="mt-0.5 text-xl font-bold tracking-tight">{inrShort(totals.receivable)}</p>
          <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-white/20" aria-hidden>
            <span className="bg-white" style={{ width: `${100 - lateShare}%` }} />
            <span className="bg-accent-400" style={{ width: `${lateShare}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-brand-100">{lateCustomers.length} past due</p>
        </div>
        <Card>
          <p className="text-xs text-ink-500">Customers</p>
          <p className="mt-0.5 text-xl font-bold">{totals.customers}</p>
          <p className="text-xs whitespace-nowrap text-ink-500">3 branches</p>
        </Card>
      </div>
      <div className="mx-3 mt-3 flex gap-1 rounded-full bg-white p-1 text-xs font-semibold shadow-sm">
        <span className="rounded-full bg-brand-50 px-3 py-1.5 text-brand-700">All {totals.customers}</span>
        <span className="px-2.5 py-1.5 text-ink-500">Past due {lateCustomers.length}</span>
        <span className="px-2.5 py-1.5 text-ink-500">Top 5</span>
      </div>
      <div className="mx-3 mt-3 divide-y divide-line/70 rounded-2xl bg-white px-3 shadow-[0_1px_2px_rgb(4_34_43/0.06)]">
        {topCustomers.slice(0, 3).map((c) => (
          <div key={c.name} className="flex items-center gap-2.5 py-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
              {initials(c.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold">{c.name}</p>
              {c.overdue ? (
                <p className="flex items-center gap-1 text-xs font-medium text-rose-600">
                  <TriangleAlert className="size-3.5" aria-hidden /> {c.oldestDays} days late
                </p>
              ) : (
                <p className="flex items-center gap-1 text-xs text-ink-500">
                  <span className="size-1.5 rounded-full bg-brand-500" aria-hidden /> {c.branch} · on time
                </p>
              )}
            </div>
            <p className="text-right text-sm font-bold">{inrShort(c.outstanding)}</p>
          </div>
        ))}
      </div>
      <BottomNav active="Parties" />
    </>
  );
}

/* ---------------- 3 · Party details ---------------- */

function PartyScreen() {
  return (
    <>
      <StatusBar />
      <div className="flex items-center justify-between px-3 pt-3">
        <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm">
          <ChevronLeft className="size-4.5" aria-hidden />
        </span>
        <p className="text-sm font-semibold">Party details</p>
        <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm">
          <Ellipsis className="size-4" aria-hidden />
        </span>
      </div>
      <div className="px-4 pt-3">
        <p className="text-xl leading-tight font-bold tracking-tight">{aarav.name}</p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
          <span className="size-1.5 rounded-full bg-brand-500" aria-hidden /> {aarav.branch} · 60-day credit
        </p>
      </div>
      <div className="px-3 pt-3">
        <div className="rounded-2xl bg-linear-to-br from-brand-600 to-brand-800 p-3.5 text-white">
          <p className="text-xs text-brand-100">To collect</p>
          <p className="mt-0.5 text-2xl font-bold tracking-tight">{rs(aarav.outstanding)}</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <span className="rounded-xl bg-white/12 px-2.5 py-1.5">
              <span className="block text-brand-100">Past due</span>
              <strong className="text-sm text-accent-300">{inrShort(aarav.overdue)}</strong>
            </span>
            <span className="rounded-xl bg-white/12 px-2.5 py-1.5">
              <span className="block text-brand-100">Oldest bill</span>
              <strong className="text-sm">{aarav.oldestDays} days</strong>
            </span>
          </div>
        </div>
      </div>
      <div className="mx-3 mt-3 rounded-2xl bg-white px-3 py-1 shadow-[0_1px_2px_rgb(4_34_43/0.06)]">
        <div className="flex items-center justify-between py-2">
          <p className="text-sm font-semibold">Open invoices</p>
          <span className="text-xs font-semibold text-brand-700">See all</span>
        </div>
        {aaravInvoices.map((i) => (
          <div key={i.no} className="flex items-center justify-between border-t border-line/70 py-2">
            <div>
              <p className="text-sm font-medium">{i.no}</p>
              <p className="text-xs text-ink-500">{i.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold">{rs(i.total)}</p>
              <p className={cn("text-xs font-medium", i.status === "Overdue" ? "text-rose-600" : "text-amber-700")}>
                {i.status === "Overdue" ? "Past due" : "Due"}
              </p>
            </div>
          </div>
        ))}
        {aaravPayment && (
          <div className="flex items-center justify-between border-t border-line/70 py-2">
            <div>
              <p className="text-sm font-medium">Payment received</p>
              <p className="text-xs text-ink-500">{aaravPayment.date} · NEFT</p>
            </div>
            <p className="text-sm font-bold text-brand-700">{rs(aaravPayment.amount)}</p>
          </div>
        )}
      </div>
      <div className="absolute inset-x-3 bottom-3 grid grid-cols-[auto_1fr] gap-2">
        <span className="flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-3 text-sm font-semibold shadow-sm">
          <Phone className="size-4" aria-hidden /> Call
        </span>
        <span className="flex items-center justify-center gap-1.5 rounded-full bg-[#1fa855] py-3 text-sm font-semibold whitespace-nowrap text-white">
          <MessageCircle className="size-4" aria-hidden /> Send reminder
        </span>
      </div>
    </>
  );
}

/* ---------------- 4 · WhatsApp bot ---------------- */

function Bubble({ me, time, children }: { me?: boolean; time: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex", me ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-xl px-2.5 py-1.5 text-[13px] leading-snug shadow-[0_1px_0.5px_rgb(0_0_0/0.13)]",
          me ? "rounded-tr-sm bg-[#d9fdd3]" : "rounded-tl-sm bg-white",
        )}
      >
        {children}
        <span className="mt-0.5 flex items-center justify-end gap-1 text-xs text-ink-500">
          {time}
          {me && <CheckCheck className="size-3.5 text-sky-500" aria-hidden />}
        </span>
      </div>
    </div>
  );
}

function WhatsAppScreen() {
  const top3 = topCustomers.slice(0, 3);
  return (
    <>
      <div className="bg-[#008069] pb-2.5 text-white">
        <StatusBar light />
        <div className="flex items-center gap-2.5 px-3 pt-2.5">
          <ChevronLeft className="size-5" aria-hidden />
          <span className="grid size-9 place-items-center rounded-full bg-white text-sm font-black text-brand-700">
            G
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">GroNiq bot</p>
            <p className="truncate text-xs text-white/80">{demoCompany.short} · online</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-1 overflow-hidden px-2.5 pb-16">
        <Bubble me time="10:41">
          Bank balance?
        </Bubble>
        <Bubble time="10:41">
          Cash & bank: <strong>{rs(totals.cashAndBank)}</strong>
          <span className="block text-ink-700">in {bankAccounts.length} accounts, as on 30 Nov</span>
        </Bubble>
        <Bubble me time="10:42">
          Who owes us most?
        </Bubble>
        <Bubble time="10:42">
          <strong>Top 3 to collect</strong>
          {top3.map((c, i) => (
            <span key={c.name} className="block text-ink-700">
              {i + 1}. {c.name.split(" ").slice(0, 2).join(" ")} ·{" "}
              <span className={c.overdue ? "font-semibold text-rose-600" : undefined}>{inrShort(c.outstanding)}</span>
            </span>
          ))}
          <span className="block text-xs text-rose-600">Red: has a past-due bill</span>
        </Bubble>
        <Bubble me time="10:43">
          Aarav ne reminder moklo
        </Bubble>
        <Bubble time="10:43">✅ Reminder sent to Aarav Infra for {rs(aarav.overdue)}.</Bubble>
      </div>
      <div className="absolute inset-x-2 bottom-2.5 flex items-center gap-2">
        <span className="flex-1 rounded-full bg-white px-4 py-2.5 text-[13px] text-ink-500 shadow-sm">Message</span>
        <span className="grid size-10 place-items-center rounded-full bg-[#008069] text-white">
          <Mic className="size-4.5" aria-hidden />
        </span>
      </div>
    </>
  );
}
