"use client";
import type { NowContext } from "@/lib/format";

interface Props {
  nowContext: NowContext;
  totalDays: number;
  currentActivityTitle?: string;
  startDate?: string;
  endDate?: string;
}

export default function NowBanner({
  nowContext,
  totalDays,
  currentActivityTitle,
  startDate,
  endDate,
}: Props) {
  if (!startDate || !endDate) return null;

  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  end.setHours(23, 59, 59);

  if (nowContext.isInProgress) {
    const activityText = currentActivityTitle
      ? `Currently — ${currentActivityTitle}`
      : "Between activities — next one is queued";
    return (
      <div className="flex items-center gap-3 py-2 wf-reveal">
        <span className="accent-dot shrink-0" aria-hidden />
        <span className="label-cap text-accent-deep shrink-0">
          On Day {nowContext.currentDayNumber}
          <span className="text-ink-muted/60 ml-1">/{totalDays}</span>
        </span>
        <span className="h-px flex-1 bg-rule" />
        <span className="text-[0.78rem] italic text-ink-soft truncate max-w-[60%]">
          {activityText}
        </span>
      </div>
    );
  }

  const diffMs = start.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (24 * 60 * 60 * 1000));

  if (diffMs > 0) {
    return (
      <div className="flex items-center gap-3 py-2">
        <span
          aria-hidden
          className="inline-block size-2 rounded-full bg-rule-strong shrink-0"
        />
        <span className="label-cap text-ink-muted">
          Departs in <span className="text-ink">{diffDays}</span> day
          {diffDays !== 1 ? "s" : ""}
        </span>
        <span className="h-px flex-1 bg-rule" />
      </div>
    );
  }

  const pastDays = Math.floor(
    (now.getTime() - end.getTime()) / (24 * 60 * 60 * 1000)
  );
  if (pastDays > 0) {
    return (
      <div className="flex items-center gap-3 py-2">
        <span
          aria-hidden
          className="inline-block size-2 rounded-full bg-rule-strong shrink-0"
        />
        <span className="label-cap text-ink-muted italic">
          Returned {pastDays} day{pastDays !== 1 ? "s" : ""} ago
        </span>
        <span className="h-px flex-1 bg-rule" />
      </div>
    );
  }

  return null;
}
