"use client";
import { Wallet, CreditCard, Gem } from "lucide-react";
import type { BudgetTier } from "@/types/itinerary";

export const TIER_MIDPOINTS: Record<BudgetTier, number> = {
  budget: 5000,
  mid: 10000,
  luxury: 20000,
};

const OPTIONS: { value: BudgetTier; label: string; hint: string; Icon: typeof Wallet }[] = [
  { value: "budget", label: "Budget", hint: "< ₹6,000/day", Icon: Wallet },
  { value: "mid", label: "Mid-range", hint: "₹6K–15K/day", Icon: CreditCard },
  { value: "luxury", label: "Luxury", hint: "₹15,000+/day", Icon: Gem },
];

interface Props {
  value: BudgetTier;
  onChange: (v: BudgetTier) => void;
  budgetTotal: number;
  onBudgetTotalChange: (n: number) => void;
  numDays: number;
  numTravelers: number;
  budgetTouched: boolean;
  onBudgetTouched: () => void;
}

export default function BudgetSelector({
  value,
  onChange,
  budgetTotal,
  onBudgetTotalChange,
  numDays,
  numTravelers,
  budgetTouched,
  onBudgetTouched,
}: Props) {
  const min = numDays * numTravelers * 3000;
  const max = numDays * numTravelers * 25000;
  const perPersonPerDay =
    numTravelers > 0 && numDays > 0
      ? Math.round(budgetTotal / numTravelers / numDays)
      : 0;

  function handleTierChange(tier: BudgetTier) {
    onChange(tier);
    if (!budgetTouched) {
      onBudgetTotalChange(numDays * numTravelers * TIER_MIDPOINTS[tier]);
    }
  }

  function handleInputChange(raw: string) {
    const cleaned = raw.replace(/[^0-9]/g, "");
    const n = parseInt(cleaned, 10);
    if (!isNaN(n)) {
      onBudgetTouched();
      onBudgetTotalChange(n);
    } else if (cleaned === "") {
      onBudgetTouched();
      onBudgetTotalChange(0);
    }
  }

  function handleSliderChange(e: React.ChangeEvent<HTMLInputElement>) {
    onBudgetTouched();
    onBudgetTotalChange(Number(e.target.value));
  }

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-slate-700">Budget</label>
      <div className="grid grid-cols-3 gap-3">
        {OPTIONS.map(({ value: tier, label, hint, Icon }) => {
          const selected = value === tier;
          return (
            <button
              key={tier}
              type="button"
              onClick={() => handleTierChange(tier)}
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

      {/* Total budget input */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Budget (₹)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium text-sm">₹</span>
          <input
            type="text"
            inputMode="numeric"
            value={budgetTotal > 0 ? budgetTotal.toLocaleString("en-IN") : ""}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="0"
            className="w-full pl-8 pr-4 h-10 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={1000}
          value={Math.min(Math.max(budgetTotal, min), max)}
          onChange={handleSliderChange}
          className="w-full accent-indigo-600"
        />
        <p className="text-xs text-slate-400">
          ≈ ₹{perPersonPerDay.toLocaleString("en-IN")} per person per day
        </p>
      </div>
    </div>
  );
}
