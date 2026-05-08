"use client";
import { Wallet, CreditCard, Gem } from "lucide-react";
import type { BudgetTier } from "@/types/itinerary";

const OPTIONS: { value: BudgetTier; label: string; hint: string; Icon: typeof Wallet }[] = [
  { value: "budget", label: "Budget", hint: "<$80/day", Icon: Wallet },
  { value: "mid", label: "Mid-range", hint: "$80–200/day", Icon: CreditCard },
  { value: "luxury", label: "Luxury", hint: "$200+/day", Icon: Gem },
];

interface Props {
  value: BudgetTier;
  onChange: (v: BudgetTier) => void;
}

export default function BudgetSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Budget</label>
      <div className="grid grid-cols-3 gap-3">
        {OPTIONS.map(({ value: tier, label, hint, Icon }) => {
          const selected = value === tier;
          return (
            <button
              key={tier}
              type="button"
              onClick={() => onChange(tier)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-center transition-all duration-200 ${
                selected
                  ? "ring-2 ring-indigo-500 border-indigo-300 bg-indigo-50/50 shadow-sm shadow-indigo-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-5 h-5 ${selected ? "text-indigo-600" : "text-slate-400"}`} />
              <span className={`text-sm font-medium ${selected ? "text-indigo-700" : "text-slate-700"}`}>
                {label}
              </span>
              <span className={`text-xs ${selected ? "text-indigo-500" : "text-slate-400"}`}>{hint}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
