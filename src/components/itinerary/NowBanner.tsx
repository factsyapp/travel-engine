"use client";
import type { NowContext } from "@/lib/format";

interface Props { nowContext: NowContext; totalDays: number; currentActivityTitle?: string; startDate?: string; endDate?: string; }

export default function NowBanner({ nowContext, totalDays, currentActivityTitle, startDate, endDate }: Props) {
  if (!startDate || !endDate) return null;
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  end.setHours(23, 59, 59);

  if (nowContext.isInProgress) {
    const activityText = currentActivityTitle ? `Currently — ${currentActivityTitle}` : "Between activities";
    return (
      <div className="flex items-center gap-3 py-2 px-3 bg-accent-soft rounded-lg wf-reveal">
        <span className="accent-dot shrink-0" aria-hidden />
        <span className="text-xs font-semibold uppercase tracking-wider text-accent shrink-0">
          Day {nowContext.currentDayNumber}<span className="text-ink-muted ml-1">/{totalDays}</span>
        </span>
        <span className="h-px flex-1 bg-accent/20" />
        <span className="text-sm text-ink-soft truncate max-w-[60%]">{activityText}</span>
      </div>
    );
  }

  const diffMs = start.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (24 * 60 * 60 * 1000));
  if (diffMs > 0) {
    return (
      <div className="flex items-center gap-3 py-2 px-3 bg-paper-deep rounded-lg">
        <span className="inline-block size-2 rounded-full bg-ink-muted shrink-0" />
        <span className="text-xs font-medium text-ink-muted">
          Departs in <span className="text-ink font-semibold">{diffDays}</span> day{diffDays !== 1 ? "s" : ""}
        </span>
      </div>
    );
  }

  const pastDays = Math.floor((now.getTime() - end.getTime()) / (24 * 60 * 60 * 1000));
  if (pastDays > 0) {
    return (
      <div className="flex items-center gap-3 py-2 px-3 bg-paper-deep rounded-lg">
        <span className="inline-block size-2 rounded-full bg-ink-muted shrink-0" />
        <span className="text-xs font-medium text-ink-muted">Returned {pastDays} day{pastDays !== 1 ? "s" : ""} ago</span>
      </div>
    );
  }
  return null;
}
