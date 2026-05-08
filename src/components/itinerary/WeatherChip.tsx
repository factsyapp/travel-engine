"use client";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudFog,
  Flame,
  Snowflake,
} from "lucide-react";
import type { DayWeather, WeatherCondition } from "@/lib/weather";

interface Props {
  weather: DayWeather | undefined;
  size?: "sm" | "md";
}

const CONDITION_ICONS: Record<WeatherCondition, typeof Sun> = {
  clear: Sun,
  cloudy: Cloud,
  rain: CloudRain,
  storm: CloudLightning,
  snow: CloudSnow,
  fog: CloudFog,
  hot: Flame,
  cold: Snowflake,
};

// Editorial: only severe conditions earn tint. Everything else is ink-muted.
const CONDITION_TINT: Partial<Record<WeatherCondition, string>> = {
  storm: "text-rose-dust",
  hot: "text-rose-dust",
  cold: "text-slate-blue",
};

export default function WeatherChip({ weather, size = "sm" }: Props) {
  if (!weather) return null;

  const Icon = CONDITION_ICONS[weather.condition] ?? Cloud;

  // Heavy rain also gets the slate-blue treatment
  const heavyRain =
    weather.condition === "rain" && weather.precipProbability >= 60;
  const tint =
    CONDITION_TINT[weather.condition] ??
    (heavyRain ? "text-slate-blue" : "text-ink-soft");

  const isSevere =
    weather.condition === "storm" ||
    weather.condition === "hot" ||
    weather.condition === "cold" ||
    heavyRain;

  const tooltip = `${weather.summary} · ${weather.tempMinC}°–${weather.tempMaxC}° · ${weather.precipProbability}% rain · wind ${weather.windKmh} km/h`;

  const baseClass =
    size === "md"
      ? "inline-flex items-center gap-1.5 text-sm font-mono tabular"
      : "inline-flex items-center gap-1 text-[0.75rem] font-mono tabular";

  return (
    <span
      className={`${baseClass} ${tint} ${isSevere ? "font-medium" : ""}`}
      title={tooltip}
    >
      <Icon className={size === "md" ? "w-4 h-4" : "w-3.5 h-3.5"} />
      <span>{weather.tempMaxC}°</span>
    </span>
  );
}
