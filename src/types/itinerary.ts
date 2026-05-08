export type BudgetTier = "budget" | "mid" | "luxury";
export type VibeTag = "adventure" | "food" | "culture" | "relaxation" | "nightlife" | "nature" | "shopping" | "family";

export interface TripPreferences {
  destination: string;
  numDays: number;
  numTravelers: number;
  budgetTier: BudgetTier;
  vibes: VibeTag[];
  customInstructions?: string;
}

export interface Activity {
  id: string;
  startTime: string;
  endTime: string;
  title: string;
  description: string;
  placeName: string;
  lat: number;
  lng: number;
  estimatedCost: number;
  category: "food" | "attraction" | "transport" | "rest" | "activity";
  isUpdated?: boolean;
}

export interface Day {
  dayNumber: number;
  theme: string;
  activities: Activity[];
  totalEstimatedCost: number;
}

export interface Itinerary {
  destination: string;
  totalDays: number;
  totalEstimatedCost: number;
  summary: string;
  days: Day[];
  generatedAt: string;
  lastDisruption?: string;
}
