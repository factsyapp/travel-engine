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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <label className="label-cap block">Must include</label>
        <input
          type="text"
          placeholder="Sintra, fado dinner"
          value={mustInclude}
          onChange={(e) => onMustIncludeChange(e.target.value)}
          className="w-full h-11 px-4 rounded-xl border border-rule bg-surface text-sm text-ink placeholder:text-ink-muted/50 outline-none transition-all focus:border-ink focus:shadow-[0_0_0_2px_rgba(34,34,34,0.1)]"
        />
      </div>
      <div className="space-y-2">
        <label className="label-cap block">Avoid</label>
        <input
          type="text"
          placeholder="Crowds, seafood"
          value={avoid}
          onChange={(e) => onAvoidChange(e.target.value)}
          className="w-full h-11 px-4 rounded-xl border border-rule bg-surface text-sm text-ink placeholder:text-ink-muted/50 outline-none transition-all focus:border-ink focus:shadow-[0_0_0_2px_rgba(34,34,34,0.1)]"
        />
      </div>
    </div>
  );
}
