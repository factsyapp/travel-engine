"use client";
import { Plane, Hotel, Map } from "lucide-react";
import { Itinerary } from "@/types/itinerary";

interface Props {
  itinerary: Itinerary;
  startDate?: string;
  endDate?: string;
}

export default function BookabilityActions({ itinerary, startDate, endDate }: Props) {
  const destination = itinerary.destination;

  function flightsUrl() {
    let q = `Flights to ${destination}`;
    if (startDate) q += ` ${startDate}`;
    return `https://www.google.com/travel/flights?q=${encodeURIComponent(q)}`;
  }

  function hotelsUrl() {
    let url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(destination)}`;
    if (startDate) url += `&checkin=${startDate}`;
    if (endDate) url += `&checkout=${endDate}`;
    return url;
  }

  function mapsUrl() {
    // Chain first activity from each day, cap at 9
    const stops = itinerary.days
      .slice(0, 9)
      .map((d) => d.activities[0])
      .filter(Boolean)
      .map((a) => `${a.lat},${a.lng}`);
    if (stops.length === 0) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
    return `https://www.google.com/maps/dir/${stops.join("/")}`;
  }

  const btnClass = "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors duration-150 border border-slate-200 hover:border-indigo-200";

  return (
    <div className="flex flex-wrap gap-2">
      <a href={flightsUrl()} target="_blank" rel="noopener noreferrer" className={btnClass}>
        <Plane className="w-3.5 h-3.5" />
        Find flights
      </a>
      <a href={hotelsUrl()} target="_blank" rel="noopener noreferrer" className={btnClass}>
        <Hotel className="w-3.5 h-3.5" />
        Browse hotels
      </a>
      <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={btnClass}>
        <Map className="w-3.5 h-3.5" />
        View on map
      </a>
    </div>
  );
}
