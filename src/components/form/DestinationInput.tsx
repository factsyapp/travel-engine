"use client";
import { MapPin } from "lucide-react";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function DestinationInput({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Destination</label>
      <div className="relative">
        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          type="text"
          placeholder="e.g. Lisbon, Portugal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full h-12 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-base text-slate-900 placeholder-slate-400 shadow-sm transition-all duration-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300"
        />
      </div>
    </div>
  );
}
