import type { VibeTag } from "@/types/itinerary";

export const DAY_COLORS = [
  { bg: "bg-indigo-500", text: "text-indigo-600", ring: "ring-indigo-500", hex: "#6366f1" },
  { bg: "bg-emerald-500", text: "text-emerald-600", ring: "ring-emerald-500", hex: "#10b981" },
  { bg: "bg-amber-500", text: "text-amber-600", ring: "ring-amber-500", hex: "#f59e0b" },
  { bg: "bg-rose-500", text: "text-rose-600", ring: "ring-rose-500", hex: "#f43f5e" },
  { bg: "bg-sky-500", text: "text-sky-600", ring: "ring-sky-500", hex: "#0ea5e9" },
  { bg: "bg-violet-500", text: "text-violet-600", ring: "ring-violet-500", hex: "#8b5cf6" },
  { bg: "bg-teal-500", text: "text-teal-600", ring: "ring-teal-500", hex: "#14b8a6" },
];

export const dayColor = (dayNumber: number) => DAY_COLORS[(dayNumber - 1) % DAY_COLORS.length];

export const VIBES: { value: VibeTag; label: string }[] = [
  { value: "adventure", label: "Adventure" },
  { value: "food", label: "Food" },
  { value: "culture", label: "Culture" },
  { value: "relaxation", label: "Relaxation" },
  { value: "nightlife", label: "Nightlife" },
  { value: "nature", label: "Nature" },
  { value: "shopping", label: "Shopping" },
  { value: "family", label: "Family" },
];

export const DISRUPTION_PRESETS = [
  "Heavy rain forecast for Day 2 — move outdoor activities indoors",
  "Flight delayed by 6 hours — Day 1 starts in the afternoon instead of morning",
  "The top attraction on Day 1 is unexpectedly closed",
  "Budget cut by 30% — find cheaper alternatives without losing the vibe",
  "One traveler got mildly sick — Day 2 needs a slower, easier pace",
];
