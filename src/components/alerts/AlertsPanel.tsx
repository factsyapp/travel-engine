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

const BADGE_TINT: Record<AlertSeverity, string> = {
  critical: "bg-rose-dust text-paper",
  warning: "bg-ochre text-paper",
  info: "bg-ink text-paper",
};

export default function AlertsPanel({ alerts, onAdapt }: Props) {
  const count = alerts.length;
  const severity = highestSeverity(alerts);

  return (
    <Popover>
      <PopoverTrigger>
        <Button
          variant="ghost"
          size="icon-sm"
          className="relative text-ink-muted hover:text-ink"
          aria-label={count > 0 ? `${count} live updates` : "No live updates"}
        >
          <Bell className="w-4 h-4" />
          {count > 0 && (
            <span
              className={`absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full text-[0.6rem] font-mono font-medium tabular px-1 ${BADGE_TINT[severity]}`}
            >
              {count}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-[380px] p-0 overflow-hidden"
        side="bottom"
        align="end"
      >
        <div className="px-4 pt-4 pb-3 border-b border-rule">
          <span className="label-cap">Live updates</span>
          <p className="font-display italic text-lg leading-tight tracking-[-0.015em] text-ink mt-0.5">
            {count === 0
              ? "All quiet."
              : `${count} ${count === 1 ? "thing" : "things"} worth knowing`}
          </p>
        </div>
        <div className="p-1.5 max-h-[440px] overflow-y-auto">
          {count === 0 ? (
            <div className="px-4 py-10 text-center space-y-2">
              <p className="text-[0.8rem] text-ink-muted italic">
                Nothing on the wires. Your trip looks good.
              </p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {alerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} onAdapt={onAdapt} />
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
