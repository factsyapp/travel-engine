"use client";
import { Day } from "@/types/itinerary";
import { useStore } from "@/lib/store";
import { dayColor } from "@/lib/constants";
import { AlertTriangle, Route, ChevronDown } from "lucide-react";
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

export default function DayCard({
  day,
  totalDays,
  budgetTotal,
  isToday,
  currentActivityId,
  upcomingActivityId,
}: Props) {
  const { selectedDay, setSelectedDay, weatherByDay, weatherLoading } =
    useStore();
  const isSelected = selectedDay === day.dayNumber;
  const color = dayColor(day.dayNumber);
  const dayWeather = weatherByDay?.[day.dayNumber];

  const fairShare = budgetTotal && totalDays ? budgetTotal / totalDays : null;
  const isOverShare =
    fairShare !== null && day.totalEstimatedCost > fairShare * 1.3;
  const percentOver = fairShare
    ? Math.round(((day.totalEstimatedCost - fairShare) / fairShare) * 100)
    : 0;
  const isHighTravel =
    day.totalTravelMinutes !== undefined && day.totalTravelMinutes > 120;

  return (
    <article
      onClick={() => setSelectedDay(day.dayNumber)}
      className={`group/day relative cursor-pointer rounded-2xl bg-surface transition-all duration-300 overflow-hidden ${
        isSelected
          ? "border border-rule-strong shadow-[0_1px_0_rgba(20,18,14,0.04),0_8px_24px_-12px_rgba(20,18,14,0.08)]"
          : "border border-rule hover:border-rule-strong"
      }`}
    >
      {/* Top hairline accent */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] transition-opacity"
        style={{
          background: isToday ? "var(--accent)" : color.hex,
          opacity: isSelected || isToday ? 1 : 0.35,
        }}
      />

      <header className="px-5 pt-5 pb-3 flex items-start gap-4">
        {/* Day numeral */}
        <div className="flex flex-col items-center gap-0.5 shrink-0 pt-1">
          <span
            className="font-display italic font-medium text-[2.4rem] leading-none tracking-[-0.04em]"
            style={{ color: color.hex }}
          >
            {day.dayNumber}
          </span>
          <span className="label-cap text-ink-muted">day</span>
        </div>

        {/* Theme + meta */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <h3 className="font-display text-[1.2rem] leading-tight tracking-[-0.015em] text-ink truncate">
              {day.theme}
            </h3>
            {isToday && (
              <span className="inline-flex items-center gap-1.5 label-cap text-accent shrink-0">
                <span className="accent-dot" aria-hidden />
                Today
              </span>
            )}
          </div>

          {/* Meta line */}
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[0.78rem]">
            {weatherLoading && !dayWeather && (
              <Skeleton className="h-3.5 w-10 rounded-full" />
            )}
            {dayWeather && (
              <span className="wf-reveal">
                <WeatherChip weather={dayWeather} />
              </span>
            )}

            {dayWeather && day.totalTravelMinutes !== undefined && (
              <span aria-hidden className="text-rule-strong">·</span>
            )}

            {day.totalTravelMinutes !== undefined && (
              <span className="inline-flex items-center gap-1 text-ink-muted font-mono tabular">
                <Route className="w-3 h-3" />
                {formatTravelTime(day.totalTravelMinutes)}
              </span>
            )}

            {(dayWeather || day.totalTravelMinutes !== undefined) && (
              <span aria-hidden className="text-rule-strong">·</span>
            )}

            <span className="text-ink-muted font-mono tabular">
              {formatINR(day.totalEstimatedCost)}
            </span>

            <span aria-hidden className="text-rule-strong">·</span>

            <span className="text-ink-muted">
              {day.activities.length} stop{day.activities.length !== 1 ? "s" : ""}
            </span>

            {(isOverShare || isHighTravel) && (
              <span className="ml-auto flex items-center gap-2.5">
                {isOverShare && (
                  <span
                    className="inline-flex items-center gap-1 text-ochre"
                    title={`This day costs ${formatINR(
                      day.totalEstimatedCost
                    )}, ~${percentOver}% above the daily average of ${formatINR(
                      fairShare!
                    )}.`}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span className="text-[0.7rem] italic">over share</span>
                  </span>
                )}
                {isHighTravel && (
                  <span
                    className="inline-flex items-center gap-1 text-ochre"
                    title="Over 2 hours of transit today — consider trimming."
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span className="text-[0.7rem] italic">heavy transit</span>
                  </span>
                )}
              </span>
            )}
          </div>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-ink-muted shrink-0 mt-1 transition-transform duration-300 ${
            isSelected ? "rotate-180" : "rotate-0"
          }`}
        />
      </header>

      {isSelected && (
        <div className="px-5 pb-5 wf-reveal">
          <div className="rule-h mb-4" />
          <div className="relative">
            {day.activities.map((activity, i) => (
              <div key={activity.id}>
                <ActivityItem
                  activity={activity}
                  dayNumber={day.dayNumber}
                  isCurrentActivity={activity.id === currentActivityId}
                  isUpcomingActivity={activity.id === upcomingActivityId}
                />
                {i < day.activities.length - 1 && (
                  <TravelConnector
                    leg={activity.travelToNext}
                    dayColorHex={color.hex}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
