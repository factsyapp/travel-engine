"use client";
import { Sun, Cloud, CloudRain, CloudLightning, CloudSnow, CloudFog, Flame, Snowflake } from "lucide-react";
import type { DayWeather, WeatherCondition } from "@/lib/weather";

interface Props { weather: DayWeather | undefined; size?: "sm" | "md"; }

const CONDITION_ICONS: Record<WeatherCondition, typeof Sun> = { clear: Sun, cloudy: Cloud, rain: CloudRain, storm: CloudLightning, snow: CloudSnow, fog: CloudFog, hot: Flame, cold: Snowflake };
const CONDITION_TINT: Partial<Record<WeatherCondition, string>> = { storm: "text-rose-dust", hot: "text-rose-dust", cold: "text-slate-blue" };

export default function WeatherChip({ weather, size = "sm" }: Props) {
  if (!weather) return null;
  const Icon = CONDITION_ICONS[weather.condition] ?? Cloud;
  const heavyRain = weather.condition === "rain" && weather.precipProbability >= 60;
  const tint = CONDITION_TINT[weather.condition] ?? (heavyRain ? "text-slate-blue" : "text-ink-muted");
  const isSevere = weather.condition === "storm" || weather.condition === "hot" || weather.condition === "cold" || heavyRain;
  const tooltip = `${weather.summary} · ${weather.tempMinC}°–${weather.tempMaxC}° · ${weather.precipProbability}% rain · wind ${weather.windKmh} km/h`;
  const iconSize = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <span className={`inline-flex items-center gap-1 text-xs tabular ${tint} ${isSevere ? "font-medium" : ""}`} title={tooltip}>
      <Icon className={iconSize} />
      <span>{weather.tempMaxC}°</span>
    </span>
  );
}
