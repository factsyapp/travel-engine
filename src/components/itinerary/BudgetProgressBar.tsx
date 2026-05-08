"use client";
import { useEffect, useState } from "react";
import { formatINR, formatINRCompact } from "@/lib/format";

interface Props { budgetTotal: number; totalEstimatedCost: number; }

export default function BudgetProgressBar({ budgetTotal, totalEstimatedCost }: Props) {
  const [fillWidth, setFillWidth] = useState(0);
  const ratio = budgetTotal > 0 ? totalEstimatedCost / budgetTotal : 0;
  const pct = Math.min(ratio, 1);
  const overspent = ratio > 1;
  const barColor = ratio <= 0.9 ? "bg-sage" : ratio <= 1 ? "bg-ochre" : "bg-rose-dust";
  const textColor = ratio <= 0.9 ? "text-sage" : ratio <= 1 ? "text-ochre" : "text-rose-dust";

  useEffect(() => { const t = setTimeout(() => setFillWidth(pct * 100), 80); return () => clearTimeout(t); }, [pct]);
  const remaining = budgetTotal - totalEstimatedCost;

  return (
    <div className="space-y-2 p-4 bg-paper-deep rounded-xl">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-ink">Budget</span>
        <span className="text-xs tabular text-ink-muted">
          <span className={`${textColor} font-medium`}>{formatINRCompact(totalEstimatedCost)}</span>
          <span className="mx-1 opacity-50">/</span>
          <span>{formatINRCompact(budgetTotal)}</span>
        </span>
      </div>
      <div className="relative h-1.5 bg-rule rounded-full overflow-hidden">
        <div className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ${barColor}`}
          style={{ width: `${fillWidth}%`, transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }} />
        {overspent && <div className="absolute inset-y-0 right-0 left-0 rounded-full bg-rose-dust/30" />}
      </div>
      <div className="flex items-center justify-between text-xs tabular">
        <span className="text-ink-muted">{Math.round(ratio * 100)}% spent</span>
        {overspent
          ? <span className="text-rose-dust font-medium">{formatINR(Math.abs(remaining))} over</span>
          : <span className="text-ink-muted">{formatINR(remaining)} left</span>}
      </div>
    </div>
  );
}
