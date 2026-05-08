"use client";
import type { BudgetTier } from "@/types/itinerary";

export const TIER_MIDPOINTS: Record<BudgetTier, number> = {
  budget: 5000,
  mid: 10000,
  luxury: 20000,
};

const OPTIONS: { value: BudgetTier; label: string; hint: string }[] = [
  { value: "budget", label: "Budget", hint: "₹6K and under per day" },
  { value: "mid", label: "Mid-range", hint: "₹6K – 15K per day" },
  { value: "luxury", label: "Luxury", hint: "₹15K and up per day" },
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

  const slidePct = Math.max(
    0,
    Math.min(100, ((budgetTotal - min) / Math.max(1, max - min)) * 100)
  );

  return (
    <div className="space-y-4">
      <label className="label-cap block">Budget</label>

      {/* Tier row — minimal text-only segmented */}
      <div className="grid grid-cols-3 rounded-xl border border-rule bg-surface overflow-hidden">
        {OPTIONS.map(({ value: tier, label, hint }, i) => {
          const selected = value === tier;
          return (
            <button
              key={tier}
              type="button"
              onClick={() => handleTierChange(tier)}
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
                {hint}
              </div>
            </button>
          );
        })}
      </div>

      {/* Total budget — large numeric, manuscript style */}
      <div className="rounded-xl border border-rule bg-surface px-4 py-4 space-y-3">
        <div className="flex items-baseline justify-between gap-3">
          <span className="label-cap">Total trip budget</span>
          <span className="text-[0.7rem] italic text-ink-muted">
            {numTravelers} traveler{numTravelers !== 1 ? "s" : ""} ·{" "}
            {numDays} day{numDays !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-display tracking-[-0.02em] text-ink-muted">₹</span>
          <input
            type="text"
            inputMode="numeric"
            value={budgetTotal > 0 ? budgetTotal.toLocaleString("en-IN") : ""}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="0"
            aria-label="Total budget"
            className="flex-1 min-w-0 border-0 bg-transparent text-3xl font-display tracking-[-0.02em] text-ink placeholder:text-ink-muted/30 outline-none focus-visible:ring-0"
          />
        </div>
        <div className="space-y-1.5">
          <div className="relative h-1.5 rounded-full bg-paper-deep">
            <div
              className="absolute inset-y-0 left-0 bg-ink/80 rounded-full transition-[width]"
              style={{ width: `${slidePct}%` }}
            />
            <input
              type="range"
              min={min}
              max={max}
              step={1000}
              value={Math.min(Math.max(budgetTotal, min), max)}
              onChange={handleSliderChange}
              aria-label="Adjust budget"
              className="absolute inset-0 w-full opacity-0 cursor-pointer"
            />
            <div
              aria-hidden
              className="absolute top-1/2 -translate-y-1/2 size-3.5 rounded-full bg-surface border border-ink ring-1 ring-ink/10 shadow-[0_1px_2px_rgba(20,18,14,0.15)] pointer-events-none transition-[left]"
              style={{ left: `calc(${slidePct}% - 7px)` }}
            />
          </div>
          <p className="text-[0.7rem] italic text-ink-muted font-mono tabular">
            ≈ ₹{perPersonPerDay.toLocaleString("en-IN")} per person per day
          </p>
        </div>
      </div>
    </div>
  );
}
