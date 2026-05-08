"use client";
import { useEffect, useState } from "react";
import { formatINR, formatINRCompact } from "@/lib/format";

interface Props {
  budgetTotal: number;
  totalEstimatedCost: number;
}

export default function BudgetProgressBar({ budgetTotal, totalEstimatedCost }: Props) {
  const [fillWidth, setFillWidth] = useState(0);
  const ratio = budgetTotal > 0 ? totalEstimatedCost / budgetTotal : 0;
  const pct = Math.min(ratio, 1);
  const overspent = ratio > 1;
  const overRatio = overspent ? (totalEstimatedCost - budgetTotal) / budgetTotal : 0;

  const spentColor = ratio <= 0.9
    ? "bg-emerald-500"
    : ratio <= 1
    ? "bg-amber-500"
    : "bg-rose-500";

  const spentTextColor = ratio <= 0.9
    ? "text-emerald-600"
    : ratio <= 1
    ? "text-amber-600"
    : "text-rose-600";

  useEffect(() => {
    const t = setTimeout(() => setFillWidth(pct * 100), 50);
    return () => clearTimeout(t);
  }, [pct]);

  const remaining = budgetTotal - totalEstimatedCost;

  return (
    <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
      {/* Label row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500 tracking-wider uppercase">Budget</span>
        <span className="text-sm">
          <span className={`font-medium ${spentTextColor}`}>{formatINRCompact(totalEstimatedCost)}</span>
          <span className="text-slate-400"> / {formatINRCompact(budgetTotal)}</span>
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden relative">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${spentColor}`}
          style={{ width: `${fillWidth}%` }}
        />
        {overspent && (
          <div
            className="absolute top-0 right-0 h-full bg-rose-300 rounded-full"
            style={{ width: `${Math.min(overRatio * 100, 100)}%` }}
          />
        )}
      </div>

      {/* Below bar: percentage + remaining */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">{Math.round(ratio * 100)}% used</span>
        {overspent ? (
          <span className="text-xs text-rose-600 font-medium">{formatINR(Math.abs(remaining))} over</span>
        ) : (
          <span className="text-xs text-slate-400">{formatINR(remaining)} left</span>
        )}
      </div>
    </div>
  );
}
