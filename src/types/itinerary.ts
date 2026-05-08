export type BudgetTier = "budget" | "mid" | "luxury";
export type VibeTag = "adventure" | "food" | "culture" | "relaxation" | "nightlife" | "nature" | "shopping" | "family";
export type CrowdLevel = "low" | "medium" | "high";
export type TravelMode = "walk" | "transit" | "drive" | "taxi";

export interface TravelLeg {
  minutes: number;
  mode: TravelMode;
  distanceKm?: number;
}

export interface TripPreferences {
  destination: string;
  numDays: number;
  numTravelers: number;
  startDate?: string;
  endDate?: string;
  budgetTier: BudgetTier;
  vibes: VibeTag[];
  pace: "relaxed" | "balanced" | "packed";
  mustInclude?: string;
  avoid?: string;
  customInstructions?: string;
  budgetTotal: number; // in INR, total trip budget for ALL travelers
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
  estimatedCost: number; // in INR per person
  category: "food" | "attraction" | "transport" | "rest" | "activity";
  isUpdated?: boolean;
  bestTimeToVisit?: string;
  crowdLevel?: CrowdLevel;
  localTip?: string;
  travelToNext?: TravelLeg;
}

export interface Day {
  dayNumber: number;
  theme: string;
  activities: Activity[];
  totalEstimatedCost: number; // in INR
  totalTravelMinutes?: number;
}

export interface Itinerary {
  destination: string;
  totalDays: number;
  totalEstimatedCost: number; // in INR
  summary: string;
  days: Day[];
  generatedAt: string;
  lastDisruption?: string;
  budgetTotal?: number; // copied from prefs at generation time
}
