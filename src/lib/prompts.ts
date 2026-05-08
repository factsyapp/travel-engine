import { TripPreferences, Itinerary } from "@/types/itinerary";

export function buildGeneratePrompt(prefs: TripPreferences): string {
  const totalBudget = prefs.budgetTotal;
  const perPersonPerDay = Math.round(totalBudget / prefs.numTravelers / prefs.numDays);

  return `You are an expert travel planner with deep local knowledge. Create a detailed ${prefs.numDays}-day itinerary for ${prefs.numTravelers} traveler(s) to ${prefs.destination}.

PREFERENCES:
- Total budget: ₹${totalBudget.toLocaleString("en-IN")} for the entire trip (all travelers, all days). That's ~₹${perPersonPerDay.toLocaleString("en-IN")} per person per day.
- Budget tier hint: ${prefs.budgetTier} (budget = under ₹6,000/person/day, mid = ₹6,000-15,000, luxury = ₹15,000+)
- Vibes: ${prefs.vibes.join(", ")}
- Pace: ${prefs.pace ?? "balanced"} (relaxed = 3 activities/day, balanced = 4-5, packed = 6+)
${prefs.startDate && prefs.endDate ? `- Dates: ${prefs.startDate} to ${prefs.endDate}` : ""}
${prefs.mustInclude ? `- Must include: ${prefs.mustInclude}` : ""}
${prefs.avoid ? `- Avoid: ${prefs.avoid}` : ""}
${prefs.customInstructions ? `- Custom: ${prefs.customInstructions}` : ""}

CORE REQUIREMENTS:
- 4-6 activities per day (adjust per pace), including meals.
- Each activity needs a unique id "d{dayNumber}-a{index}" (e.g. "d1-a1").
- category must be: food | attraction | transport | rest | activity
- Realistic lat/lng for the actual location. Cluster geographically within each day to minimize travel time.
- Time slots sequential, no overlaps, allow travel time between consecutive activities.
- estimatedCost is in INR per person. Sum of (estimatedCost × numTravelers) across the trip should land within ±10% of the total budget.
- Day totalEstimatedCost = sum of activity costs for that day × numTravelers.
- Top-level totalEstimatedCost = sum of all day totals.
- Set budgetTotal to ${totalBudget} (echo back).

LOCAL INTELLIGENCE (IMPORTANT — this is the value-add):
For EVERY activity, populate:
- bestTimeToVisit: a short phrase like "Early morning before 9am", "Sunset", "Weekday lunch", "Late evening". Make it specific and useful.
- crowdLevel: one of "low" | "medium" | "high" — your honest estimate for the chosen time slot.
- localTip: ONE short sentence (max 20 words) of genuine insider advice. Examples: "Skip the main entrance — the side gate has no queue.", "Order the ₹150 thali, not the menu items — locals do.", "The free walking tour leaves at 10am from this exact spot." Avoid generic tips. Avoid emoji.

TRAVEL TIME (IMPORTANT — visualizes routing):
For each activity EXCEPT the last one in its day, populate travelToNext:
- minutes: realistic travel time to the NEXT activity in the same day.
- mode: "walk" if under 1.5km, "transit" if metro/bus is faster, "drive" or "taxi" otherwise. Use local context (e.g. metro in Delhi, tram in Lisbon).
- distanceKm: approximate.
The last activity of each day has NO travelToNext (omit the field entirely).
Set day.totalTravelMinutes = sum of travelToNext.minutes for that day.

OUTPUT FORMAT:
- summary: 2-3 sentences capturing the trip's character.
- Theme each day around a neighborhood or concept.
- Return ONLY the JSON matching the schema. No markdown, no preamble.`;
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
- For any activity you modify or add, populate the FULL set of fields including bestTimeToVisit, crowdLevel, localTip, and travelToNext (where applicable).
- If you change activities in a day, recompute that day's totalTravelMinutes and totalEstimatedCost.
- Recompute the top-level totalEstimatedCost.
- Update summary to briefly mention the adaptation (add 1 sentence at the end)
- Preserve the schema exactly

Return ONLY the JSON. The frontend will diff by id to highlight what changed.`;
}
