"use client";

type Pace = "relaxed" | "balanced" | "packed";

const OPTIONS: { value: Pace; label: string; hint: string }[] = [
  { value: "relaxed", label: "Relaxed", hint: "3 stops" },
  { value: "balanced", label: "Balanced", hint: "4–5 stops" },
  { value: "packed", label: "Packed", hint: "6+ stops" },
];

interface Props {
  value: Pace;
  onChange: (v: Pace) => void;
}

export default function PaceSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      <label className="label-cap block">Pace</label>
      <div className="flex gap-2">
        {OPTIONS.map(({ value: pace, label, hint }) => {
          const selected = value === pace;
          return (
            <button
              key={pace}
              type="button"
              onClick={() => onChange(pace)}
              className={`flex-1 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                selected
                  ? "bg-ink text-white shadow-sm"
                  : "bg-paper-deep text-ink hover:bg-surface-strong border border-rule"
              }`}
            >
              <div className="text-sm font-medium">{label}</div>
              <div className={`text-xs mt-0.5 ${selected ? "text-white/70" : "text-ink-muted"}`}>
                {hint} a day
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
