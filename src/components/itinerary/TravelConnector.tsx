"use client";
import { Footprints, TramFront, Car } from "lucide-react";
import type { TravelLeg, TravelMode } from "@/types/itinerary";

interface Props {
  leg: TravelLeg | undefined;
  dayColorHex: string;
}

const MODE_ICONS: Record<TravelMode, typeof Car> = {
  walk: Footprints,
  transit: TramFront,
  drive: Car,
  taxi: Car,
};

const MODE_LABELS: Record<TravelMode, string> = {
  walk: "walk",
  transit: "transit",
  drive: "drive",
  taxi: "taxi",
};

export default function TravelConnector({ leg, dayColorHex }: Props) {
  if (!leg) return null;

  const ModeIcon = MODE_ICONS[leg.mode] ?? Car;
  const label = `${leg.minutes} min ${MODE_LABELS[leg.mode]}`;

  return (
    <div className="flex items-center gap-2 ml-2 my-0.5">
      <div
        className="w-px h-4 shrink-0"
        style={{ borderLeft: `1.5px dashed ${dayColorHex}` }}
      />
      <span className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-full px-2 py-0.5 text-xs text-slate-500">
        <ModeIcon className="w-3 h-3 shrink-0" />
        {label}
      </span>
    </div>
  );
}
