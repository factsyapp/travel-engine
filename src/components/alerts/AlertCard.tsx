"use client";
import {
  CloudRain,
  CloudLightning,
  Flame,
  Snowflake,
  Wallet,
  Route,
  MapPin,
  Cloud,
  ArrowRight,
} from "lucide-react";
import type { Alert, AlertSeverity } from "@/lib/alerts";

const ICON_MAP: Record<string, typeof CloudRain> = {
  CloudRain,
  CloudLightning,
  Flame,
  Snowflake,
  Wallet,
  Route,
  MapPin,
  Cloud,
};

const ICON_TINT: Record<AlertSeverity, string> = {
  info: "text-ink-muted",
  warning: "text-ochre",
  critical: "text-rose-dust",
};

const RAIL_TINT: Record<AlertSeverity, string> = {
  info: "bg-rule-strong",
  warning: "bg-ochre",
  critical: "bg-rose-dust",
};

interface Props {
  alert: Alert;
  onAdapt?: (prompt: string) => void;
}

export default function AlertCard({ alert, onAdapt }: Props) {
  const Icon = ICON_MAP[alert.icon] ?? Cloud;
  const canAdapt = Boolean(alert.disruptionPrompt && onAdapt);

  return (
    <div className="group/alert relative flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-paper-deep/60 transition-colors">
      {/* Severity rail */}
      <span
        aria-hidden
        className={`absolute left-0 top-3 bottom-3 w-[2px] rounded-full ${
          RAIL_TINT[alert.severity]
        }`}
      />

      <Icon
        className={`w-4 h-4 mt-0.5 shrink-0 ${ICON_TINT[alert.severity]}`}
      />

      <div className="flex-1 min-w-0">
        <p className="text-[0.85rem] font-medium leading-tight text-ink">
          {alert.title}
        </p>
        <p className="text-[0.75rem] text-ink-muted mt-1 leading-relaxed">
          {alert.detail}
        </p>
      </div>

      {canAdapt && (
        <button
          onClick={() => onAdapt!(alert.disruptionPrompt)}
          className="shrink-0 inline-flex items-center gap-0.5 text-[0.7rem] text-ink-muted hover:text-accent group-hover/alert:text-accent font-medium whitespace-nowrap pt-0.5 transition-colors"
        >
          Adapt
          <ArrowRight className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
