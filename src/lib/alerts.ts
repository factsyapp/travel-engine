import { Itinerary } from "@/types/itinerary";
import { DayWeather } from "@/lib/weather";
import { NowContext } from "@/lib/format";

export type AlertSeverity = "info" | "warning" | "critical";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  icon: string;
  title: string;
  detail: string;
  dayNumber?: number;
  disruptionPrompt: string;
}

export function detectAlerts(
  itinerary: Itinerary | null,
  weather: Record<number, DayWeather> | null,
  now: NowContext
): Alert[] {
  if (!itinerary) return [];
  const alerts: Alert[] = [];

  if (weather) {
    for (const day of itinerary.days) {
      const w = weather[day.dayNumber];
      if (!w) continue;

      const outdoorActivities = day.activities.filter((a) =>
        ["attraction", "activity"].includes(a.category)
      );
      const hasOutdoor = outdoorActivities.length > 0;

      if (hasOutdoor && w.condition === "rain" && w.precipProbability >= 60) {
        alerts.push({
          id: `weather-rain-d${day.dayNumber}`,
          severity: "warning",
          icon: "CloudRain",
          title: `Rain expected on Day ${day.dayNumber}`,
          detail: `${w.precipProbability}% chance, ${w.summary.toLowerCase()}. ${outdoorActivities.length} outdoor ${outdoorActivities.length === 1 ? "activity" : "activities"} planned.`,
          dayNumber: day.dayNumber,
          disruptionPrompt: `Heavy rain forecast on Day ${day.dayNumber} (${w.precipProbability}% chance) — replace outdoor activities with indoor alternatives.`,
        });
      }

      if (w.condition === "storm") {
        alerts.push({
          id: `weather-storm-d${day.dayNumber}`,
          severity: "critical",
          icon: "CloudLightning",
          title: `Thunderstorm on Day ${day.dayNumber}`,
          detail: "Severe weather expected. Reschedule outdoor plans.",
          dayNumber: day.dayNumber,
          disruptionPrompt: `Thunderstorm forecast on Day ${day.dayNumber} — move all outdoor activities indoors and add buffer time.`,
        });
      }

      if (w.condition === "hot") {
        alerts.push({
          id: `weather-heat-d${day.dayNumber}`,
          severity: "warning",
          icon: "Flame",
          title: `Heat warning on Day ${day.dayNumber}`,
          detail: `${w.tempMaxC}°C expected. Plan a slower midday pace.`,
          dayNumber: day.dayNumber,
          disruptionPrompt: `Extreme heat (${w.tempMaxC}°C) forecast on Day ${day.dayNumber} — schedule outdoor activities for early morning and evening, with an indoor midday break.`,
        });
      }

      if (w.condition === "cold" && hasOutdoor) {
        alerts.push({
          id: `weather-cold-d${day.dayNumber}`,
          severity: "info",
          icon: "Snowflake",
          title: `Cold day on Day ${day.dayNumber}`,
          detail: `Min ${w.tempMinC}°C — dress warm.`,
          dayNumber: day.dayNumber,
          disruptionPrompt: `Day ${day.dayNumber} will be cold (min ${w.tempMinC}°C) — prioritize indoor and short outdoor stops.`,
        });
      }
    }
  }

  if (itinerary.budgetTotal && itinerary.totalEstimatedCost > itinerary.budgetTotal) {
    const over = itinerary.totalEstimatedCost - itinerary.budgetTotal;
    alerts.push({
      id: "budget-over",
      severity: "warning",
      icon: "Wallet",
      title: "Over budget",
      detail: `Trip is ₹${over.toLocaleString("en-IN")} above your ₹${itinerary.budgetTotal.toLocaleString("en-IN")} budget.`,
      disruptionPrompt: `The trip is ₹${over.toLocaleString("en-IN")} over the ₹${itinerary.budgetTotal.toLocaleString("en-IN")} budget — find cheaper alternatives without losing the vibe.`,
    });
  }

  for (const day of itinerary.days) {
    if ((day.totalTravelMinutes ?? 0) > 150) {
      alerts.push({
        id: `travel-d${day.dayNumber}`,
        severity: "info",
        icon: "Route",
        title: `Heavy transit on Day ${day.dayNumber}`,
        detail: `${Math.round(((day.totalTravelMinutes ?? 0) / 60) * 10) / 10}h of travel time. Consider trimming.`,
        dayNumber: day.dayNumber,
        disruptionPrompt: `Day ${day.dayNumber} has too much travel time — cluster activities tighter and drop the most distant one.`,
      });
    }
  }

  if (now.isInProgress && now.currentDayNumber) {
    alerts.unshift({
      id: "now-current",
      severity: "info",
      icon: "MapPin",
      title: `On Day ${now.currentDayNumber} now`,
      detail: now.currentActivityId
        ? "You're in an activity right now."
        : "Between activities — next one coming up.",
      disruptionPrompt: "",
    });
  }

  return alerts;
}
