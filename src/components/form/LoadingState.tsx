"use client";
import { useEffect, useState } from "react";
import { Compass } from "lucide-react";

const MESSAGES = [
  "Studying your preferences…",
  "Mapping the city…",
  "Picking the best spots…",
  "Sequencing the days…",
  "Almost there…",
];

export default function LoadingState() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % MESSAGES.length), 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center">
        <Compass
          className="w-8 h-8 text-indigo-600 animate-spin"
          style={{ animationDuration: "4s" }}
        />
      </div>
      <div className="text-center space-y-1">
        <p className="text-base font-medium text-slate-700">{MESSAGES[idx]}</p>
        <p className="text-sm text-slate-400">Building your itinerary with AI</p>
      </div>
    </div>
  );
}
