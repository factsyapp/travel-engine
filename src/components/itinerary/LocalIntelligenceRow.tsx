"use client";
import { Clock, Users, Lightbulb } from "lucide-react";
import type { CrowdLevel } from "@/types/itinerary";

interface Props { bestTimeToVisit?: string; crowdLevel?: CrowdLevel; localTip?: string; }

const CROWD_DOT: Record<CrowdLevel, string> = { low: "bg-sage", medium: "bg-ochre", high: "bg-rose-dust" };
const CROWD_LABELS: Record<CrowdLevel, string> = { low: "Quiet", medium: "Moderate", high: "Busy" };

export default function LocalIntelligenceRow({ bestTimeToVisit, crowdLevel, localTip }: Props) {
  if (!bestTimeToVisit && !crowdLevel && !localTip) return null;
  return (
    <div className="space-y-2 mt-2">
      {(bestTimeToVisit || crowdLevel) && (
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.7rem] text-ink-muted">
          {bestTimeToVisit && (
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /><span>{bestTimeToVisit}</span>
            </span>
          )}
          {bestTimeToVisit && crowdLevel && <span className="text-rule-strong">·</span>}
          {crowdLevel && (
            <span className="inline-flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span className={`inline-block size-1.5 rounded-full ${CROWD_DOT[crowdLevel]}`} />
              <span>{CROWD_LABELS[crowdLevel]}</span>
            </span>
          )}
        </div>
      )}
      {localTip && (
        <div className="flex items-start gap-1.5 text-xs text-ink-soft leading-snug bg-paper-deep rounded-lg px-3 py-2">
          <Lightbulb className="w-3 h-3 text-ochre shrink-0 mt-0.5" />
          <span className="line-clamp-2" title={localTip}>{localTip}</span>
        </div>
      )}
    </div>
  );
}
