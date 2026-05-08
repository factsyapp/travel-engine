"use client";
import { ArrowRight } from "lucide-react";

interface Props {
  disabled: boolean;
}

export default function SubmitButton({ disabled }: Props) {
  return (
    <div className="space-y-3 pt-2">
      <button
        type="submit"
        disabled={disabled}
        className={`group w-full h-14 rounded-2xl text-[0.95rem] font-medium tracking-[-0.005em] flex items-center justify-center gap-2 transition-all duration-300 ${
          disabled
            ? "bg-paper-deep text-ink-muted/60 cursor-not-allowed border border-rule"
            : "bg-ink text-paper hover:bg-accent hover:scale-[1.005] active:scale-[0.995] shadow-[0_1px_0_rgba(20,18,14,0.04),0_8px_24px_-12px_rgba(20,18,14,0.4)] hover:shadow-[0_1px_0_rgba(20,18,14,0.04),0_12px_28px_-12px_rgba(181,86,42,0.5)]"
        }`}
      >
        <span>Draft my trip</span>
        <ArrowRight
          className={`w-4 h-4 transition-transform duration-300 ${
            disabled ? "" : "group-hover:translate-x-0.5"
          }`}
        />
      </button>
      <p className="text-center text-[0.75rem] italic text-ink-muted">
        Around ten seconds. Nothing's saved until you keep it.
      </p>
    </div>
  );
}
