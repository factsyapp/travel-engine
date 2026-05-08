"use client";
import { Day } from "@/types/itinerary";
import { useStore } from "@/lib/store";
import { dayColor } from "@/lib/constants";
import { AlertTriangle, Route } from "lucide-react";
import { formatINR, formatTravelTime } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import ActivityItem from "./ActivityItem";
import TravelConnector from "./itinerary/TravelConnector";
import WeatherChip from "./itinerary/WeatherChip";

interface Props {
  day: Day;
  totalDays?: number;
  budgetTotal?: number;
  isToday?: boolean;
  currentActivityId?: string | null;
  upcomingActivityId?: string | null;
}

export default function DayCard({ day, totalDays, budgetTotal, isToday, currentActivityId, upcomingActivityId }: Props) {
  const { selectedDay, setSelectedDay, weatherByDay, weatherLoading } = useStore();
  const isSelected = selectedDay === day.dayNumber;
  const color = dayColor(day.dayNumber);
  const dayWeather = weatherByDay?.[day.dayNumber];

  const fairShare = budgetTotal && totalDays ? budgetTotal / totalDays : null;
  const isOverShare = fairShare !== null && day.totalEstimatedCost > fairShare * 1.3;
  const percentOver = fairShare ? Math.round(((day.totalEstimatedCost - fairShare) / fairShare) * 100) : 0;

  return (
    <div
      onClick={() => setSelectedDay(day.dayNumber)}
      className={`rounded-lg bg-white cursor-pointer transition-all duration-200 overflow-hidden ${
        isSelected
          ? "shadow-md border border-slate-200"
          : "shadow-sm border border-slate-100 hover:shadow-md"
      }`}
      style={{ borderLeft: `4px solid ${isToday ? "#10b981" : color.hex}` }}
    >
      <div className="p-4">
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0"
            style={{ backgroundColor: color.hex }}
          >
            {day.dayNumber}
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-slate-900 text-sm truncate">{day.theme}</p>
            <p className="text-xs text-slate-500">{formatINR(day.totalEstimatedCost)}</p>
            {isToday && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 mt-0.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                Today
              </span>
            )}
            {day.totalTravelMinutes && (
              <span className="inline-flex items-center gap-0.5 text-xs text-slate-400 mt-0.5">
                <Route className="w-3 h-3" />
                {formatTravelTime(day.totalTravelMinutes)} travel
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isOverShare && (
              <span
                className="inline-flex items-center gap-0.5 bg-amber-100 text-amber-700 text-xs px-1.5 py-0.5 rounded-full"
                title={`This day costs ${formatINR(day.totalEstimatedCost)}, ~${percentOver}% above the daily average of ${formatINR(fairShare!)}.`}
              >
                <AlertTriangle className="w-3 h-3" />
                Over daily share
              </span>
            )}
            {day.totalTravelMinutes && day.totalTravelMinutes > 120 && (
              <span
                className="inline-flex items-center gap-0.5 bg-amber-100 text-amber-700 text-xs px-1.5 py-0.5 rounded-full"
                title="Over 2 hours of transit today — consider trimming."
              >
                <AlertTriangle className="w-3 h-3" />
                High travel
              </span>
            )}
            {weatherLoading && !dayWeather && (
              <Skeleton className="h-6 w-16 rounded-full" />
            )}
            {dayWeather && (
              <span className="animate-in fade-in slide-in-from-right-1 duration-300">
                <WeatherChip weather={dayWeather} />
              </span>
            )}
            <span className="text-xs text-slate-400">
              {day.activities.length} stops
            </span>
          </div>
        </div>

        {isSelected && (
          <div className="mt-4">
            {day.activities.map((activity, i) => (
              <div key={activity.id}>
                <ActivityItem
                  activity={activity}
                  dayNumber={day.dayNumber}
                  isCurrentActivity={activity.id === currentActivityId}
                  isUpcomingActivity={activity.id === upcomingActivityId}
                />
                {i < day.activities.length - 1 && (
                  <TravelConnector leg={activity.travelToNext} dayColorHex={color.hex} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
