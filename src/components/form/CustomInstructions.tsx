"use client";

const MAX = 500;

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function CustomInstructions({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="label-cap block">Notes for the planner</label>
        <span
          className={`text-[0.7rem] font-mono tabular ${
            value.length > MAX * 0.9 ? "text-ochre" : "text-ink-muted"
          }`}
        >
          {value.length} / {MAX}
        </span>
      </div>
      <textarea
        placeholder="Vegetarian. Traveling with a parent who tires easily. Mornings are precious."
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX))}
        rows={3}
        className="w-full px-3.5 py-3 rounded-xl border border-rule bg-surface text-sm text-ink leading-relaxed placeholder:text-ink-muted/50 outline-none transition-colors focus:border-accent/60 focus:ring-2 focus:ring-accent/15 resize-none"
      />
    </div>
  );
}
