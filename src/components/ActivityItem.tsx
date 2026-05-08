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
  food: "meal",
  attraction: "attraction",
  transport: "transit",
  rest: "rest",
  activity: "activity",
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
      className={`group/act relative flex gap-4 py-3.5 transition-colors ${
        activity.isUpdated && pulsing
          ? "[box-shadow:inset_3px_0_0_var(--ochre)]"
          : ""
      }`}
    >
      {/* Time column — left rail */}
      <div className="shrink-0 w-[58px] pt-0.5 space-y-1">
        <div className="font-mono tabular text-[0.78rem] leading-tight">
          <div className="text-ink">{activity.startTime}</div>
          <div className="text-ink-muted">{activity.endTime}</div>
        </div>
        {isCurrentActivity && (
          <span className="inline-flex items-center gap-1 label-cap text-accent">
            <span className="accent-dot" aria-hidden />
            Now
          </span>
        )}
        {isUpcomingActivity && (
          <span className="label-cap text-ink-muted italic">Up next</span>
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <h4 className="font-medium text-[0.92rem] leading-snug text-ink">
            {activity.title}
          </h4>
          {activity.isUpdated && (
            <span className="inline-flex items-center gap-1 text-[0.65rem] uppercase tracking-[0.12em] text-ochre font-medium shrink-0">
              <span className="size-1 rounded-full bg-ochre" />
              Updated
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[0.78rem] italic text-ink-soft">
          <span>{activity.placeName}</span>
          <span aria-hidden className="text-rule-strong not-italic">·</span>
          <span className="not-italic label-cap text-ink-muted">
            {categoryLabel}
          </span>
        </div>

        <p
          className="text-[0.82rem] text-ink-soft leading-relaxed line-clamp-2 pt-0.5"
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
        <Icon className="w-3.5 h-3.5 text-ink-muted" />
        <span className="font-mono tabular text-[0.85rem] text-ink">
          {formatINR(activity.estimatedCost)}
        </span>
        <a
          href={getBookabilityUrl(activity, destination)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-0.5 text-[0.7rem] text-ink-muted hover:text-accent transition-colors"
        >
          Find
          <ArrowUpRight className="w-2.5 h-2.5" />
        </a>
      </div>
    </div>
  );
}
