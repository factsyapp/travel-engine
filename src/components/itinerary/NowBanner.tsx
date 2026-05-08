"use client";
import { MapPin } from "lucide-react";
import type { NowContext } from "@/lib/format";

interface Props {
  nowContext: NowContext;
  totalDays: number;
  currentActivityTitle?: string;
  startDate?: string;
  endDate?: string;
}

export default function NowBanner({ nowContext, totalDays, currentActivityTitle, startDate, endDate }: Props) {
  if (!startDate || !endDate) return null;

  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);
  end.setHours(23, 59, 59);

  if (nowContext.isInProgress) {
    const activityText = currentActivityTitle
      ? `Currently: ${currentActivityTitle}.`
      : "Between activities.";
    return (
      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 text-sm text-emerald-800">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>
          <MapPin className="w-3.5 h-3.5 inline mr-0.5" />
          You're on Day {nowContext.currentDayNumber} of {totalDays}. {activityText}
        </span>
      </div>
    );
  }

  const diffMs = start.getTime() - now.getTime();
  const diffDays = Math.ceil(diffMs / (24 * 60 * 60 * 1000));

  if (diffMs > 0) {
    return (
      <div className="text-sm text-slate-400 px-1">
        Trip starts in {diffDays} day{diffDays !== 1 ? "s" : ""}.
      </div>
    );
  }

  const pastDays = Math.floor((now.getTime() - end.getTime()) / (24 * 60 * 60 * 1000));
  if (pastDays > 0) {
    return (
      <div className="text-sm text-slate-400 px-1">
        Trip ended {pastDays} day{pastDays !== 1 ? "s" : ""} ago.
      </div>
    );
  }

  return null;
}
