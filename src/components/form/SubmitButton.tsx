"use client";
import { Sparkles } from "lucide-react";

interface Props {
  disabled: boolean;
}

export default function SubmitButton({ disabled }: Props) {
  return (
    <div className="space-y-2 pt-2">
      <button
        type="submit"
        disabled={disabled}
        className={`w-full h-14 rounded-xl text-white font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200 ${
          disabled
            ? "bg-gradient-to-r from-slate-300 to-slate-400 cursor-not-allowed opacity-70"
            : "bg-gradient-to-r from-indigo-600 to-violet-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-[0.98] active:translate-y-0"
        }`}
      >
        <Sparkles className="w-4 h-4" />
        Plan my trip
      </button>
      <p className="text-center text-xs text-slate-400">
        Takes ~10 seconds. You can adjust everything after.
      </p>
    </div>
  );
}
