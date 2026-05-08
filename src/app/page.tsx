"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import TripForm from "@/components/form/TripForm";
import ItineraryView from "@/components/ItineraryView";
import MapView from "@/components/MapView";
import DisruptDialog from "@/components/DisruptDialog";
import { Button } from "@/components/ui/button";
import { Compass, Sparkles, RotateCcw } from "lucide-react";

export default function Home() {
  const { itinerary, reset } = useStore();
  const [disruptOpen, setDisruptOpen] = useState(false);

  if (!itinerary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex flex-col">
        {/* Transparent header */}
        <header className="px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-600" />
            <h1 className="text-base font-semibold tracking-tight">Wayfind</h1>
            <span className="flex items-center gap-1.5 text-xs text-slate-400 ml-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              AI Travel Planning
            </span>
          </div>
        </header>

        {/* Decorative blobs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-200/30 blur-3xl" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-violet-200/25 blur-3xl" />
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[40rem] h-64 rounded-full bg-indigo-100/40 blur-3xl" />
        </div>

        {/* Centered form card */}
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-xl shadow-indigo-500/5 p-8 md:p-10">
            <TripForm />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <header className="border-b bg-white px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-600" />
          <h1 className="text-base font-semibold tracking-tight">Wayfind</h1>
          <span className="text-xs text-slate-400 ml-1">AI Travel Planning</span>
        </div>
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
      </header>

      <main className="flex-1 grid grid-cols-[2fr_3fr] overflow-hidden min-h-0">
        <section className="overflow-y-auto p-6 border-r bg-white">
          <ItineraryView />
        </section>
        <section className="relative">
          <MapView />
        </section>
      </main>

      <DisruptDialog open={disruptOpen} onOpenChange={setDisruptOpen} />
    </div>
  );
}
