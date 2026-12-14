"use client";

import { useId, useState } from "react";
import { inr, num } from "@/lib/format";

/**
 * Estimate only. Based on the "50% faster month-end closing" reported for an
 * iAccount deployment on deltainfosoft.com. TODO (owner): confirm the assumption.
 */
const SPEEDUP = 0.5;
const HOURS_PER_DAY = 8;

export function TimeCalculator() {
  const [staff, setStaff] = useState(3);
  const [days, setDays] = useState(8);
  const [rate, setRate] = useState(400);

  const daysSaved = days * SPEEDUP;
  const hoursMonth = Math.round(staff * daysSaved * HOURS_PER_DAY);
  const valueYear = hoursMonth * 12 * rate;

  return (
    <div className="fold grid grid-cols-1 gap-8 rounded-[2rem] border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgb(17_24_39/0.25)] sm:p-8 lg:grid-cols-2">
      <div className="space-y-7">
        <Slider
          label="People in your accounts team"
          value={staff}
          min={1}
          max={20}
          onChange={setStaff}
          display={`${staff}`}
        />
        <Slider
          label="Days to close a month today"
          value={days}
          min={2}
          max={20}
          onChange={setDays}
          display={`${days} days`}
        />
        <Slider
          label="Cost of one staff hour"
          value={rate}
          min={150}
          max={2000}
          step={50}
          onChange={setRate}
          display={inr(rate, { paise: false })}
        />
      </div>
      <div className="flex flex-col justify-between rounded-3xl bg-night-900 p-6 text-white">
        <div className="grid grid-cols-2 gap-4">
          <Out label="Month-end close" value={`${days} → ${num(days - daysSaved)} days`} />
          <Out label="Hours back every month" value={num(hoursMonth)} />
          <Out label="Value of that time, a year" value={inr(valueYear, { paise: false })} wide />
        </div>
        <p className="mt-6 text-xs leading-relaxed text-brand-100/70">
          Estimate only. It assumes the 50% faster month-end close reported by an iAccount customer, and that your team
          spends those days fully on closing. Your result will depend on your volumes and process.
        </p>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display: string;
  onChange: (n: number) => void;
}) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-ink-700">
          {label}
        </label>
        <span className="tabular text-lg font-bold text-ink-900">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-brand-600"
        style={{ background: `linear-gradient(to right, #0e7f7e ${pct}%, #e5e7eb ${pct}%)` }}
      />
    </div>
  );
}

function Out({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2 border-t border-white/10 pt-4" : ""}>
      <p className="text-xs text-brand-100/70">{label}</p>
      <p className={wide ? "tabular mt-1 text-4xl font-bold text-mint-300" : "tabular mt-1 text-2xl font-bold"}>
        {value}
      </p>
    </div>
  );
}
