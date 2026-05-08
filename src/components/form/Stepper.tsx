"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  note?: string;
}

export default function Stepper({
  label,
  value,
  min,
  max,
  onChange,
  disabled,
  note,
}: Props) {
  const [pulse, setPulse] = useState(false);

  function step(delta: number) {
    const next = Math.max(min, Math.min(max, value + delta));
    if (next !== value) {
      onChange(next);
      setPulse(true);
      setTimeout(() => setPulse(false), 200);
    }
  }

  return (
    <div className={`space-y-2 ${disabled ? "opacity-50" : ""}`}>
      <label className="label-cap block">{label}</label>
      <div className="flex items-center justify-between gap-2 h-11 px-2 rounded-xl border border-rule bg-surface">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={disabled || value <= min}
          aria-label={`Decrease ${label}`}
          className="size-8 flex items-center justify-center rounded-full text-ink-muted hover:text-ink hover:bg-paper-deep disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span
          className={`flex-1 text-center font-medium text-lg text-ink select-none transition-transform duration-150 tabular ${
            pulse ? "scale-115" : "scale-100"
          }`}
        >
          {value}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={disabled || value >= max}
          aria-label={`Increase ${label}`}
          className="size-8 flex items-center justify-center rounded-full text-ink-muted hover:text-ink hover:bg-paper-deep disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      {note && <p className="text-xs text-ink-muted">{note}</p>}
    </div>
  );
}
