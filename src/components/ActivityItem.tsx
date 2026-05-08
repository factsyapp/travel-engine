"use client";
import { useEffect, useRef, useState } from "react";
import { Activity } from "@/types/itinerary";
import { Utensils, Camera, Plane, Bed, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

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

export default function ActivityItem({ activity, dayNumber: _dayNumber }: Props) {
  const [pulsing, setPulsing] = useState(activity.isUpdated ?? false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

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
      </div>

      <div className="flex flex-col items-end gap-1 shrink-0">
        <Icon className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-xs text-slate-500">${activity.estimatedCost}</span>
      </div>
    </div>
  );
}
