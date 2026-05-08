"use client";
import { Clock, Users, Quote } from "lucide-react";
import type { CrowdLevel } from "@/types/itinerary";

interface Props {
  bestTimeToVisit?: string;
  crowdLevel?: CrowdLevel;
  localTip?: string;
}

const CROWD_DOT: Record<CrowdLevel, string> = {
  low: "bg-sage",
  medium: "bg-ochre",
  high: "bg-rose-dust",
};

const CROWD_LABELS: Record<CrowdLevel, string> = {
  low: "Quiet",
  medium: "Moderate",
  high: "Busy",
};

export default function LocalIntelligenceRow({
  bestTimeToVisit,
  crowdLevel,
  localTip,
}: Props) {
  if (!bestTimeToVisit && !crowdLevel && !localTip) return null;

  return (
    <div className="space-y-2 mt-2.5">
      {/* Best time + crowd — a single inline meta line */}
      {(bestTimeToVisit || crowdLevel) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-ink-muted">
          {bestTimeToVisit && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              <span>{bestTimeToVisit}</span>
            </span>
          )}
          {bestTimeToVisit && crowdLevel && (
            <span aria-hidden className="text-rule-strong">·</span>
          )}
          {crowdLevel && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3 h-3" />
              <span
                className={`inline-block size-1.5 rounded-full ${CROWD_DOT[crowdLevel]}`}
              />
              <span>{CROWD_LABELS[crowdLevel]}</span>
            </span>
          )}
        </div>
      )}

      {/* Local tip — pulled-out blockquote treatment */}
      {localTip && (
        <div className="relative pl-3 text-[0.78rem] text-ink-soft leading-snug italic border-l-2 border-accent/60">
          <Quote className="absolute -left-[1px] top-0 w-2.5 h-2.5 text-accent bg-paper -translate-x-1/2 -translate-y-1/2" />
          <span className="line-clamp-2" title={localTip}>
            {localTip}
          </span>
        </div>
      )}
    </div>
  );
}
