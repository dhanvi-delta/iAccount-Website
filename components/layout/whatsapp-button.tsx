import { site } from "@/content/site";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16.04 3C9.4 3 4 8.36 4 14.95c0 2.1.56 4.16 1.62 5.97L4 28l7.3-1.9a12.1 12.1 0 0 0 4.74.96h.01C22.68 27.06 28 21.7 28 15.1 28 8.5 22.68 3 16.04 3Zm0 21.98h-.01a10 10 0 0 1-5.1-1.4l-.37-.21-4.33 1.13 1.16-4.2-.24-.39a9.85 9.85 0 0 1-1.52-5.25C5.63 9.5 10.3 4.98 16.05 4.98c2.78 0 5.4 1.08 7.36 3.04a10.3 10.3 0 0 1 3.04 7.33c0 5.6-4.67 9.63-10.41 9.63Zm5.7-7.4c-.31-.16-1.85-.9-2.13-1-.29-.11-.5-.16-.7.15-.21.31-.8 1-.99 1.21-.18.2-.36.23-.68.08a8.5 8.5 0 0 1-2.5-1.53 9.3 9.3 0 0 1-1.73-2.14c-.18-.31 0-.48.14-.63.14-.14.31-.36.47-.54.16-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.07 1.04-1.07 2.54s1.1 2.95 1.25 3.15c.16.2 2.16 3.3 5.23 4.62.73.31 1.3.5 1.75.64.73.23 1.4.2 1.93.12.59-.09 1.85-.75 2.1-1.48.27-.73.27-1.35.19-1.48-.08-.13-.29-.2-.6-.36Z" />
    </svg>
  );
}

/** Tablets and up. On phones the WhatsApp link lives in the bottom action bar (mobile-action-bar.tsx). */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Delta Infosoft on WhatsApp"
      className="fixed right-[calc(1.25rem+var(--assistant-offset,0px))] bottom-5 z-40 hidden size-13 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.7)] transition-all duration-300 hover:scale-105 sm:grid"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
