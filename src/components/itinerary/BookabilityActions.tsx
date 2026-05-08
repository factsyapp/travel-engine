"use client";
import { ArrowUpRight } from "lucide-react";
import { Itinerary } from "@/types/itinerary";

interface Props { itinerary: Itinerary; startDate?: string; endDate?: string; }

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
    const stops = itinerary.days.slice(0, 9).map((d) => d.activities[0]).filter(Boolean).map((a) => `${a.lat},${a.lng}`);
    if (stops.length === 0) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
    return `https://www.google.com/maps/dir/${stops.join("/")}`;
  }

  const links = [
    { href: flightsUrl(), label: "Flights" },
    { href: hotelsUrl(), label: "Hotels" },
    { href: mapsUrl(), label: "Map route" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-ink-muted mr-1">Quick links</span>
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-ink bg-paper-deep hover:bg-surface-strong px-3 py-1.5 rounded-full transition-colors">
          {link.label}
          <ArrowUpRight className="w-3 h-3 opacity-50" />
        </a>
      ))}
    </div>
  );
}
