"use client";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import { formatINR, computeNowContext, NowContext } from "@/lib/format";
import DayCard from "./DayCard";
import BudgetProgressBar from "./itinerary/BudgetProgressBar";
import BookabilityActions from "./itinerary/BookabilityActions";
import NowBanner from "./itinerary/NowBanner";

export default function ItineraryView() {
  const { itinerary, loading, loadingMessage, prefs, demoMode } = useStore();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  if (!itinerary) return null;

  const nowInput = itinerary ? {
    ...itinerary,
    startDate: prefs?.startDate,
    endDate: prefs?.endDate,
  } : null;

  let forcedDate: Date | undefined = undefined;
  if (demoMode && prefs?.startDate) {
    const d = new Date(prefs.startDate);
    d.setDate(d.getDate() + 1); // Day 2
    d.setHours(11, 30, 0, 0);
    forcedDate = d;
  }

  const nowContext: NowContext = computeNowContext(nowInput, forcedDate);

  const currentActivity = nowContext.currentActivityId
    ? itinerary.days
        .flatMap((d) => d.activities)
        .find((a) => a.id === nowContext.currentActivityId)
    : undefined;

  // suppress unused-var warning for tick — it's used only to trigger re-renders
  void tick;

  return (
    <div className="relative space-y-4">
      {loading && (
        <div className="absolute inset-0 bg-white/75 z-10 flex items-center justify-center rounded-lg">
          <div className="bg-white shadow-md rounded-lg px-6 py-4 text-sm text-slate-700 flex items-center gap-2 border border-slate-100">
            ✨ {loadingMessage || "Adapting your trip..."}
            <span className="flex gap-0.5 ml-1">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="animate-bounce"
                  style={{ animationDelay: `${delay}ms` }}
                >
                  .
                </span>
              ))}
            </span>
          </div>
        </div>
      )}

      <NowBanner
        nowContext={nowContext}
        totalDays={itinerary.totalDays}
        currentActivityTitle={currentActivity?.title}
        startDate={prefs?.startDate}
        endDate={prefs?.endDate}
      />

      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{itinerary.destination}</h2>
        <p className="text-sm text-slate-500">
          {itinerary.totalDays} days &middot; {formatINR(itinerary.totalEstimatedCost)} est. total
        </p>
        <p className="text-sm text-slate-600 leading-relaxed pt-1">{itinerary.summary}</p>
      </div>

      <BookabilityActions
        itinerary={itinerary}
        startDate={prefs?.startDate}
        endDate={prefs?.endDate}
      />

      {itinerary.budgetTotal && itinerary.budgetTotal > 0 && (
        <BudgetProgressBar
          budgetTotal={itinerary.budgetTotal}
          totalEstimatedCost={itinerary.totalEstimatedCost}
        />
      )}

      {itinerary.lastDisruption && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
          Adapted to: {itinerary.lastDisruption}
        </div>
      )}

      <div className="space-y-3">
        {itinerary.days.map((day) => (
          <DayCard
            key={day.dayNumber}
            day={day}
            totalDays={itinerary.totalDays}
            budgetTotal={itinerary.budgetTotal}
            isToday={nowContext.currentDayNumber === day.dayNumber}
            currentActivityId={nowContext.currentActivityId}
            upcomingActivityId={nowContext.upcomingActivityId}
          />
        ))}
      </div>
    </div>
  );
}
