import { create } from "zustand";
import { Itinerary, TripPreferences } from "@/types/itinerary";

interface Store {
  prefs: TripPreferences | null;
  itinerary: Itinerary | null;
  loading: boolean;
  loadingMessage: string;
  selectedDay: number;
  setPrefs: (p: TripPreferences) => void;
  setItinerary: (i: Itinerary | null) => void;
  setLoading: (b: boolean, msg?: string) => void;
  setSelectedDay: (n: number) => void;
  reset: () => void;
}

export const useStore = create<Store>((set) => ({
  prefs: null,
  itinerary: null,
  loading: false,
  loadingMessage: "",
  selectedDay: 1,
  setPrefs: (prefs) => set({ prefs }),
  setItinerary: (itinerary) => set({ itinerary }),
  setLoading: (loading, loadingMessage = "") => set({ loading, loadingMessage }),
  setSelectedDay: (selectedDay) => set({ selectedDay }),
  reset: () => set({ prefs: null, itinerary: null, selectedDay: 1, loading: false }),
}));
