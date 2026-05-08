"use client";
import {
  CloudRain, CloudLightning, Flame, Snowflake, Wallet, Route, MapPin, Cloud,
} from "lucide-react";
import type { Alert, AlertSeverity } from "@/lib/alerts";

const ICON_MAP: Record<string, typeof CloudRain> = {
  CloudRain, CloudLightning, Flame, Snowflake, Wallet, Route, MapPin, Cloud,
};

const SEVERITY_STYLES: Record<AlertSeverity, string> = {
  info: "border-slate-200 bg-slate-50",
  warning: "border-amber-200 bg-amber-50",
  critical: "border-rose-200 bg-rose-50",
};

const ICON_STYLES: Record<AlertSeverity, string> = {
  info: "text-slate-500",
  warning: "text-amber-600",
  critical: "text-rose-600",
};

interface Props {
  alert: Alert;
  onAdapt?: (prompt: string) => void;
}

export default function AlertCard({ alert, onAdapt }: Props) {
  const Icon = ICON_MAP[alert.icon] ?? Cloud;
  const wrapperClass = `flex items-start gap-3 p-3 rounded-lg border ${SEVERITY_STYLES[alert.severity]}`;
  const iconClass = `w-4 h-4 mt-0.5 shrink-0 ${ICON_STYLES[alert.severity]}`;

  return (
    <div className={wrapperClass}>
      <Icon className={iconClass} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 leading-tight">{alert.title}</p>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{alert.detail}</p>
      </div>
      {alert.disruptionPrompt && onAdapt && (
        <button
          onClick={() => onAdapt(alert.disruptionPrompt)}
          className="shrink-0 text-xs text-indigo-600 hover:text-indigo-800 font-medium whitespace-nowrap px-2 py-1 rounded hover:bg-indigo-50 transition-colors"
        >
          Adapt →
        </button>
      )}
    </div>
  );
}
