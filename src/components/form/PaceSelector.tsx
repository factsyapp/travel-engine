"use client";

type Pace = "relaxed" | "balanced" | "packed";

const OPTIONS: { value: Pace; label: string; hint: string }[] = [
  { value: "relaxed", label: "Relaxed", hint: "3 stops/day" },
  { value: "balanced", label: "Balanced", hint: "4–5 stops/day" },
  { value: "packed", label: "Packed", hint: "6+ stops/day" },
];

interface Props {
  value: Pace;
  onChange: (v: Pace) => void;
}

export default function PaceSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Pace</label>
      <div className="flex rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {OPTIONS.map(({ value: pace, label, hint }, i) => {
          const selected = value === pace;
          return (
            <button
              key={pace}
              type="button"
              onClick={() => onChange(pace)}
              className={`flex-1 py-2.5 px-2 text-center transition-all duration-200 ${
                i > 0 ? "border-l border-slate-200" : ""
              } ${selected ? "bg-indigo-600" : "hover:bg-slate-50"}`}
            >
              <div className={`text-sm font-medium ${selected ? "text-white" : "text-slate-700"}`}>
                {label}
              </div>
              <div className={`text-xs mt-0.5 ${selected ? "text-indigo-200" : "text-slate-400"}`}>
                {hint}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
