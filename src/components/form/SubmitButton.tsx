"use client";
import { ArrowRight } from "lucide-react";

interface Props {
  disabled: boolean;
}

export default function SubmitButton({ disabled }: Props) {
  return (
    <div className="space-y-2">
      <button
        type="submit"
        disabled={disabled}
        className={`group w-full h-12 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
          disabled
            ? "bg-paper-deep text-ink-muted/50 cursor-not-allowed border border-rule"
            : "bg-accent text-white hover:bg-accent-deep active:scale-[0.99] shadow-sm hover:shadow-md"
        }`}
      >
        <span>Plan my trip</span>
        <ArrowRight
          className={`w-4 h-4 transition-transform duration-200 ${
            disabled ? "" : "group-hover:translate-x-0.5"
          }`}
        />
      </button>
      <p className="text-center text-xs text-ink-muted">
        Takes about 10 seconds · Nothing is saved until you keep it
      </p>
    </div>
  );
}
