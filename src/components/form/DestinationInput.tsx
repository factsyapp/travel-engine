"use client";
import { MapPin } from "lucide-react";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function DestinationInput({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label
        htmlFor="wf-destination"
        className="label-cap block"
      >
        Destination
      </label>
      <div className="relative">
        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
        <input
          id="wf-destination"
          type="text"
          placeholder="Search destinations"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full h-12 pl-12 pr-4 rounded-xl border border-rule bg-surface text-base text-ink placeholder:text-ink-muted/50 outline-none transition-all focus:border-ink focus:shadow-[0_0_0_2px_rgba(34,34,34,0.1)]"
        />
      </div>
    </div>
  );
}
