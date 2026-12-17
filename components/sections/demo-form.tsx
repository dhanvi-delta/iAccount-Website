"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import { useActionState } from "react";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { industries } from "@/content/industries";
import { cn } from "@/lib/cn";

const initial: LeadState = { ok: false };

export function DemoForm({
  variant = "short",
  night,
  source = "website",
}: {
  variant?: "short" | "full";
  night?: boolean;
  source?: string;
}) {
  const [state, action, pending] = useActionState(submitLead, initial);

  if (state.ok) {
    return (
      <div
        role="status"
        className={cn(
          "flex flex-col items-center rounded-3xl p-8 text-center",
          night ? "bg-white/5 text-white" : "border border-brand-200 bg-brand-50 text-brand-900",
        )}
      >
        <CheckCircle2 className={cn("size-10", night ? "text-sun-400" : "text-brand-600")} aria-hidden />
        <p className="mt-3 text-lg font-semibold">Request received</p>
        <p className={cn("mt-1 text-sm", night ? "text-brand-100/80" : "text-brand-800")}>{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="space-y-3.5">
      <input type="hidden" name="source" value={source} />
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave empty <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={cn("grid gap-3.5", variant === "full" && "sm:grid-cols-2")}>
        <Field name="name" label="Your name" autoComplete="name" error={err.name} night={night} required />
        <Field
          name="phone"
          label="Phone / WhatsApp"
          type="tel"
          autoComplete="tel"
          error={err.phone}
          night={night}
          required
        />
        <Field name="company" label="Company" autoComplete="organization" error={err.company} night={night} required />
        {variant === "full" && (
          <>
            <Field name="email" label="Work email" type="email" autoComplete="email" error={err.email} night={night} />
            <Field name="city" label="City" autoComplete="address-level2" night={night} />
            <Select
              name="industry"
              label="Industry"
              options={[...industries.map((i) => i.name), "Other"]}
              night={night}
            />
            <Select name="teamSize" label="Accounts team size" options={["1–2", "3–5", "6–15", "16+"]} night={night} />
            <Select
              name="currentSoftware"
              label="Current accounting software"
              options={["Tally", "Excel / manual", "Another accounting software", "An ERP", "Nothing yet"]}
              night={night}
            />
            <Select name="language" label="Preferred language" options={["English", "Hindi", "Gujarati"]} night={night} />
          </>
        )}
      </div>
      {variant === "full" && (
        <div>
          <label htmlFor="f-message" className="text-sm font-medium text-ink-700">
            What would you like to see? <span className="font-normal text-ink-500">(optional)</span>
          </label>
          <textarea
            id="f-message"
            name="message"
            rows={3}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
        </div>
      )}

      {state.message && !state.ok && (
        <p role="alert" className={cn("text-sm", night ? "text-rose-300" : "text-rose-600")}>
          {state.message}
        </p>
      )}

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className={cn(
            "inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 font-semibold transition disabled:opacity-70",
            night
              ? "bg-sun-400 text-night-950 hover:bg-sun-300"
              : "bg-linear-to-r from-brand-600 via-brand-600 to-ocean-600 text-white shadow-[0_8px_24px_-8px_rgb(11_125_137/0.6)]",
          )}
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Book my free demo
        </button>
        <p className={cn("text-xs", night ? "text-brand-100/60" : "text-ink-500")}>
          We use your details only to arrange the demo.
        </p>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  error,
  night,
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  error?: string;
  night?: boolean;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className={cn("text-sm font-medium", night ? "text-brand-100" : "text-ink-700")}>
        {label}
        {required && <span className={night ? "text-sun-400" : "text-brand-600"}> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(
          "mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm outline-none focus:ring-2",
          night
            ? "border-white/15 bg-white/10 text-white placeholder:text-brand-100/40 focus:border-sun-400 focus:ring-sun-400/20"
            : "border-line bg-white text-ink-900 focus:border-brand-500 focus:ring-brand-100",
          error && "border-rose-400",
        )}
      />
      {error && (
        <p id={`${id}-err`} className={cn("mt-1 text-xs", night ? "text-rose-300" : "text-rose-600")}>
          {error}
        </p>
      )}
    </div>
  );
}

function Select({ name, label, options, night }: { name: string; label: string; options: string[]; night?: boolean }) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className={cn("text-sm font-medium", night ? "text-brand-100" : "text-ink-700")}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue=""
        className="mt-1.5 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
      >
        <option value="">Select</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
