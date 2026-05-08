"use client";
import { Tent, Utensils, Landmark, Waves, Wine, Trees, ShoppingBag, Users } from "lucide-react";
import type { VibeTag } from "@/types/itinerary";
import { VIBES } from "@/lib/constants";

const VIBE_ICONS: Record<VibeTag, React.ElementType> = {
  adventure: Tent,
  food: Utensils,
  culture: Landmark,
  relaxation: Waves,
  nightlife: Wine,
  nature: Trees,
  shopping: ShoppingBag,
  family: Users,
};

interface Props {
  value: VibeTag[];
  onChange: (v: VibeTag[]) => void;
}

export default function VibePicker({ value, onChange }: Props) {
  function toggle(vibe: VibeTag) {
    if (value.includes(vibe)) {
      onChange(value.filter((v) => v !== vibe));
    } else if (value.length < 4) {
      onChange([...value, vibe]);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700">Vibes</label>
        <span className="text-xs text-slate-400">{value.length}/4 selected</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {VIBES.map(({ value: vibe, label }) => {
          const Icon = VIBE_ICONS[vibe];
          const selected = value.includes(vibe);
          const maxed = !selected && value.length >= 4;
          return (
            <button
              key={vibe}
              type="button"
              onClick={() => toggle(vibe)}
              disabled={maxed}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-all duration-200 active:scale-95 ${
                selected
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/20"
                  : maxed
                  ? "bg-white border-slate-200 text-slate-400 opacity-40 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
