"use client";
import { useStore } from "@/lib/store";
import DayCard from "./DayCard";

export default function ItineraryView() {
  const { itinerary, loading, loadingMessage } = useStore();
  if (!itinerary) return null;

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

      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{itinerary.destination}</h2>
        <p className="text-sm text-slate-500">
          {itinerary.totalDays} days &middot; ${itinerary.totalEstimatedCost.toLocaleString()} est. total
        </p>
        <p className="text-sm text-slate-600 leading-relaxed pt-1">{itinerary.summary}</p>
      </div>

      {itinerary.lastDisruption && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-sm text-amber-800">
          Adapted to: {itinerary.lastDisruption}
        </div>
      )}

      <div className="space-y-3">
        {itinerary.days.map((day) => (
          <DayCard key={day.dayNumber} day={day} />
        ))}
      </div>
    </div>
  );
}
