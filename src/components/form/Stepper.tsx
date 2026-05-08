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

export default function Stepper({ label, value, min, max, onChange, disabled, note }: Props) {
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
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="flex items-center gap-0 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden w-fit">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={disabled || value <= min}
          className="w-9 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-30 transition-colors"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span
          className={`w-10 text-center text-sm font-semibold text-slate-900 transition-transform duration-150 select-none ${
            pulse ? "scale-125" : "scale-100"
          }`}
        >
          {value}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={disabled || value >= max}
          className="w-9 h-10 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-30 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
      {note && <p className="text-xs text-slate-400">{note}</p>}
    </div>
  );
}
