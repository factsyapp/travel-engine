"use client";

interface Props {
  mustInclude: string;
  avoid: string;
  onMustIncludeChange: (v: string) => void;
  onAvoidChange: (v: string) => void;
}

export default function ConstraintsInputs({
  mustInclude,
  avoid,
  onMustIncludeChange,
  onAvoidChange,
}: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Must include</label>
        <input
          type="text"
          placeholder="Sintra day trip, fado dinner"
          value={mustInclude}
          onChange={(e) => onMustIncludeChange(e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-700">Avoid</label>
        <input
          type="text"
          placeholder="Crowds, seafood"
          value={avoid}
          onChange={(e) => onAvoidChange(e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300"
        />
      </div>
    </div>
  );
}
