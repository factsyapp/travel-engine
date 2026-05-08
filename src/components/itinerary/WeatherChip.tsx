"use client";
import { Sun, Cloud, CloudRain, CloudLightning, CloudSnow, CloudFog, Flame, Snowflake } from "lucide-react";
import type { DayWeather, WeatherCondition } from "@/lib/weather";

interface Props {
  weather: DayWeather | undefined;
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

const BASE_STYLE = "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border text-slate-700 bg-slate-50 border-slate-200";

const CONDITION_STYLE: Partial<Record<WeatherCondition, string>> = {
  storm: "bg-violet-50 border-violet-200 text-violet-700",
  hot: "bg-rose-50 border-rose-200 text-rose-700",
  cold: "bg-blue-50 border-blue-200 text-blue-700",
};

function getRainStyle(w: DayWeather): string | null {
  if (w.condition === "rain" && w.precipProbability >= 60) {
    return "bg-sky-50 border-sky-200 text-sky-700";
  }
  return null;
}

export default function WeatherChip({ weather }: Props) {
  if (!weather) return null;

  const Icon = CONDITION_ICONS[weather.condition] ?? Cloud;
  const conditionStyle = CONDITION_STYLE[weather.condition] ?? getRainStyle(weather);
  const chipClass = conditionStyle ? conditionStyle + " inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs border" : BASE_STYLE;

  const tooltip = `${weather.summary} · ${weather.tempMinC}°–${weather.tempMaxC}° · ${weather.precipProbability}% rain · wind ${weather.windKmh} km/h`;

  return (
    <span className={chipClass} title={tooltip}>
      <Icon className="w-3 h-3 shrink-0" />
      {weather.tempMaxC}°
    </span>
  );
}
