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
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="label-cap block">Vibe</label>
        <span className="text-xs text-ink-muted">
          {value.length}/4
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
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                selected
                  ? "bg-ink text-white"
                  : maxed
                  ? "bg-paper-deep border border-rule text-ink-muted/40 cursor-not-allowed"
                  : "bg-paper-deep border border-rule text-ink-soft hover:border-ink-soft hover:text-ink"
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
