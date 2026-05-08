"use client";
import { useEffect, useState } from "react";

const MESSAGES = [
  "Reading your preferences",
  "Walking the neighborhoods",
  "Picking the better one of two restaurants",
  "Sequencing the days",
  "Crossing out the touristy stuff",
];

export default function LoadingState() {
  const [idx, setIdx] = useState(0);
  const [tickIdx, setTickIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % MESSAGES.length), 2200);
    const tickId = setInterval(() => setTickIdx((i) => (i + 1) % 3), 600);
    return () => {
      clearInterval(id);
      clearInterval(tickId);
    };
  }, []);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-10 wf-reveal">
      <div className="text-center space-y-3">
        <span className="label-cap text-ink-muted">Drafting</span>
        <h2 className="font-display italic text-3xl md:text-4xl tracking-[-0.02em] text-ink leading-tight">
          {MESSAGES[idx]}
          <span className="inline-flex ml-1 not-italic" aria-hidden>
            <span className={`transition-opacity duration-300 ${tickIdx >= 0 ? "opacity-100" : "opacity-30"}`}>.</span>
            <span className={`transition-opacity duration-300 ${tickIdx >= 1 ? "opacity-100" : "opacity-30"}`}>.</span>
            <span className={`transition-opacity duration-300 ${tickIdx >= 2 ? "opacity-100" : "opacity-30"}`}>.</span>
          </span>
        </h2>
      </div>

      {/* A slow ink ruler that fills + drains */}
      <div className="w-full max-w-sm">
        <div className="h-px bg-rule relative overflow-hidden">
          <span className="absolute left-0 top-0 h-full w-1/3 bg-ink animate-[wf-shimmer_2.4s_ease-in-out_infinite]" />
        </div>
        <div className="mt-3 flex items-center justify-between text-[0.7rem] font-mono tabular text-ink-muted">
          <span>00:00</span>
          <span className="italic font-sans">— takes a beat —</span>
          <span>~00:10</span>
        </div>
      </div>
    </div>
  );
}
