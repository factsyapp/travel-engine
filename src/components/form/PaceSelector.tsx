"use client";

type Pace = "relaxed" | "balanced" | "packed";

const OPTIONS: { value: Pace; label: string; hint: string }[] = [
  { value: "relaxed", label: "Slow", hint: "Three stops" },
  { value: "balanced", label: "Even", hint: "Four or five" },
  { value: "packed", label: "Full", hint: "Six and up" },
];

interface Props {
  value: Pace;
  onChange: (v: Pace) => void;
}

export default function PaceSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="label-cap block">Pace</label>
      <div className="grid grid-cols-3 rounded-xl border border-rule bg-surface overflow-hidden">
        {OPTIONS.map(({ value: pace, label, hint }, i) => {
          const selected = value === pace;
          return (
            <button
              key={pace}
              type="button"
              onClick={() => onChange(pace)}
              className={`relative px-3 py-3 text-left transition-colors ${
                i > 0 ? "border-l border-rule" : ""
              } ${
                selected
                  ? "bg-paper-deep text-ink"
                  : "text-ink-soft hover:bg-paper-deep/40"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full transition-colors ${
                    selected ? "bg-accent" : "bg-rule-strong"
                  }`}
                />
                <span className="text-sm font-medium">{label}</span>
              </div>
              <div className="text-[0.7rem] mt-0.5 text-ink-muted leading-tight">
                {hint} a day
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
