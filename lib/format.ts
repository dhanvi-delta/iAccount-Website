const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inrWhole = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const numFormatter = new Intl.NumberFormat("en-IN");

/** ₹1,56,525.00 — always Indian digit grouping. */
export function inr(value: number, opts: { paise?: boolean } = {}) {
  return (opts.paise === false ? inrWhole : inrFormatter).format(value);
}

/** 1,56,525 */
export function num(value: number) {
  return numFormatter.format(value);
}

/** ₹43.4 L / ₹2.85 Cr — Indian compact units. */
export function inrShort(value: number) {
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= 1e7) return `${sign}₹${trim(abs / 1e7, 2)} Cr`;
  if (abs >= 1e5) return `${sign}₹${trim(abs / 1e5, 2)} L`;
  if (abs >= 1e3) return `${sign}₹${trim(abs / 1e3, 1)} K`;
  return `${sign}₹${abs}`;
}

function trim(n: number, digits: number) {
  return Number(n.toFixed(digits)).toString();
}
