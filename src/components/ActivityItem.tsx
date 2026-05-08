"use client";
import { useEffect, useRef, useState } from "react";
import { Activity } from "@/types/itinerary";
import {
  Utensils,
  Camera,
  Plane,
  Bed,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/format";
import LocalIntelligenceRow from "@/components/itinerary/LocalIntelligenceRow";

const CATEGORY_ICONS = {
  food: Utensils,
  attraction: Camera,
  transport: Plane,
  rest: Bed,
  activity: MapPin,
} as const;

const CATEGORY_LABELS: Record<string, string> = {
  food: "Meal",
  attraction: "Attraction",
  transport: "Transit",
  rest: "Rest",
  activity: "Activity",
};

interface Props {
  activity: Activity;
  dayNumber: number;
  isCurrentActivity?: boolean;
  isUpcomingActivity?: boolean;
}

function getBookabilityUrl(activity: Activity, destination: string): string {
  const q = encodeURIComponent(`${activity.placeName} ${destination}`);
  const dest = encodeURIComponent(destination);
  switch (activity.category) {
    case "rest":
      return `https://www.booking.com/searchresults.html?ss=${dest}`;
    default:
      return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }
}

export default function ActivityItem({
  activity,
  dayNumber: _dayNumber,
  isCurrentActivity,
  isUpcomingActivity,
}: Props) {
  const [pulsing, setPulsing] = useState(activity.isUpdated ?? false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);
  const { prefs } = useStore();
  const destination = prefs?.destination ?? "";

  useEffect(() => {
    if (activity.isUpdated) {
      setPulsing(true);
      timerRef.current = setTimeout(() => setPulsing(false), 3000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activity.isUpdated, activity.id]);

  const Icon =
    CATEGORY_ICONS[activity.category as keyof typeof CATEGORY_ICONS] ?? MapPin;
  const categoryLabel = CATEGORY_LABELS[activity.category] ?? activity.category;

  return (
    <div
      className={`group/act relative flex gap-4 py-3 transition-colors ${
        activity.isUpdated && pulsing
          ? "bg-accent-soft/30 rounded-lg -mx-2 px-2"
          : ""
      }`}
    >
      {/* Time column */}
      <div className="shrink-0 w-[58px] pt-0.5 space-y-1">
        <div className="text-xs tabular leading-tight">
          <div className="text-ink font-medium">{activity.startTime}</div>
          <div className="text-ink-muted">{activity.endTime}</div>
        </div>
        {isCurrentActivity && (
          <span className="inline-flex items-center gap-1 text-[0.65rem] uppercase tracking-wider font-semibold text-accent">
            <span className="accent-dot" aria-hidden />
            Now
          </span>
        )}
        {isUpcomingActivity && (
          <span className="text-[0.65rem] uppercase tracking-wider font-medium text-ink-muted">Up next</span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <h4 className="font-medium text-sm text-ink">
            {activity.title}
          </h4>
          {activity.isUpdated && (
            <span className="inline-flex items-center gap-1 text-[0.6rem] uppercase tracking-wider text-accent font-semibold shrink-0 bg-accent-soft px-1.5 py-0.5 rounded-full">
              Updated
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-ink-muted">
          <MapPin className="w-3 h-3 shrink-0" />
          <span>{activity.placeName}</span>
          <span className="text-rule-strong">·</span>
          <span className="text-[0.65rem] uppercase tracking-wider font-medium">
            {categoryLabel}
          </span>
        </div>

        <p
          className="text-xs text-ink-soft leading-relaxed line-clamp-2 pt-0.5"
          title={activity.description}
        >
          {activity.description}
        </p>

        <LocalIntelligenceRow
          bestTimeToVisit={activity.bestTimeToVisit}
          crowdLevel={activity.crowdLevel}
          localTip={activity.localTip}
        />
      </div>

      {/* Right rail — icon, cost, find */}
      <div className="flex flex-col items-end gap-1.5 shrink-0 pt-0.5 min-w-[72px]">
        <Icon className="w-4 h-4 text-ink-muted" />
        <span className="text-sm font-medium tabular text-ink">
          {formatINR(activity.estimatedCost)}
        </span>
        <a
          href={getBookabilityUrl(activity, destination)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-0.5 text-xs text-accent hover:text-accent-deep transition-colors font-medium"
        >
          View
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
