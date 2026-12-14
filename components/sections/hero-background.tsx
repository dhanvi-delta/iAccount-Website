/** Faint bahi-khata ledger page with a red margin, fading into white. */
export function LedgerBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="ledger-paper absolute inset-0 [--margin:6%] md:[--margin:5%]"
        style={{
          maskImage: "radial-gradient(120% 90% at 30% 20%, black 35%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(120% 90% at 30% 20%, black 35%, transparent 80%)",
        }}
      />
      <div className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(161_235_242/0.45),transparent)]" />
      <div className="absolute top-40 right-[18%] size-72 rounded-full bg-[radial-gradient(closest-side,rgb(134_239_196/0.35),transparent)]" />
      <svg
        viewBox="0 0 100 100"
        className="absolute top-24 -right-24 hidden size-[34rem] text-brand-600/[0.06] lg:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.6"
      >
        <path d="M50 6 96 90H4Z" />
        <path d="M50 26 80 80H20Z" />
        <path d="M50 46 64 70H36Z" />
      </svg>
    </div>
  );
}
