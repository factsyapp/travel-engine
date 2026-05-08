"use client";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { useStore } from "@/lib/store";
import type { TripPreferences, BudgetTier, VibeTag } from "@/types/itinerary";
import DestinationInput from "./DestinationInput";
import Stepper from "./Stepper";
import DateRangePicker from "./DateRangePicker";
import BudgetSelector, { TIER_MIDPOINTS } from "./BudgetSelector";
import VibePicker from "./VibePicker";
import PaceSelector from "./PaceSelector";
import ConstraintsInputs from "./ConstraintsInputs";
import CustomInstructions from "./CustomInstructions";
import SubmitButton from "./SubmitButton";
import LoadingState from "./LoadingState";

export default function TripForm() {
  const { loading, setPrefs, setItinerary, setLoading, setSelectedDay, setWeather, setWeatherLoading } = useStore();

  const [destination, setDestination] = useState("");
  const [numDays, setNumDays] = useState(3);
  const [numTravelers, setNumTravelers] = useState(2);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [budgetTier, setBudgetTier] = useState<BudgetTier>("mid");
  const [budgetTotal, setBudgetTotal] = useState(3 * 2 * TIER_MIDPOINTS["mid"]);
  const [budgetTouched, setBudgetTouched] = useState(false);
  const [vibes, setVibes] = useState<VibeTag[]>([]);
  const [pace, setPace] = useState<"relaxed" | "balanced" | "packed">("balanced");
  const [mustInclude, setMustInclude] = useState("");
  const [avoid, setAvoid] = useState("");
  const [customInstructions, setCustomInstructions] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const datesSet = Boolean(dateRange?.from && dateRange?.to);
  const canSubmit = destination.trim().length > 0 && vibes.length > 0;

  function handleDaysChange(n: number) {
    setNumDays(n);
    if (!budgetTouched) setBudgetTotal(n * numTravelers * TIER_MIDPOINTS[budgetTier]);
  }

  function handleTravelersChange(n: number) {
    setNumTravelers(n);
    if (!budgetTouched) setBudgetTotal(numDays * n * TIER_MIDPOINTS[budgetTier]);
  }

  function handleDateChange(range: DateRange | undefined, derivedDays?: number) {
    setDateRange(range);
    if (derivedDays && derivedDays > 0) {
      const clamped = Math.min(14, derivedDays);
      setNumDays(clamped);
      if (!budgetTouched) setBudgetTotal(clamped * numTravelers * TIER_MIDPOINTS[budgetTier]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    const prefs: TripPreferences = {
      destination: destination.trim(),
      numDays,
      numTravelers,
      startDate: dateRange?.from ? dateRange.from.toISOString().split("T")[0] : undefined,
      endDate: dateRange?.to ? dateRange.to.toISOString().split("T")[0] : undefined,
      budgetTier,
      budgetTotal,
      vibes,
      pace,
      mustInclude: mustInclude.trim() || undefined,
      avoid: avoid.trim() || undefined,
      customInstructions: customInstructions.trim() || undefined,
    };
    setPrefs(prefs);
    setLoading(true);
    try {
      const res = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs),
      });
      if (!res.ok) throw new Error(await res.text());
      const itinerary = await res.json();
      setItinerary(itinerary);
      setSelectedDay(1);

      setWeatherLoading(true);
      fetch("/api/weather", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: itinerary.destination,
          startDate: prefs.startDate,
          endDate: prefs.endDate,
          numDays: itinerary.totalDays,
        }),
      })
        .then((r) => r.json())
        .then((result: any) => {
          const days = result.days;
          if (!days?.length) return setWeather(null);
          const weatherMap: Record<number, any> = {};
          days.forEach((w: any, i: number) => { weatherMap[i + 1] = w; });
          setWeather(weatherMap);
        })
        .catch(() => setWeather(null))
        .finally(() => setWeatherLoading(false));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingState />;

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
      {/* Hero text — compact */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          Where do you want to go?
        </h1>
        <p className="text-sm text-ink-muted">
          Tell us your destination and we&apos;ll craft your perfect itinerary.
        </p>
      </div>

      {/* Destination */}
      <DestinationInput value={destination} onChange={setDestination} />

      {/* Days + Travelers + Dates — one compact row */}
      <div className="grid grid-cols-[1fr_1fr_1.5fr] gap-3">
        <Stepper
          label="Days"
          value={numDays}
          min={1}
          max={14}
          onChange={handleDaysChange}
          disabled={datesSet}
          note={datesSet ? "Set by dates" : undefined}
        />
        <Stepper
          label="Travelers"
          value={numTravelers}
          min={1}
          max={10}
          onChange={handleTravelersChange}
        />
        <DateRangePicker dateRange={dateRange} onChange={handleDateChange} />
      </div>

      {/* Budget — compact */}
      <BudgetSelector
        value={budgetTier}
        onChange={(tier) => {
          setBudgetTier(tier);
          if (!budgetTouched)
            setBudgetTotal(numDays * numTravelers * TIER_MIDPOINTS[tier]);
        }}
        budgetTotal={budgetTotal}
        onBudgetTotalChange={setBudgetTotal}
        numDays={numDays}
        numTravelers={numTravelers}
        budgetTouched={budgetTouched}
        onBudgetTouched={() => setBudgetTouched(true)}
      />

      {/* Vibe + Pace inline */}
      <div className="grid grid-cols-[1.6fr_1fr] gap-4">
        <VibePicker value={vibes} onChange={setVibes} />
        <PaceSelector value={pace} onChange={setPace} />
      </div>

      {/* Advanced options — collapsed by default */}
      <div>
        <button
          type="button"
          onClick={() => setShowAdvanced((v) => !v)}
          className="text-sm text-ink-muted hover:text-ink flex items-center gap-1.5 transition-colors"
        >
          <span className={`inline-block w-4 h-4 border border-rule rounded flex items-center justify-center text-[10px] transition-transform ${showAdvanced ? "rotate-180" : ""}`}>
            ▾
          </span>
          {showAdvanced ? "Hide" : "Add"} notes &amp; preferences
        </button>
        {showAdvanced && (
          <div className="space-y-4 mt-4 wf-reveal">
            <ConstraintsInputs
              mustInclude={mustInclude}
              avoid={avoid}
              onMustIncludeChange={setMustInclude}
              onAvoidChange={setAvoid}
            />
            <CustomInstructions
              value={customInstructions}
              onChange={setCustomInstructions}
            />
          </div>
        )}
      </div>

      <SubmitButton disabled={!canSubmit} />
    </form>
  );
}
