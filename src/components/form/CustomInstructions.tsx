"use client";

const MAX = 500;

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function CustomInstructions({ value, onChange }: Props) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700">Anything else?</label>
        <span className={`text-xs ${value.length > MAX * 0.9 ? "text-amber-500" : "text-slate-400"}`}>
          {value.length}/{MAX}
        </span>
      </div>
      <textarea
        placeholder="Vegetarian, traveling with elderly parent, prefer mornings free…"
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX))}
        rows={3}
        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300 resize-none"
      />
    </div>
  );
}
