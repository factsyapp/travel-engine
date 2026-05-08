"use client";
import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import type { Alert, AlertSeverity } from "@/lib/alerts";
import AlertCard from "./AlertCard";

interface Props {
  alerts: Alert[];
  onAdapt: (prompt: string) => void;
}

function highestSeverity(alerts: Alert[]): AlertSeverity {
  if (alerts.some((a) => a.severity === "critical")) return "critical";
  if (alerts.some((a) => a.severity === "warning")) return "warning";
  return "info";
}

const BADGE_STYLES: Record<AlertSeverity, string> = {
  critical: "bg-rose-500",
  warning: "bg-amber-500",
  info: "bg-slate-400",
};

export default function AlertsPanel({ alerts, onAdapt }: Props) {
  const count = alerts.length;
  const severity = highestSeverity(alerts);

  return (
    <Popover>
      <PopoverTrigger>
        <Button variant="ghost" size="sm" className="relative px-2">
          <Bell className="w-4 h-4" />
          {count > 0 && (
            <span
              className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full text-[10px] font-bold text-white px-1 ${BADGE_STYLES[severity]}`}
            >
              {count}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[360px] p-0" side="bottom" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <span className="text-sm font-semibold text-slate-900">Live updates</span>
        </div>
        <div className="p-2 space-y-2 max-h-[400px] overflow-y-auto">
          {count === 0 ? (
            <p className="text-sm text-slate-500 text-center py-6">
              ✓ No alerts. Your trip looks good.
            </p>
          ) : (
            alerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} onAdapt={onAdapt} />
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
