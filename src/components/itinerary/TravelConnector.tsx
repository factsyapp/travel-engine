"use client";
import { Footprints, TramFront, Car } from "lucide-react";
import type { TravelLeg, TravelMode } from "@/types/itinerary";

interface Props { leg: TravelLeg | undefined; dayColorHex: string; }

const MODE_ICONS: Record<TravelMode, typeof Car> = { walk: Footprints, transit: TramFront, drive: Car, taxi: Car };
const MODE_LABELS: Record<TravelMode, string> = { walk: "Walk", transit: "Transit", drive: "Drive", taxi: "Taxi" };

export default function TravelConnector({ leg, dayColorHex }: Props) {
  if (!leg) return null;
  const ModeIcon = MODE_ICONS[leg.mode] ?? Car;
  return (
    <div className="flex items-center gap-3 ml-[14px] py-1.5">
      <div className="w-px h-5 shrink-0 opacity-40" style={{ borderLeft: `1px dashed ${dayColorHex}` }} />
      <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
        <ModeIcon className="w-3 h-3 shrink-0" />
        <span className="tabular font-medium">{leg.minutes} min</span>
        <span>{MODE_LABELS[leg.mode]}</span>
        {leg.distanceKm !== undefined && (
          <span className="tabular text-ink-muted/70">· {leg.distanceKm.toFixed(1)} km</span>
        )}
      </span>
    </div>
  );
}
