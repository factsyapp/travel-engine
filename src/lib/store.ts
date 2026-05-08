import { create } from "zustand";
import { Itinerary, TripPreferences } from "@/types/itinerary";
import { DayWeather } from "@/lib/weather";

interface Store {
  prefs: TripPreferences | null;
  itinerary: Itinerary | null;
  loading: boolean;
  loadingMessage: string;
  selectedDay: number;
  weatherByDay: Record<number, DayWeather> | null;
  weatherLoading: boolean;
  demoMode: boolean;
  setPrefs: (p: TripPreferences) => void;
  setItinerary: (i: Itinerary | null) => void;
  setLoading: (b: boolean, msg?: string) => void;
  setSelectedDay: (n: number) => void;
  setWeather: (w: Record<number, DayWeather> | null) => void;
  setWeatherLoading: (b: boolean) => void;
  setDemoMode: (b: boolean) => void;
  reset: () => void;
}

export const useStore = create<Store>((set) => ({
  prefs: null,
  itinerary: null,
  loading: false,
  loadingMessage: "",
  selectedDay: 1,
  weatherByDay: null,
  weatherLoading: false,
  demoMode: false,
  setPrefs: (prefs) => set({ prefs }),
  setItinerary: (itinerary) => set({ itinerary }),
  setLoading: (loading, loadingMessage = "") => set({ loading, loadingMessage }),
  setSelectedDay: (selectedDay) => set({ selectedDay }),
  setWeather: (weatherByDay) => set({ weatherByDay }),
  setWeatherLoading: (weatherLoading) => set({ weatherLoading }),
  setDemoMode: (demoMode) => set({ demoMode }),
  reset: () => set({ prefs: null, itinerary: null, selectedDay: 1, loading: false, weatherByDay: null, weatherLoading: false, demoMode: false }),
}));
