import { TripPreferences, Itinerary } from "@/types/itinerary";

export function buildGeneratePrompt(prefs: TripPreferences): string {
  const activityCount =
    prefs.pace === "relaxed" ? "3" : prefs.pace === "packed" ? "6+" : "4–5";

  return `You are an expert travel planner. Create a detailed ${prefs.numDays}-day itinerary for ${prefs.numTravelers} traveler(s) to ${prefs.destination}.

PREFERENCES:
- Budget tier: ${prefs.budgetTier} (budget = under $80/day/person, mid = $80-200, luxury = $200+)
- Vibes: ${prefs.vibes.join(", ")}
- Pace: ${prefs.pace} — target ${activityCount} activities per day (meals count as activities)
${prefs.startDate ? `- Travel dates: ${prefs.startDate} to ${prefs.endDate}` : ""}
${prefs.mustInclude ? `- MUST INCLUDE (non-negotiable): ${prefs.mustInclude}` : ""}
${prefs.avoid ? `- AVOID (never include): ${prefs.avoid}` : ""}
${prefs.customInstructions ? `- Additional instructions: ${prefs.customInstructions}` : ""}

REQUIREMENTS:
- ${activityCount} activities per day total (including meals)
- Each activity must have realistic lat/lng coordinates for the actual location (be accurate — these will render on a map)
- Activities within a day should be geographically clustered to minimize travel time
- Time slots must be sequential and realistic (no overlaps, allow travel time between activities)
- Each activity needs a unique id formatted as "d{dayNumber}-a{activityIndex}" e.g. "d1-a1", "d1-a2", "d2-a1"
- category must be exactly one of: food, attraction, transport, rest, activity
- estimatedCost is per person in USD
- Theme each day around a neighborhood, region, or concept
- Summary should be 2-3 sentences capturing the trip's character

Return ONLY the JSON matching the schema. No markdown, no explanation.`;
}

export function buildDisruptPrompt(current: Itinerary, disruption: string): string {
  return `You are an expert travel planner adapting an existing itinerary to a real-world disruption.

DISRUPTION: ${disruption}

CURRENT ITINERARY:
${JSON.stringify(current, null, 2)}

CRITICAL REQUIREMENTS:
- Modify ONLY the activities affected by this disruption. Keep all other activities byte-identical (same id, times, lat/lng, title, description, etc.)
- For each activity you change or replace, KEEP THE ORIGINAL id but update its other fields. This is essential.
- If you must add a brand-new activity, use an id like "d{dayNumber}-a99", "d{dayNumber}-a98" etc. (high numbers to avoid collisions)
- Maintain geographic and temporal coherence on modified days
- Update totalEstimatedCost (top-level and per-day) if costs change
- Update summary to briefly mention the adaptation (add 1 sentence at the end)
- Preserve the schema exactly

Return ONLY the JSON. The frontend will diff by id to highlight what changed.`;
}
