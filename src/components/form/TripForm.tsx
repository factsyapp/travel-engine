"use client";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { useStore } from "@/lib/store";
import type { TripPreferences, BudgetTier, VibeTag } from "@/types/itinerary";
import HeroSection from "./HeroSection";
import DestinationInput from "./DestinationInput";
import Stepper from "./Stepper";
import DateRangePicker from "./DateRangePicker";
import BudgetSelector from "./BudgetSelector";
import VibePicker from "./VibePicker";
import PaceSelector from "./PaceSelector";
import ConstraintsInputs from "./ConstraintsInputs";
import CustomInstructions from "./CustomInstructions";
import SubmitButton from "./SubmitButton";
import LoadingState from "./LoadingState";

export default function TripForm() {
  const { loading, setPrefs, setItinerary, setLoading, setSelectedDay } = useStore();

  const [destination, setDestination] = useState("");
  const [numDays, setNumDays] = useState(3);
  const [numTravelers, setNumTravelers] = useState(2);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [budgetTier, setBudgetTier] = useState<BudgetTier>("mid");
  const [budgetTotal, setBudgetTotal] = useState(0);
  const [vibes, setVibes] = useState<VibeTag[]>([]);
  const [pace, setPace] = useState<"relaxed" | "balanced" | "packed">("balanced");
  const [mustInclude, setMustInclude] = useState("");
  const [avoid, setAvoid] = useState("");
  const [customInstructions, setCustomInstructions] = useState("");

  const datesSet = Boolean(dateRange?.from && dateRange?.to);
  const canSubmit = destination.trim().length > 0 && vibes.length > 0;

  function handleDateChange(range: DateRange | undefined, derivedDays?: number) {
    setDateRange(range);
    if (derivedDays && derivedDays > 0) setNumDays(Math.min(14, derivedDays));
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
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingState />;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <HeroSection />
      <DestinationInput value={destination} onChange={setDestination} />
      <div className="grid grid-cols-2 gap-4">
        <Stepper
          label="Days"
          value={numDays}
          min={1}
          max={14}
          onChange={setNumDays}
          disabled={datesSet}
          note={datesSet ? "Set by dates" : undefined}
        />
        <Stepper label="Travelers" value={numTravelers} min={1} max={10} onChange={setNumTravelers} />
      </div>
      <DateRangePicker dateRange={dateRange} onChange={handleDateChange} />
      <BudgetSelector value={budgetTier} onChange={setBudgetTier} />
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Total Budget (INR)</label>
        <input
          type="number"
          min={0}
          step={1000}
          value={budgetTotal}
          onChange={(e) => setBudgetTotal(Number(e.target.value))}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <VibePicker value={vibes} onChange={setVibes} />
      <PaceSelector value={pace} onChange={setPace} />
      <ConstraintsInputs
        mustInclude={mustInclude}
        avoid={avoid}
        onMustIncludeChange={setMustInclude}
        onAvoidChange={setAvoid}
      />
      <CustomInstructions value={customInstructions} onChange={setCustomInstructions} />
      <SubmitButton disabled={!canSubmit} />
    </form>
  );
}
