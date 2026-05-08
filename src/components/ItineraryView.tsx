"use client";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import { computeNowContext, NowContext } from "@/lib/format";
import DayCard from "./DayCard";
import BudgetProgressBar from "./itinerary/BudgetProgressBar";
import BookabilityActions from "./itinerary/BookabilityActions";
import NowBanner from "./itinerary/NowBanner";

function formatDateRange(startDate?: string, endDate?: string): string | null {
  if (!startDate || !endDate) return null;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const sameMonth = start.getMonth() === end.getMonth();
  const startStr = start.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const endStr = sameMonth
    ? end.toLocaleDateString("en-US", { day: "numeric" })
    : end.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${startStr} – ${endStr}`;
}

export default function ItineraryView() {
  const { itinerary, loading, loadingMessage, prefs, demoMode } = useStore();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);
  void tick;

  if (!itinerary) return null;

  const nowInput = {
    ...itinerary,
    startDate: prefs?.startDate,
    endDate: prefs?.endDate,
  };
  let forcedDate: Date | undefined = undefined;
  if (demoMode && prefs?.startDate) {
    const d = new Date(prefs.startDate);
    d.setDate(d.getDate() + 1);
    d.setHours(11, 30, 0, 0);
    forcedDate = d;
  }
  const nowContext: NowContext = computeNowContext(nowInput, forcedDate);
  const currentActivity = nowContext.currentActivityId
    ? itinerary.days
        .flatMap((d) => d.activities)
        .find((a) => a.id === nowContext.currentActivityId)
    : undefined;

  const dateRangeText = formatDateRange(prefs?.startDate, prefs?.endDate);

  return (
    <div className="relative space-y-6">
      {/* Loading overlay during disrupt */}
      {loading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl">
          <div className="paper-card-elevated px-6 py-4 flex items-center gap-3 wf-reveal">
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-ink wf-tick" />
              <span className="size-1.5 rounded-full bg-ink wf-tick-2" />
              <span className="size-1.5 rounded-full bg-ink wf-tick-3" />
            </span>
            <span className="text-sm text-ink">
              {loadingMessage || "Updating itinerary…"}
            </span>
          </div>
        </div>
      )}

      {/* === Header === */}
      <header className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {itinerary.destination}
          </h2>
          {dateRangeText && (
            <span className="text-sm text-ink-muted tabular">
              {dateRangeText}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-sm text-ink-muted">
          <span>
            {itinerary.totalDays} day{itinerary.totalDays !== 1 ? "s" : ""}
          </span>
          <span className="text-rule-strong">·</span>
          <span>
            {prefs?.numTravelers ?? 1} traveler
            {(prefs?.numTravelers ?? 1) !== 1 ? "s" : ""}
          </span>
          <span className="text-rule-strong">·</span>
          <span className="capitalize">
            {prefs?.pace ?? "balanced"} pace
          </span>
        </div>

        <p className="text-sm text-ink-soft leading-relaxed border-t border-rule pt-3">
          {itinerary.summary}
        </p>
      </header>

      {/* === Now banner === */}
      <NowBanner
        nowContext={nowContext}
        totalDays={itinerary.totalDays}
        currentActivityTitle={currentActivity?.title}
        startDate={prefs?.startDate}
        endDate={prefs?.endDate}
      />

      {/* === Budget + Booking actions === */}
      <div className="space-y-4">
        {itinerary.budgetTotal && itinerary.budgetTotal > 0 && (
          <BudgetProgressBar
            budgetTotal={itinerary.budgetTotal}
            totalEstimatedCost={itinerary.totalEstimatedCost}
          />
        )}

        <BookabilityActions
          itinerary={itinerary}
          startDate={prefs?.startDate}
          endDate={prefs?.endDate}
        />
      </div>

      {/* === Last disruption notice === */}
      {itinerary.lastDisruption && (
        <div className="border-l-2 border-accent pl-4 py-2 wf-reveal bg-accent-soft/30 rounded-r-lg">
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">Adapted</span>
          <p className="text-sm text-ink-soft mt-1 leading-snug">
            {itinerary.lastDisruption}
          </p>
        </div>
      )}

      {/* === Days === */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-sm font-semibold text-ink">Your itinerary</span>
          <span className="h-px flex-1 bg-rule" />
        </div>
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

      {/* Footer */}
      <footer className="pt-3 border-t border-rule">
        <p className="text-xs text-ink-muted text-center tabular">
          Generated{" "}
          {new Date(itinerary.generatedAt).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </p>
      </footer>
    </div>
  );
}
