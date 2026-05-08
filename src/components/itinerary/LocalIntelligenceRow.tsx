"use client";
import { Clock, Users, Lightbulb } from "lucide-react";
import type { CrowdLevel } from "@/types/itinerary";

interface Props {
  bestTimeToVisit?: string;
  crowdLevel?: CrowdLevel;
  localTip?: string;
}

const CROWD_STYLES: Record<CrowdLevel, string> = {
  low: "bg-emerald-50 text-emerald-700",
  medium: "bg-amber-50 text-amber-700",
  high: "bg-rose-50 text-rose-700",
};

const CROWD_LABELS: Record<CrowdLevel, string> = {
  low: "Low crowd",
  medium: "Moderate crowd",
  high: "High crowd",
};

export default function LocalIntelligenceRow({ bestTimeToVisit, crowdLevel, localTip }: Props) {
  if (!bestTimeToVisit && !crowdLevel && !localTip) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {bestTimeToVisit && (
        <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-700 text-xs px-2 py-1 rounded-md border border-slate-100">
          <Clock className="w-3 h-3 shrink-0" />
          {bestTimeToVisit}
        </span>
      )}
      {crowdLevel && (
        <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md ${CROWD_STYLES[crowdLevel]}`}>
          <Users className="w-3 h-3 shrink-0" />
          {CROWD_LABELS[crowdLevel]}
        </span>
      )}
      {localTip && (
        <span
          className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-md max-w-full"
          title={localTip}
        >
          <Lightbulb className="w-3 h-3 shrink-0" />
          <span className="truncate">{localTip}</span>
        </span>
      )}
    </div>
  );
}
