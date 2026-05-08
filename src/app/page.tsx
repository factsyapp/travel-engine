"use client";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import TripForm from "@/components/form/TripForm";
import ItineraryView from "@/components/ItineraryView";
import MapView from "@/components/MapView";
import DisruptDialog from "@/components/DisruptDialog";
import AlertsPanel from "@/components/alerts/AlertsPanel";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { detectAlerts } from "@/lib/alerts";
import { computeNowContext } from "@/lib/format";

function Wordmark({ subtitle }: { subtitle?: string }) {
  return (
    <div className="flex items-baseline gap-3 min-w-0">
      <span className="font-display text-[1.35rem] leading-none tracking-[-0.02em] text-ink shrink-0">
        Wayfind
        <span className="ml-0.5 text-accent">.</span>
      </span>
      {subtitle && (
        <>
          <span className="hidden md:block h-px w-6 bg-rule-strong shrink-0" />
          <span className="hidden md:block label-cap text-ink-muted truncate">
            {subtitle}
          </span>
        </>
      )}
    </div>
  );
}

export default function Home() {
  const { itinerary, reset, weatherByDay, demoMode, setDemoMode, prefs } =
    useStore();
  const [disruptOpen, setDisruptOpen] = useState(false);
  const [prefilledDisruption, setPrefilledDisruption] = useState<
    string | undefined
  >(undefined);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);
  void tick;

  function handleAdaptFromAlert(prompt: string) {
    setPrefilledDisruption(prompt);
    setDisruptOpen(true);
  }

  function handleDisruptOpenChange(open: boolean) {
    setDisruptOpen(open);
    if (!open) setPrefilledDisruption(undefined);
  }

  if (!itinerary) {
    return (
      <div className="min-h-screen bg-paper text-ink relative">
        <header className="absolute inset-x-0 top-0 z-20 px-8 py-6 flex items-center justify-between">
          <Wordmark subtitle="A travel journal, written by machine" />
          <span className="hidden sm:flex items-center gap-2 label-cap">
            <span className="h-px w-8 bg-rule-strong" />
            Vol. 01
          </span>
        </header>

        <main className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16">
          <div className="w-full max-w-3xl">
            <TripForm />
          </div>
        </main>

        <footer className="absolute inset-x-0 bottom-0 px-8 py-5 flex items-center justify-between text-xs text-ink-muted">
          <span className="label-cap">Issued by a small, attentive machine</span>
          <span className="font-mono tabular text-[0.7rem]">№ 2026 · 05</span>
        </footer>
      </div>
    );
  }

  const nowInput = {
    ...itinerary,
    startDate: prefs?.startDate,
    endDate: prefs?.endDate,
  };
  let forcedDate: Date | undefined = undefined;
  if (demoMode && prefs?.startDate) {
    const d = new Date(prefs.startDate);
    d.setDate(d.getDate() + 1);
    d.setHours(11, 30, 0, 0);
    forcedDate = d;
  }
  const nowContext = computeNowContext(nowInput, forcedDate);
  const alerts = detectAlerts(itinerary, weatherByDay, nowContext);

  return (
    <div className="h-screen flex flex-col bg-paper">
      <header className="border-b border-rule bg-paper/95 backdrop-blur-[2px] px-6 py-3.5 flex items-center justify-between shrink-0">
        <Wordmark subtitle={itinerary.destination} />

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setDemoMode(!demoMode)}
            title={
              demoMode
                ? "Demo mode is on — simulating Day 2, 11:30am"
                : "Enable demo mode (simulates Day 2, 11:30am)"
            }
            className={`group inline-flex items-center gap-1.5 text-[0.7rem] tracking-[0.12em] uppercase font-medium px-2.5 h-8 rounded-md transition-colors ${
              demoMode
                ? "bg-accent-tint text-accent-deep"
                : "text-ink-muted hover:text-ink hover:bg-paper-deep"
            }`}
          >
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                demoMode ? "bg-accent" : "bg-rule-strong"
              }`}
            />
            Demo
          </button>

          <span className="mx-1 h-5 w-px bg-rule" />

          <AlertsPanel alerts={alerts} onAdapt={handleAdaptFromAlert} />

          <Button
            variant="ghost"
            size="sm"
            onClick={reset}
            className="text-ink-muted hover:text-ink"
          >
            <RotateCcw />
            New trip
          </Button>

          <Button
            variant="accent"
            size="sm"
            onClick={() => setDisruptOpen(true)}
          >
            Disrupt
            <ArrowUpRight />
          </Button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[minmax(420px,2fr)_3fr] overflow-hidden min-h-0">
        <section className="overflow-y-auto bg-paper">
          <div className="px-7 py-7 max-w-[640px]">
            <ItineraryView />
          </div>
        </section>
        <section className="relative bg-paper-deep border-l border-rule">
          <MapView />
        </section>
      </main>

      <DisruptDialog
        open={disruptOpen}
        onOpenChange={handleDisruptOpenChange}
        prefilledDisruption={prefilledDisruption}
      />
    </div>
  );
}
