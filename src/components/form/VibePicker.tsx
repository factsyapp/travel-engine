"use client";
import type { VibeTag } from "@/types/itinerary";
import { VIBES } from "@/lib/constants";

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
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="label-cap block">Vibe</label>
        <span className="text-[0.7rem] italic text-ink-muted">
          {value.length} of 4
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {VIBES.map(({ value: vibe, label }) => {
          const selected = value.includes(vibe);
          const maxed = !selected && value.length >= 4;
          return (
            <button
              key={vibe}
              type="button"
              onClick={() => toggle(vibe)}
              disabled={maxed}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-all duration-200 ${
                selected
                  ? "bg-ink text-paper border border-ink"
                  : maxed
                  ? "bg-transparent border border-rule text-ink-muted/50 cursor-not-allowed"
                  : "bg-transparent border border-rule text-ink-soft hover:border-ink-soft hover:text-ink"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
