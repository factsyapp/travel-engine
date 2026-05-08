import type { VibeTag } from "@/types/itinerary";

// Muted, editorial day palette — pairs with warm cream paper.
// Hex values are tuned to feel printed, never neon.
export const DAY_COLORS = [
  { name: "forest", hex: "#4F6A52", soft: "#E5EBE3" },
  { name: "ochre", hex: "#A67423", soft: "#F1E8D5" },
  { name: "slate", hex: "#4F6478", soft: "#E2E7EC" },
  { name: "plum", hex: "#6B4661", soft: "#EBE2E8" },
  { name: "olive", hex: "#6E6A38", soft: "#EDEAD9" },
  { name: "teal", hex: "#3F6968", soft: "#DDE8E8" },
  { name: "burgundy", hex: "#74383F", soft: "#EFDDE0" },
];

export const dayColor = (dayNumber: number) =>
  DAY_COLORS[(dayNumber - 1) % DAY_COLORS.length];

export const VIBES: { value: VibeTag; label: string }[] = [
  { value: "adventure", label: "Adventure" },
  { value: "food", label: "Food" },
  { value: "culture", label: "Culture" },
  { value: "relaxation", label: "Slow" },
  { value: "nightlife", label: "Nightlife" },
  { value: "nature", label: "Nature" },
  { value: "shopping", label: "Markets" },
  { value: "family", label: "Family" },
];

export const DISRUPTION_PRESETS = [
  "Heavy rain forecast for Day 2 — move outdoor activities indoors",
  "Flight delayed by 6 hours — Day 1 starts in the afternoon instead of morning",
  "The top attraction on Day 1 is unexpectedly closed",
  "Budget cut by 30% — find cheaper alternatives without losing the vibe",
  "One traveler got mildly sick — Day 2 needs a slower, easier pace",
];
