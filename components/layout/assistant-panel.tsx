"use client";

import {
  ArrowUp,
  CalendarCheck,
  Check,
  FileText,
  MessageCircle,
  Mic,
  MonitorPlay,
  Plus,
  SquarePen,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnswerCard } from "@/components/signature/deltaiq-chat";
import type { IQAnswer } from "@/content/deltaiq";
import { site } from "@/content/site";
import { pageContext, routeQuestion, startSuggestions } from "@/lib/assistant/answer";
import type { KBEntry, KBLink } from "@/lib/assistant/knowledge";
import { cn } from "@/lib/cn";
import { resolveAnswer } from "@/lib/deltaiq/client";
import { useReducedMotion } from "@/lib/reduced-motion";

/**
 * The GroNiq AI website assistant: a panel docked on the right, like a
 * browser's AI side panel. It does not cover or blur the page: on large
 * screens the page makes room for it, and everything stays usable.
 * It answers questions about GroNiq from the site's own content, and
 * questions about the demo company's books with the GroNiq AI engine.
 */

type Msg =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "site"; entry: KBEntry; related: KBEntry[] }
  | { id: number; role: "books"; answer: IQAnswer }
  | { id: number; role: "unknown"; text: string };

let nextId = 1;

export function AssistantPanel({
  open,
  onClose,
  question,
}: {
  open: boolean;
  onClose: () => void;
  question: { text: string; n: number } | null;
}) {
  const pathname = usePathname() ?? "/";
  const ctx = pageContext(pathname);
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [thinking, setThinking] = useState(false);
  const [draft, setDraft] = useState("");
  const [usePage, setUsePage] = useState(true);
  const [notice, setNotice] = useState(true);
  const [menu, setMenu] = useState(false);
  const [voiceTip, setVoiceTip] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const seq = useRef(0);

  const ask = useCallback(
    async (raw: string) => {
      const text = raw.trim().slice(0, 300);
      if (!text) return;
      const my = ++seq.current;
      setDraft("");
      setMenu(false);
      setMessages((m) => [...m, { id: nextId++, role: "user", text }]);
      setThinking(true);
      const route = routeQuestion(text, usePage ? ctx.topic : null);
      let reply: Msg;
      if (route.kind === "books") {
        reply = { id: nextId++, role: "books", answer: await resolveAnswer(text) };
      } else {
        await new Promise((r) => setTimeout(r, reduce ? 0 : 450));
        reply =
          route.kind === "site"
            ? { id: nextId++, role: "site", entry: route.entry, related: route.related }
            : {
                id: nextId++,
                role: "unknown",
                text: "I don't have that on this website, so I won't guess. I can tell you about GroNiq's features, GST, GroNiq AI, pricing, industries, moving from Tally, the sample demo or how to reach Delta. Or ask Delta's team directly.",
              };
      }
      if (my !== seq.current) return;
      setMessages((m) => [...m, reply]);
      setThinking(false);
    },
    [ctx.topic, reduce, usePage],
  );

  // A question handed over by the hero, the feature orbit or the sample demo.
  useEffect(() => {
    if (!question) return;
    const t = setTimeout(() => void ask(question.text), 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when a new question arrives
  }, [question?.n]);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 220);
    return () => clearTimeout(t);
  }, [open]);

  // Bring the newest question to the top, so a long answer is read from its start
  // (not on the empty welcome screen).
  useEffect(() => {
    if (messages.length === 0 && !thinking) return;
    const el = scrollRef.current;
    if (!el) return;
    const asked = el.querySelectorAll<HTMLElement>("[data-user-msg]");
    const last = asked[asked.length - 1];
    const top = last
      ? el.scrollTop + last.getBoundingClientRect().top - el.getBoundingClientRect().top - 12
      : el.scrollHeight;
    el.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }, [messages, thinking, reduce]);

  const newChat = () => {
    seq.current++;
    setMessages([]);
    setThinking(false);
    setDraft("");
    inputRef.current?.focus();
  };

  const empty = messages.length === 0 && !thinking;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="GroNiq AI assistant"
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "fixed z-50 flex flex-col overflow-hidden text-white shadow-[-24px_0_60px_-30px_rgb(4_34_43/0.6)]",
        // phones: a sheet from the bottom; tablets and up: a panel docked on the right
        "inset-x-0 bottom-0 h-[88dvh] rounded-t-3xl md:inset-x-auto md:top-0 md:right-0 md:h-dvh md:w-[380px] md:rounded-none lg:w-[var(--assistant-w)]",
        open ? "translate-x-0 translate-y-0" : "translate-y-full md:translate-x-full md:translate-y-0",
      )}
      style={{
        // Slide out, then hide, so a closed panel is gone for screen readers and the tab order too.
        visibility: open ? "visible" : "hidden",
        transition: open
          ? "transform 300ms ease-out, visibility 0s"
          : "transform 300ms ease-out, visibility 0s linear 300ms",
        background:
          "radial-gradient(120% 60% at 50% 115%, rgb(36 156 192 / 0.35), transparent 60%), radial-gradient(80% 40% at 100% 100%, rgb(248 176 48 / 0.16), transparent 60%), linear-gradient(180deg, #04222b 0%, #062f3a 100%)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 px-4 pt-3 pb-2">
        <Star className="size-5" />
        <p className="flex-1 text-sm font-semibold">
          GroNiq AI <span className="font-normal text-brand-100/60">· website assistant</span>
        </p>
        <button
          type="button"
          onClick={newChat}
          className="grid size-9 place-items-center rounded-full text-brand-100/80 hover:bg-white/10 hover:text-white"
          aria-label="New chat"
          title="New chat"
        >
          <SquarePen className="size-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={onClose}
          className="grid size-9 place-items-center rounded-full text-brand-100/80 hover:bg-white/10 hover:text-white"
          aria-label="Close the assistant"
          title="Close (Esc)"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>

      {/* Conversation */}
      <div
        ref={scrollRef}
        className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-4"
        aria-live="polite"
      >
        {empty ? (
          <div className="flex flex-1 flex-col">
            <div className="flex flex-1 flex-col items-center justify-center py-4 text-center md:py-8">
              <Star className="size-9 md:size-11" />
              <p className="mt-4 max-w-[17rem] text-[1.35rem] leading-tight font-medium tracking-tight md:mt-5 md:text-[1.6rem]">
                Namaste! What would you like to know?
              </p>
              <p className="mt-2 max-w-[18rem] text-sm text-brand-100/60">
                Ask about GroNiq, or ask the demo company&apos;s books a question.
              </p>
            </div>
            <div className="space-y-2 pb-3">
              {[...(usePage ? ctx.suggestions : []), ...startSuggestions]
                .filter((s, i, a) => a.indexOf(s) === i)
                .slice(0, 4)
                .map((s) => (
                  <Chip key={s} onClick={() => void ask(s)}>
                    {s}
                  </Chip>
                ))}
            </div>
            {notice && (
              <div className="relative mb-3 rounded-2xl bg-white/[0.07] p-3 pr-9 text-xs leading-relaxed text-brand-100/75">
                I answer from this website and from a demo company with dummy data, so I never guess a number. For
                answers on your own books,{" "}
                <Link
                  href="/demo"
                  onClick={onClose}
                  className="font-semibold text-sun-300 underline-offset-2 hover:underline"
                >
                  book a live demo
                </Link>
                .
                <button
                  type="button"
                  onClick={() => setNotice(false)}
                  className="absolute top-2 right-2 grid size-6 place-items-center rounded-full hover:bg-white/10"
                  aria-label="Dismiss"
                >
                  <X className="size-3.5" aria-hidden />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 py-3">
            {messages.map((m) => (
              <Message key={m.id} msg={m} onAsk={(q) => void ask(q)} onNavigate={onClose} reduce={reduce} />
            ))}
            {thinking && (
              <div className="flex items-center gap-2.5 text-sm text-brand-100/70">
                <Star className="size-5 animate-pulse" />
                Thinking…
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="relative px-3 pt-1 pb-3">
        {menu && (
          <div className="absolute bottom-full left-3 mb-2 w-60 overflow-hidden rounded-2xl border border-white/10 bg-night-800 p-1.5 text-sm shadow-2xl">
            <MenuLink href="/demo" icon={CalendarCheck} onClick={onClose}>
              Book a live demo
            </MenuLink>
            <MenuLink href="/sample-demo" icon={MonitorPlay} onClick={onClose}>
              Try sample demo
            </MenuLink>
            <MenuLink href={site.whatsappHref} icon={MessageCircle} external onClick={() => setMenu(false)}>
              WhatsApp Delta&apos;s team
            </MenuLink>
          </div>
        )}
        <div className="rounded-2xl border border-white/10 bg-white/[0.06] focus-within:border-brand-300/60">
          {usePage && (
            <div className="flex items-center gap-2 px-3 pt-2.5">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-white/[0.08] py-1 pr-1 pl-2 text-xs text-brand-100/80">
                <FileText className="size-3.5 shrink-0 text-sun-300" aria-hidden />
                <span className="truncate">Looking at “{ctx.label}”</span>
                <button
                  type="button"
                  onClick={() => setUsePage(false)}
                  className="grid size-5 place-items-center rounded hover:bg-white/10"
                  aria-label="Don't use this page for suggestions"
                >
                  <X className="size-3" aria-hidden />
                </button>
              </span>
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void ask(draft);
            }}
            className="flex items-center gap-1 p-1.5"
          >
            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              className="grid size-9 shrink-0 place-items-center rounded-full text-brand-100/80 hover:bg-white/10"
              aria-label="More: book a live demo, sample demo, WhatsApp"
              aria-expanded={menu}
            >
              <Plus className="size-5" aria-hidden />
            </button>
            <label htmlFor="assistant-input" className="sr-only">
              Ask GroNiq AI
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={300}
              autoComplete="off"
              placeholder="Ask GroNiq AI anything"
              className="min-w-0 flex-1 bg-transparent px-1 py-2 text-[15px] text-white outline-none placeholder:text-brand-100/45"
            />
            <button
              type="button"
              onClick={() => setVoiceTip((v) => !v)}
              className="grid size-9 shrink-0 place-items-center rounded-full text-brand-100/80 hover:bg-white/10"
              aria-label="Voice input"
              aria-expanded={voiceTip}
            >
              <Mic className="size-4.5" aria-hidden />
            </button>
            <button
              type="submit"
              disabled={!draft.trim()}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-400 text-night-950 transition hover:bg-accent-300 disabled:bg-white/10 disabled:text-brand-100/40"
              aria-label="Send"
            >
              <ArrowUp className="size-4.5" aria-hidden />
            </button>
          </form>
        </div>
        {voiceTip && (
          <p className="mt-2 px-1 text-[11px] text-sun-300">Inside GroNiq you can ask by voice. Here, please type.</p>
        )}
        <p className="mt-2 px-1 text-center text-[10.5px] text-brand-100/45">
          GroNiq AI reads only · figures come from dummy books<span className="hidden md:inline"> · Esc to close</span>
        </p>
      </div>
    </div>
  );
}

function Message({
  msg,
  onAsk,
  onNavigate,
  reduce,
}: {
  msg: Msg;
  onAsk: (q: string) => void;
  onNavigate: () => void;
  reduce: boolean;
}) {
  if (msg.role === "user") {
    return (
      <div data-user-msg className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.12] px-4 py-2.5 text-[15px]">{msg.text}</p>
      </div>
    );
  }
  if (msg.role === "books") {
    return (
      <div className="space-y-2">
        <p className="flex items-center gap-2 text-xs text-brand-100/60">
          <Star className="size-4" /> From the demo company&apos;s books · dummy data
        </p>
        <div className="text-ink-900">
          <AnswerCard answer={msg.answer} reduce={reduce} onAsk={onAsk} />
        </div>
      </div>
    );
  }
  if (msg.role === "unknown") {
    return (
      <div className="flex gap-2.5">
        <Star className="mt-0.5 size-5 shrink-0" />
        <div className="min-w-0 flex-1 space-y-3">
          <p className="text-[15px] leading-relaxed text-brand-50">{msg.text}</p>
          <LinkRow
            links={[
              { label: "Book a live demo", href: "/demo" },
              { label: "WhatsApp us", href: site.whatsappHref, external: true },
            ]}
            onNavigate={onNavigate}
          />
          <div className="flex flex-wrap gap-1.5">
            {startSuggestions.slice(0, 3).map((s) => (
              <Chip key={s} small onClick={() => onAsk(s)}>
                {s}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    );
  }
  const { entry, related } = msg;
  return (
    <div className="flex gap-2.5">
      <Star className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 flex-1 space-y-3">
        <div>
          <p className="font-semibold text-white">{entry.title}</p>
          <p className="mt-1 text-[15px] leading-relaxed text-brand-50/90">{entry.text}</p>
        </div>
        {entry.points && entry.points.length > 0 && (
          <ul className="space-y-1.5">
            {entry.points.map((p) => (
              <li key={p} className="flex gap-2 text-sm leading-snug text-brand-50/85">
                <Check className="mt-0.5 size-4 shrink-0 text-sun-400" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        )}
        {entry.links && <LinkRow links={entry.links} onNavigate={onNavigate} />}
        {(entry.followUps?.length || related.length > 0) && (
          <div className="flex flex-wrap gap-1.5">
            {[...(entry.followUps ?? []), ...related.map((r) => r.title)].slice(0, 3).map((s) => (
              <Chip key={s} small onClick={() => onAsk(s)}>
                {s}
              </Chip>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function LinkRow({ links, onNavigate }: { links: KBLink[]; onNavigate: () => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l) =>
        l.external ? (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15"
          >
            {l.label} ↗
          </a>
        ) : (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => {
              // On phones the sheet covers the page, so close it; on wider screens keep it open beside the page.
              if (window.matchMedia("(max-width: 767px)").matches) onNavigate();
            }}
            className="inline-flex items-center rounded-full bg-sun-400 px-3 py-1.5 text-xs font-semibold text-night-950 hover:bg-sun-300"
          >
            {l.label} →
          </Link>
        ),
      )}
    </div>
  );
}

function Chip({ children, onClick, small }: { children: React.ReactNode; onClick: () => void; small?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "block max-w-full rounded-2xl border border-white/10 bg-white/[0.07] text-left text-brand-50 transition hover:bg-white/[0.12]",
        small ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm",
      )}
    >
      {children}
    </button>
  );
}

function MenuLink({
  href,
  icon: Icon,
  children,
  external,
  onClick,
}: {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
  external?: boolean;
  onClick?: () => void;
}) {
  const cls = "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-brand-50 hover:bg-white/10";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
      <Icon className="size-4 text-sun-300" aria-hidden />
      {children}
    </a>
  ) : (
    <Link href={href} className={cls} onClick={onClick}>
      <Icon className="size-4 text-sun-300" aria-hidden />
      {children}
    </Link>
  );
}

/** A four-point star in GroNiq colours (teal, blue and orange). */
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <linearGradient id="gq-star" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3dbab8" />
          <stop offset="0.55" stopColor="#249cc0" />
          <stop offset="1" stopColor="#f8b030" />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5Z"
        fill="url(#gq-star)"
      />
    </svg>
  );
}
