"use client";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function DestinationInput({ value, onChange }: Props) {
  return (
    <div className="space-y-2.5">
      <label
        htmlFor="wf-destination"
        className="label-cap block"
      >
        Where to
      </label>
      <input
        id="wf-destination"
        type="text"
        placeholder="Lisbon, Portugal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        className="w-full h-14 px-0 border-0 border-b-2 border-rule bg-transparent text-3xl md:text-4xl font-display tracking-[-0.02em] text-ink placeholder:text-ink-muted/40 outline-none transition-colors focus:border-accent focus-visible:ring-0"
      />
    </div>
  );
}
