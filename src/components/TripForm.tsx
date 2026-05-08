"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { TripPreferences, BudgetTier, VibeTag } from "@/types/itinerary";
import { VIBES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles } from "lucide-react";

export default function TripForm() {
  const { loading, setPrefs, setItinerary, setLoading, setSelectedDay } = useStore();
  const [destination, setDestination] = useState("");
  const [numDays, setNumDays] = useState(3);
  const [numTravelers, setNumTravelers] = useState(2);
  const [budgetTier, setBudgetTier] = useState<BudgetTier>("mid");
  const [budgetTotal, setBudgetTotal] = useState(0);
  const [vibes, setVibes] = useState<VibeTag[]>([]);
  const [pace, setPace] = useState<"relaxed" | "balanced" | "packed">("balanced");
  const [customInstructions, setCustomInstructions] = useState("");

  function toggleVibe(vibe: VibeTag) {
    setVibes((prev) =>
      prev.includes(vibe)
        ? prev.filter((v) => v !== vibe)
        : prev.length < 4
        ? [...prev, vibe]
        : prev
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!destination.trim()) return;
    const prefs: TripPreferences = {
      destination: destination.trim(),
      numDays,
      numTravelers,
      budgetTier,
      budgetTotal,
      vibes,
      pace,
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

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="space-y-1">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-48" />
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-lg border border-slate-100 p-4 space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/4" />
              </div>
            </div>
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-5/6" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">Plan your trip</h2>
        <p className="text-sm text-slate-500">
          Tell us where you&apos;re going and how you want to travel.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="destination">Destination</Label>
        <Input
          id="destination"
          placeholder="Lisbon, Portugal"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="days">Days</Label>
          <Input
            id="days"
            type="number"
            min={1}
            max={10}
            value={numDays}
            onChange={(e) => setNumDays(Number(e.target.value))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="travelers">Travelers</Label>
          <Input
            id="travelers"
            type="number"
            min={1}
            max={10}
            value={numTravelers}
            onChange={(e) => setNumTravelers(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Budget Tier</Label>
        <div className="flex gap-2">
          {(["budget", "mid", "luxury"] as BudgetTier[]).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setBudgetTier(tier)}
              className={`flex-1 py-2 px-3 rounded-md border text-sm font-medium transition-all duration-200 ${
                budgetTier === tier
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {tier === "budget" ? "Budget" : tier === "mid" ? "Mid-range" : "Luxury"}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="budget-total">Total Budget (INR)</Label>
        <Input
          id="budget-total"
          type="number"
          min={0}
          step={1000}
          value={budgetTotal}
          onChange={(e) => setBudgetTotal(Number(e.target.value))}
        />
      </div>

      <div className="space-y-2">
        <Label>
          Vibes{" "}
          <span className="text-slate-400 font-normal text-xs">(pick up to 4)</span>
        </Label>
        <div className="flex flex-wrap gap-2">
          {VIBES.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => toggleVibe(value)}
              className={`px-3 py-1.5 rounded-full border text-sm transition-all duration-200 ${
                vibes.includes(value)
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="instructions">
          Custom instructions{" "}
          <span className="text-slate-400 font-normal text-xs">(optional)</span>
        </Label>
        <Textarea
          id="instructions"
          placeholder="No fish restaurants. Include a day trip to Sintra. Prefer walkable neighborhoods."
          value={customInstructions}
          onChange={(e) => setCustomInstructions(e.target.value)}
          rows={3}
          className="resize-none"
        />
      </div>

      <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
        <Sparkles className="w-4 h-4 mr-2" />
        Plan my trip
      </Button>
    </form>
  );
}
