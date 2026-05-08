"use client";
import { useEffect, useRef, useState } from "react";
import { Activity } from "@/types/itinerary";
import { Utensils, Camera, Plane, Bed, MapPin, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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

interface Props {
  activity: Activity;
  dayNumber: number;
}

function getBookabilityUrl(activity: Activity, destination: string): string {
  const q = encodeURIComponent(`${activity.placeName} ${destination}`);
  const dest = encodeURIComponent(destination);
  switch (activity.category) {
    case "food":
    case "attraction":
    case "activity":
    case "transport":
      return `https://www.google.com/maps/search/?api=1&query=${q}`;
    case "rest":
      return `https://www.booking.com/searchresults.html?ss=${dest}`;
    default:
      return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }
}

export default function ActivityItem({ activity, dayNumber: _dayNumber }: Props) {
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

  const Icon = CATEGORY_ICONS[activity.category as keyof typeof CATEGORY_ICONS] ?? MapPin;

  return (
    <div
      className={`flex gap-3 p-3 rounded-lg bg-slate-50 transition-all duration-200 ${
        activity.isUpdated
          ? `ring-2 ring-amber-400 ${pulsing ? "animate-pulse" : ""}`
          : ""
      }`}
    >
      <div className="text-xs font-mono text-slate-400 pt-0.5 shrink-0 w-14 leading-5">
        <div>{activity.startTime}</div>
        <div>{activity.endTime}</div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <p className="font-medium text-slate-900 text-sm leading-tight">{activity.title}</p>
          {activity.isUpdated && (
            <Badge className="bg-amber-100 text-amber-700 border border-amber-200 text-xs px-1.5 py-0 h-4">
              Updated
            </Badge>
          )}
        </div>
        <p className="text-xs text-slate-500 mt-0.5">{activity.placeName}</p>
        <p
          className="text-xs text-slate-600 mt-0.5 truncate"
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

      <div className="flex flex-col items-end gap-1 shrink-0">
        <Icon className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-xs text-slate-500">{formatINR(activity.estimatedCost)}</span>
        <a
          href={getBookabilityUrl(activity, destination)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-0.5 text-xs text-slate-400 hover:text-indigo-600 transition-colors mt-1"
        >
          Find
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>
    </div>
  );
}
