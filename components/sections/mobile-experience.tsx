import {
  ArrowRight,
  Bell,
  CalendarRange,
  ChevronLeft,
  CheckCheck,
  Mic,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { AppPhone, APP_H, APP_W, ScaledPhone } from "@/components/sections/app-screens";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { bankAccounts, demoCompany, topCustomers, totals } from "@/content/demo-data";
import { cn } from "@/lib/cn";
import { inr, inrShort } from "@/lib/format";

/**
 * "Mobile experience": the GroNiq app (screens rebuilt from the team's Figma
 * design, see app-screens.tsx) and the GroNiq bot on WhatsApp. Every figure is
 * dummy data for the invented company in content/demo-data.ts.
 * TODO (owner): confirm what the app and the WhatsApp bot do today
 * (docs/TODO-owner.md item 32).
 */
const rs = (n: number) => inr(n, { paise: false });
const aarav = topCustomers[0];

const points = [
  {
    icon: Smartphone,
    t: "Dashboard on the go",
    d: "Sales, receivables, purchase, payables, bank and cash for any period.",
  },
  {
    icon: CalendarRange,
    t: "Every report, one tap",
    d: "Sales by month, receipts, bank and profit & loss, from the same books.",
  },
  {
    icon: Bell,
    t: "Approvals in your pocket",
    d: "Approve purchase orders and payments with the same four-level control.",
  },
  { icon: Sparkles, t: "Ask the WhatsApp bot", d: "Balances, dues, sales or GST: ask in English, Hindi or Gujarati." },
];

export function MobileExperience() {
  const SCALE = 0.8;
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
          lead="Check sales, cash, dues and GST from the GroNiq app, or just message the GroNiq bot on WhatsApp. Same books, same numbers, wherever you are."
        />
        <div className="relative mt-12 rounded-[2.5rem] bg-linear-to-b from-[#eef0fb] to-[#e9f6f6] px-4 py-10 sm:px-8">
          <span className="absolute -top-3.5 right-8 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink-500 shadow-sm">
            Dummy data
          </span>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:justify-items-center sm:gap-8 sm:overflow-visible sm:px-0 xl:flex xl:justify-center xl:gap-5">
            {(["summary", "sales", "bank"] as const).map((k) => (
              <div key={k} className="snap-center">
                <ScaledPhone scale={SCALE}>
                  <AppPhone screen={k} />
                </ScaledPhone>
              </div>
            ))}
            <div className="snap-center">
              <ScaledPhone scale={SCALE}>
                <WhatsAppPhone />
              </ScaledPhone>
            </div>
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
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/demo">
              See it in a live demo <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/mobile" variant="secondary">
              See every app screen
            </ButtonLink>
          </div>
          <p className="text-sm text-ink-500">Screens show dummy data for an invented company, {demoCompany.name}.</p>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- the GroNiq bot on WhatsApp ---------------- */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 text-xs font-semibold text-white">
      <span>9:41</span>
      <span className="h-5 w-20 rounded-full bg-black/80" aria-hidden />
      <span className="h-2.5 w-4 rounded-sm border border-white" aria-hidden />
    </div>
  );
}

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
        <StatusBar />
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

export function WhatsAppPhone({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="GroNiq bot on WhatsApp: asks for the bank balance, who owes the most, and sends a reminder in Gujarati"
      className={cn(
        "rounded-[2.8rem] bg-white p-2.5 shadow-[0_50px_90px_-40px_rgb(4_34_43/0.5),0_0_0_1px_rgb(4_34_43/0.08)]",
        className,
      )}
      style={{ width: APP_W + 20 }}
    >
      <div
        className="relative flex flex-col overflow-hidden rounded-[2.3rem] bg-[#efeae2] text-ink-900"
        style={{ height: APP_H }}
      >
        <WhatsAppScreen />
      </div>
    </div>
  );
}
