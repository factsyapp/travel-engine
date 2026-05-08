"use client";
import { Bell } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Alert, AlertSeverity } from "@/lib/alerts";
import AlertCard from "./AlertCard";

interface Props { alerts: Alert[]; onAdapt: (prompt: string) => void; }

function highestSeverity(alerts: Alert[]): AlertSeverity {
  if (alerts.some((a) => a.severity === "critical")) return "critical";
  if (alerts.some((a) => a.severity === "warning")) return "warning";
  return "info";
}

const BADGE_TINT: Record<AlertSeverity, string> = {
  critical: "bg-rose-dust text-white", warning: "bg-ochre text-white", info: "bg-ink text-white",
};

export default function AlertsPanel({ alerts, onAdapt }: Props) {
  const count = alerts.length;
  const severity = highestSeverity(alerts);
  return (
    <Popover>
      <PopoverTrigger
        aria-label={count > 0 ? `${count} live updates` : "No live updates"}
        className="relative inline-flex items-center justify-center size-8 rounded-full text-ink-muted hover:text-ink hover:bg-paper-deep transition-colors"
      >
        <Bell className="w-4 h-4" />
        {count > 0 && (
          <span className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full text-[0.6rem] font-medium tabular px-1 ${BADGE_TINT[severity]}`}>
            {count}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-[380px] p-0 overflow-hidden" side="bottom" align="end">
        <div className="px-4 pt-4 pb-3 border-b border-rule">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Updates</span>
          <p className="font-semibold text-base text-ink mt-1">
            {count === 0 ? "All quiet." : `${count} ${count === 1 ? "update" : "updates"} for your trip`}
          </p>
        </div>
        <div className="p-1.5 max-h-[440px] overflow-y-auto">
          {count === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm text-ink-muted">Nothing new. Your trip looks good.</p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {alerts.map((alert) => (<AlertCard key={alert.id} alert={alert} onAdapt={onAdapt} />))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
