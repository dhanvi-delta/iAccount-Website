"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { DeltaIQChat, type DeltaIQHandle } from "@/components/signature/deltaiq-chat";
import { Coin } from "@/components/ui/coin";
import { allConversations, roleQuestions } from "@/content/deltaiq";
import { cn } from "@/lib/cn";

/**
 * A question library by role. Picking a question makes DeltaIQ type it and
 * answer, on sample data.
 */
export function AskLibrary({ initialRole = 0 }: { initialRole?: number }) {
  const chat = useRef<DeltaIQHandle>(null);
  const [role, setRole] = useState(initialRole);
  const [asked, setAsked] = useState<string | null>(null);
  const current = roleQuestions[role];

  const ask = (id: string) => {
    setAsked(id);
    chat.current?.ask(id);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <div>
        <div role="tablist" aria-label="Questions by role" className="flex flex-wrap gap-2">
          {roleQuestions.map((r, i) => (
            <button
              key={r.role}
              role="tab"
              type="button"
              aria-selected={i === role}
              onClick={() => setRole(i)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                i === role ? "bg-mint-400 text-night-950" : "border border-white/15 text-brand-100 hover:bg-white/10",
              )}
            >
              {r.role}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-brand-100/75">{current.blurb}</p>
        <ul role="tabpanel" aria-label={`${current.role} questions`} className="mt-4 space-y-2.5">
          {current.ids.map((id, i) => {
            const c = allConversations.find((x) => x.id === id)!;
            const on = asked === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => ask(id)}
                  className={cn(
                    "fold group flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors",
                    on ? "border-mint-400/60 bg-mint-400/10" : "border-white/10 bg-white/[0.04] hover:border-white/25",
                  )}
                >
                  <Coin size="sm">{i + 1}</Coin>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-brand-200/70 uppercase">
                      {c.category}
                    </span>
                    <span className="mt-0.5 block text-[15px] font-medium text-white">{c.question}</span>
                    {c.translation && <span className="block text-xs text-brand-100/60">{c.translation}</span>}
                  </span>
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                      on
                        ? "bg-mint-400 text-night-950"
                        : "bg-white/10 text-white group-hover:bg-mint-400 group-hover:text-night-950",
                    )}
                  >
                    <Play className="size-3.5" aria-hidden />
                    <span className="sr-only">Ask DeltaIQ</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-xs text-brand-100/60">
          Sample data. In iAccount, DeltaIQ answers from your own books, within each person&apos;s rights.
        </p>
      </div>
      <DeltaIQChat ref={chat} variant="page" initialId={current.ids[0]} />
    </div>
  );
}
