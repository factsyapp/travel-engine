"use client";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import TripForm from "@/components/form/TripForm";
import ItineraryView from "@/components/ItineraryView";
import MapView from "@/components/MapView";
import DisruptDialog from "@/components/DisruptDialog";
import AlertsPanel from "@/components/alerts/AlertsPanel";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, RotateCcw, Globe, MapPin, Star, Compass } from "lucide-react";
import { detectAlerts } from "@/lib/alerts";
import { computeNowContext } from "@/lib/format";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-accent">
        <Globe className="w-6 h-6" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-ink">
        wayfind
      </span>
    </div>
  );
}

const FEATURED_DESTINATIONS = [
  { name: "Santorini", country: "Greece", tag: "Islands" },
  { name: "Kyoto", country: "Japan", tag: "Culture" },
  { name: "Marrakech", country: "Morocco", tag: "Markets" },
  { name: "Bali", country: "Indonesia", tag: "Nature" },
  { name: "Paris", country: "France", tag: "Romance" },
  { name: "New York", country: "USA", tag: "City" },
];

function TravelPanel() {
  return (
    <div className="relative h-full overflow-hidden bg-[#1a1a2e]">
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/travel-panel.png"
        alt="Travel destinations"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Dark gradient overlay — stronger at bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />

      {/* Top branding */}
      <div className="absolute top-8 left-8 right-8">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-white/80" />
          <span className="text-white/80 text-sm font-medium tracking-wide">Powered by AI</span>
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 space-y-5">
        {/* Headline */}
        <div className="space-y-2">
          <p className="text-white/60 text-sm font-medium tracking-wide uppercase">Plan smarter</p>
          <h2 className="text-white text-3xl font-bold leading-tight">
            Your next adventure<br />starts here
          </h2>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            AI-crafted itineraries with real costs, local tips, and instant re-planning.
          </p>
        </div>

        {/* Destination pills */}
        <div className="flex flex-wrap gap-2">
          {FEATURED_DESTINATIONS.map((dest) => (
            <div
              key={dest.name}
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5"
            >
              <MapPin className="w-3 h-3 text-white/70 shrink-0" />
              <span className="text-white text-xs font-medium">{dest.name}</span>
              <span className="text-white/50 text-xs">· {dest.tag}</span>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div className="flex items-center gap-3 pt-1">
          <div className="flex -space-x-1.5">
            {["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"].map((color, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-white/30 flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: color }}
              >
                {["A", "M", "R", "S"][i]}
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-white/60 text-xs mt-0.5">Loved by 10,000+ travelers</p>
          </div>
        </div>
      </div>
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

  // ── Landing page: full-screen split ──────────────────────────────────────
  if (!itinerary) {
    return (
      <div className="h-screen flex flex-col overflow-hidden bg-paper text-ink">
        {/* Slim header */}
        <header className="shrink-0 px-6 md:px-8 py-3 flex items-center justify-between border-b border-rule bg-paper z-10">
          <Logo />
          <nav className="hidden sm:flex items-center gap-6 text-sm text-ink-soft">
            <span className="font-medium text-ink">Plan a trip</span>
          </nav>
        </header>

        {/* Two-column fill */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1fr] min-h-0">
          {/* Left: form */}
          <div className="overflow-y-auto flex flex-col">
          <div className="flex-1 px-8 md:px-12 py-6">
              <TripForm />
            </div>
          </div>

          {/* Right: travel panel — hidden on small screens */}
          <div className="hidden lg:block">
            <TravelPanel />
          </div>
        </div>
      </div>
    );
  }

  // ── Itinerary view ────────────────────────────────────────────────────────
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
      <header className="border-b border-rule bg-paper px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="hidden md:block h-5 w-px bg-rule" />
          <span className="hidden md:block text-sm text-ink-soft font-medium">
            {itinerary.destination}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDemoMode(!demoMode)}
            title={
              demoMode
                ? "Demo mode is on — simulating Day 2, 11:30am"
                : "Enable demo mode (simulates Day 2, 11:30am)"
            }
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 h-8 rounded-full transition-colors ${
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

          <AlertsPanel alerts={alerts} onAdapt={handleAdaptFromAlert} />

          <Button
            variant="ghost"
            size="sm"
            onClick={reset}
            className="text-ink-muted hover:text-ink rounded-full"
          >
            <RotateCcw />
            New trip
          </Button>

          <Button
            variant="accent"
            size="sm"
            onClick={() => setDisruptOpen(true)}
            className="rounded-full"
          >
            Disrupt
            <ArrowUpRight />
          </Button>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-[minmax(420px,2fr)_3fr] overflow-hidden min-h-0">
        <section className="overflow-y-auto bg-paper">
          <div className="px-6 py-6 max-w-[640px]">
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
