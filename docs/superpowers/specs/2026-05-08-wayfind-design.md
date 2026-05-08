# Wayfind — AI Travel Planning Engine: Design Spec

**Date:** 2026-05-08  
**Status:** Approved

---

## Overview

Two-pane SPA for AI-powered trip planning. Left pane (40%, scrollable) shows a trip form on first load, replaced by the generated itinerary after submission. Right pane (60%, sticky) shows a Google Map at all times. A "Disrupt my trip" feature re-plans the itinerary around a real-world disruption (rain, delay, closure, etc.) and highlights only the changed activities.

---

## Stack (actual installed versions)

| Package | Version | Notes |
|---|---|---|
| next | 16.2.6 | App Router, not Pages Router |
| react | 19.2.4 | Server + Client components |
| tailwindcss | 4.x | CSS-first config, no tailwind.config.js |
| @google/generative-ai | 0.24.1 | SchemaType still exported, same API |
| @googlemaps/js-api-loader | 2.0.2 | Loader class REMOVED — use functional API |
| lucide-react | 1.14.0 | All specified icons present |
| zustand | 5.0.13 | Same create() API |
| shadcn (base-nova) | 4.7.0 | Components pre-installed |

---

## File Structure

```
src/
  types/
    itinerary.ts          — all shared types
  lib/
    gemini.ts             — Gemini client + itinerarySchema
    prompts.ts            — buildGeneratePrompt, buildDisruptPrompt
    store.ts              — Zustand store
    constants.ts          — DAY_COLORS, VIBES, DISRUPTION_PRESETS
  app/
    page.tsx              — two-pane layout + header
    layout.tsx            — title: "Wayfind — AI Travel Planning"
    api/
      generate-itinerary/route.ts
      disrupt-itinerary/route.ts
  components/
    TripForm.tsx
    ItineraryView.tsx
    DayCard.tsx
    ActivityItem.tsx
    MapView.tsx
    DisruptDialog.tsx
    ui/                   — shadcn components (pre-installed)
```

---

## Data Model

```typescript
// Key types — full definitions in src/types/itinerary.ts
TripPreferences { destination, numDays, numTravelers, budgetTier, vibes, customInstructions? }
Activity        { id, startTime, endTime, title, description, placeName, lat, lng,
                  estimatedCost, category, isUpdated? }
Day             { dayNumber, theme, activities[], totalEstimatedCost }
Itinerary       { destination, totalDays, totalEstimatedCost, summary, days[],
                  generatedAt, lastDisruption? }
```

Activity `id` format: `"d{dayNumber}-a{activityIndex}"` (e.g. `"d1-a1"`). Stable across disruptions — used for diffing.

---

## API Routes

### POST /api/generate-itinerary
- Accepts: `TripPreferences`
- Calls: Gemini `gemini-2.0-flash` with `responseSchema` (forced JSON)
- Returns: `Itinerary` with `generatedAt` timestamp added server-side
- Error: 500 with raw Gemini text in message for fast debugging

### POST /api/disrupt-itinerary
- Accepts: `{ current: Itinerary, disruption: string }`
- Calls: Gemini with current itinerary + disruption text
- Server-side diffs by activity id+signature (title, times, placeName, lat, lng)
- Sets `isUpdated: true` on any activity whose signature changed
- Returns: updated `Itinerary` with `lastDisruption` and new `generatedAt`

Both routes: `export const runtime = "nodejs"`, `export const maxDuration = 60`

---

## Gemini Integration

- Model: `gemini-2.0-flash` (speed over quality for hackathon)
- Temperature: 0.7
- `responseMimeType: "application/json"` + `responseSchema: itinerarySchema`
- Schema enforces all required fields — no post-processing needed except coercing lat/lng with `Number()`

Prompt strategy:
- **Generate:** Instructs 4–6 activities/day, realistic lat/lng, sequential time slots, geographic clustering, id format `d{n}-a{n}`
- **Disrupt:** "Modify ONLY affected activities, keep all others byte-identical, preserve ids." This id-stability rule is what makes diff highlighting feel intelligent.

---

## Zustand Store

```typescript
interface Store {
  prefs: TripPreferences | null
  itinerary: Itinerary | null
  loading: boolean
  loadingMessage: string
  selectedDay: number          // drives map view + DayCard highlight
  // setters + reset()
}
```

---

## Component Breakdown

### TripForm
Fields: destination (text), numDays (1–10), numTravelers (1–10), budgetTier (3 toggle buttons), vibes (multi-select chips, max 4), customInstructions (textarea, optional).  
On submit: set loading → POST → setItinerary.  
While loading (no itinerary): show 3 skeleton DayCards with shimmer, not a spinner.

### ItineraryView
- Shows destination, summary, total cost, total days
- Amber banner if `lastDisruption` is set: "Adapted to: {text}"
- Renders list of `DayCard` components
- Selected day has left border in day color + slight elevation

### DayCard
- Colored circle badge with day number
- Collapsible: selected day expanded, others collapsed
- Border-left in day's hex color when selected
- Renders list of `ActivityItem`

### ActivityItem
- Layout: time range (mono) | title + placeName + description | category icon | cost
- If `isUpdated`: `ring-2 ring-amber-400 rounded-lg` + "Updated" badge
- Pulse animation on mount via setTimeout (remove after 3s)

### MapView
**Uses js-api-loader v2 functional API (breaking change from spec):**
```typescript
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
setOptions({ apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY! });
const { Map } = await importLibrary("maps") as google.maps.MapsLibrary;
```
- Selected day: numbered SVG markers in day hex color + polyline connecting activities
- Bounds fit to selected day's activities with padding
- Filters out activities with `isNaN(lat) || isNaN(lng)`
- No itinerary: centered lat 20, lng 0, zoom 2

### DisruptDialog
- shadcn Dialog
- 5 preset disruption chips (clickable cards) from `DISRUPTION_PRESETS`
- Textarea for custom disruption
- "Adapt itinerary" button enabled only when preset OR custom text is entered
- On submit: close dialog, set loading with "Adapting to disruption...", POST, replace itinerary

---

## Loading States

| State | UI |
|---|---|
| `loading && !itinerary` | 3 skeleton DayCards with shimmer in left pane |
| `loading && itinerary` | Semi-transparent overlay over left pane, "✨ Adapting your trip..." + animated dots; map stays visible |

---

## Styling

- Primary: `indigo-600`. Everything else: `slate`.
- Cards: `rounded-lg shadow-sm`, `p-6`, `space-y-4`
- Hover: `shadow-md transition-all duration-200`
- No emoji except single ✨ on Disrupt button
- No dark mode (light only)

---

## Edge Cases

- Gemini may return lat/lng as strings → coerce with `Number()` in API route before returning
- Parse failure → 500 with raw text in error.message
- Invalid coords in MapView → filter with `isNaN` before rendering markers
- Dropped activities after disruption → they simply don't render (fine)

---

## Out of Scope

Auth, persistence, drag-to-reorder, real flight/weather APIs, mobile responsive, tests, error boundaries beyond try/catch.
