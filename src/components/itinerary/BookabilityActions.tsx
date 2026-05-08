"use client";
import { ArrowUpRight } from "lucide-react";
import { Itinerary } from "@/types/itinerary";

interface Props {
  itinerary: Itinerary;
  startDate?: string;
  endDate?: string;
}

export default function BookabilityActions({
  itinerary,
  startDate,
  endDate,
}: Props) {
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
    const stops = itinerary.days
      .slice(0, 9)
      .map((d) => d.activities[0])
      .filter(Boolean)
      .map((a) => `${a.lat},${a.lng}`);
    if (stops.length === 0)
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
    return `https://www.google.com/maps/dir/${stops.join("/")}`;
  }

  const linkClass =
    "group inline-flex items-center gap-1 text-[0.78rem] text-ink-soft hover:text-accent transition-colors";

  const links = [
    { href: flightsUrl(), label: "Flights" },
    { href: hotelsUrl(), label: "Hotels" },
    { href: mapsUrl(), label: "Map route" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-1.5">
      <span className="label-cap mr-2">Book around it</span>
      {links.map((link, i) => (
        <span key={link.label} className="inline-flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden className="text-rule-strong mx-0.5">
              ·
            </span>
          )}
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <span>{link.label}</span>
            <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:-translate-y-px transition-all" />
          </a>
        </span>
      ))}
    </div>
  );
}
