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
    <div className="relative space-y-7">
      {/* Loading overlay during disrupt */}
      {loading && (
        <div className="absolute inset-0 bg-paper/80 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-2xl">
          <div className="paper-card-elevated px-6 py-4 flex items-center gap-3 wf-reveal">
            <span className="flex items-center gap-1">
              <span className="size-1 rounded-full bg-ink wf-tick" />
              <span className="size-1 rounded-full bg-ink wf-tick-2" />
              <span className="size-1 rounded-full bg-ink wf-tick-3" />
            </span>
            <span className="text-sm italic text-ink">
              {loadingMessage || "Adapting…"}
            </span>
          </div>
        </div>
      )}

      {/* === Masthead === */}
      <header className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <span className="label-cap">An itinerary</span>
          {dateRangeText && (
            <span className="font-mono tabular text-[0.7rem] text-ink-muted">
              {dateRangeText}
            </span>
          )}
        </div>

        <h2 className="font-display italic font-light text-[3rem] leading-[1] tracking-[-0.03em] text-ink">
          {itinerary.destination}
        </h2>

        <div className="flex items-center gap-2 text-[0.78rem] text-ink-muted font-mono tabular">
          <span>
            {itinerary.totalDays} day{itinerary.totalDays !== 1 ? "s" : ""}
          </span>
          <span aria-hidden className="text-rule-strong">·</span>
          <span>
            {prefs?.numTravelers ?? 1} traveler
            {(prefs?.numTravelers ?? 1) !== 1 ? "s" : ""}
          </span>
          <span aria-hidden className="text-rule-strong">·</span>
          <span className="not-italic">
            {prefs?.pace ?? "balanced"} pace
          </span>
        </div>

        <p className="text-[0.95rem] text-ink-soft leading-relaxed pt-2 border-t border-rule">
          <span className="font-display italic text-ink mr-1">¶</span>
          {itinerary.summary}
        </p>
      </header>

      {/* === Now banner — only when dates are set === */}
      <NowBanner
        nowContext={nowContext}
        totalDays={itinerary.totalDays}
        currentActivityTitle={currentActivity?.title}
        startDate={prefs?.startDate}
        endDate={prefs?.endDate}
      />

      {/* === Budget + Booking actions side by side === */}
      <div className="space-y-6">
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
        <div className="border-l-2 border-accent pl-4 py-1 wf-reveal">
          <span className="label-cap text-accent">Adapted</span>
          <p className="text-[0.85rem] italic text-ink-soft mt-1 leading-snug">
            {itinerary.lastDisruption}
          </p>
        </div>
      )}

      {/* === Days === */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-1">
          <span className="label-cap">The days</span>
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

      {/* Colophon */}
      <footer className="pt-4 border-t border-rule">
        <p className="text-[0.7rem] italic text-ink-muted text-center font-mono tabular">
          Drafted{" "}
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
