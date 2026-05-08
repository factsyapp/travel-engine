"use client";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const MESSAGES = [
  "Reading your preferences",
  "Exploring neighborhoods",
  "Finding the best restaurants",
  "Building your daily schedule",
  "Adding local tips",
];

export default function LoadingState() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % MESSAGES.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-8 wf-reveal">
      <Loader2 className="w-10 h-10 text-accent animate-spin" />
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">
          {MESSAGES[idx]}...
        </h2>
        <p className="text-sm text-ink-muted">
          Hang tight — we&apos;re crafting your perfect itinerary
        </p>
      </div>

      <div className="w-full max-w-xs">
        <div className="h-1 bg-paper-deep rounded-full relative overflow-hidden">
          <span className="absolute left-0 top-0 h-full w-1/3 bg-accent rounded-full animate-[wf-shimmer_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
