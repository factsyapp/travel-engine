"use client";
import type { BudgetTier } from "@/types/itinerary";

export const TIER_MIDPOINTS: Record<BudgetTier, number> = {
  budget: 5000,
  mid: 10000,
  luxury: 20000,
};

const OPTIONS: { value: BudgetTier; label: string; hint: string }[] = [
  { value: "budget", label: "Budget", hint: "₹6K/day" },
  { value: "mid", label: "Mid-range", hint: "₹6–15K/day" },
  { value: "luxury", label: "Luxury", hint: "₹15K+/day" },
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

  return (
    <div className="space-y-2">
      <label className="label-cap block">Budget</label>
      <div className="flex gap-2">
        {OPTIONS.map(({ value: tier, label, hint }) => {
          const selected = value === tier;
          return (
            <button
              key={tier}
              type="button"
              onClick={() => handleTierChange(tier)}
              className={`flex-1 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                selected
                  ? "bg-ink text-white shadow-sm"
                  : "bg-paper-deep text-ink hover:bg-surface-strong border border-rule"
              }`}
            >
              <div className="text-sm font-medium">{label}</div>
              <div className={`text-[11px] mt-0.5 ${selected ? "text-white/70" : "text-ink-muted"}`}>
                {hint}
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-ink-muted">
        ≈ ₹{perPersonPerDay.toLocaleString("en-IN")} per person per day ·{" "}
        <span className="font-medium text-ink">₹{budgetTotal.toLocaleString("en-IN")}</span> total
      </p>
    </div>
  );
}
