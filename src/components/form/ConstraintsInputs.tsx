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
          className="w-full h-10 px-0 border-0 border-b border-rule bg-transparent text-sm text-ink placeholder:text-ink-muted/50 outline-none transition-colors focus:border-accent"
        />
      </div>
      <div className="space-y-2">
        <label className="label-cap block">Avoid</label>
        <input
          type="text"
          placeholder="Crowds, seafood"
          value={avoid}
          onChange={(e) => onAvoidChange(e.target.value)}
          className="w-full h-10 px-0 border-0 border-b border-rule bg-transparent text-sm text-ink placeholder:text-ink-muted/50 outline-none transition-colors focus:border-accent"
        />
      </div>
    </div>
  );
}
