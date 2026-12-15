import { Mail, Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";

export function TopBar() {
  return (
    <div className="overflow-hidden border-b border-line bg-surface text-[13px] text-ink-600">
      <div className="mx-auto flex h-9 w-full max-w-480 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
        <Link href="/free-demo" className="flex min-w-0 items-center gap-2 hover:text-brand-700">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-leaf-700 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
            <Sparkles className="size-3" aria-hidden /> New
          </span>
          <span className="min-w-0 truncate">
            Try the free demo of Delta iAccount + AI. No sign-up, dummy data.{" "}
            <span className="font-semibold text-brand-700">Open it →</span>
          </span>
        </Link>
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-brand-700">
            <Phone className="size-3.5" aria-hidden /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-brand-700">
            <Mail className="size-3.5" aria-hidden /> {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
