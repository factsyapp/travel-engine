"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import TripForm from "@/components/TripForm";
import ItineraryView from "@/components/ItineraryView";
import MapView from "@/components/MapView";
import DisruptDialog from "@/components/DisruptDialog";
import { Button } from "@/components/ui/button";
import { Compass, Sparkles, RotateCcw } from "lucide-react";

export default function Home() {
  const { itinerary, reset } = useStore();
  const [disruptOpen, setDisruptOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <header className="border-b bg-white px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-600" />
          <h1 className="text-base font-semibold tracking-tight">Wayfind</h1>
          <span className="text-xs text-slate-400 ml-1">AI Travel Planning</span>
        </div>
        {itinerary && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              New trip
            </Button>
            <Button
              size="sm"
              onClick={() => setDisruptOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Disrupt my trip
            </Button>
          </div>
        )}
      </header>

      <main className="flex-1 grid grid-cols-[2fr_3fr] overflow-hidden min-h-0">
        <section className="overflow-y-auto p-6 border-r bg-white">
          {itinerary ? <ItineraryView /> : <TripForm />}
        </section>
        <section className="relative">
          <MapView />
        </section>
      </main>

      <DisruptDialog open={disruptOpen} onOpenChange={setDisruptOpen} />
    </div>
  );
}
