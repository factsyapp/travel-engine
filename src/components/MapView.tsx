"use client";
import { useEffect, useRef } from "react";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import { useStore } from "@/lib/store";
import { dayColor } from "@/lib/constants";

export default function MapView() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const polylineRef = useRef<google.maps.Polyline | null>(null);
  const { itinerary, selectedDay } = useStore();

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!mapRef.current) return;
      if (!mapInstanceRef.current) {
        setOptions({ key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY! });
        await importLibrary("maps");
        if (cancelled || !mapRef.current) return;
        mapInstanceRef.current = new google.maps.Map(mapRef.current, {
          center: { lat: 20, lng: 0 }, zoom: 2, mapId: "DEMO_MAP_ID",
          mapTypeControl: false, fullscreenControl: false, streetViewControl: false,
          zoomControl: true, zoomControlOptions: { position: google.maps.ControlPosition.RIGHT_BOTTOM },
          backgroundColor: "#F7F7F7", gestureHandling: "greedy",
        });
      }
      markersRef.current.forEach((m) => { m.map = null; });
      markersRef.current = [];
      if (polylineRef.current) { polylineRef.current.setMap(null); polylineRef.current = null; }
      if (!itinerary) return;
      const day = itinerary.days.find((d) => d.dayNumber === selectedDay);
      if (!day) return;
      const color = dayColor(selectedDay);
      const valid = day.activities.filter((a) => !isNaN(Number(a.lat)) && !isNaN(Number(a.lng)));
      if (valid.length === 0) return;
      const { AdvancedMarkerElement } = (await importLibrary("marker")) as google.maps.MarkerLibrary;
      const bounds = new google.maps.LatLngBounds();
      valid.forEach((activity, i) => {
        const lat = Number(activity.lat);
        const lng = Number(activity.lng);
        const pin = document.createElement("div");
        pin.innerHTML = `<div style="position:relative"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40"><defs><filter id="s${i}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="rgba(0,0,0,0.2)"/></filter></defs><g filter="url(#s${i})"><path d="M16 2C8.3 2 2 8.3 2 16c0 10 14 22 14 22s14-12 14-22C30 8.3 23.7 2 16 2z" fill="${color.hex}" stroke="white" stroke-width="1.5"/></g><text x="16" y="20" text-anchor="middle" fill="white" font-size="13" font-weight="700" font-family="system-ui,sans-serif">${i + 1}</text></svg></div>`;
        const marker = new AdvancedMarkerElement({ position: { lat, lng }, map: mapInstanceRef.current, content: pin, title: activity.title });
        markersRef.current.push(marker);
        bounds.extend({ lat, lng });
      });
      if (valid.length > 1) {
        polylineRef.current = new google.maps.Polyline({
          path: valid.map((a) => ({ lat: Number(a.lat), lng: Number(a.lng) })),
          geodesic: true, strokeColor: color.hex, strokeOpacity: 0,
          icons: [{ icon: { path: "M 0,-1 0,1", strokeOpacity: 0.6, strokeWeight: 2, scale: 3 }, offset: "0", repeat: "12px" }],
          map: mapInstanceRef.current,
        });
      }
      mapInstanceRef.current!.fitBounds(bounds, { top: 80, right: 80, bottom: 80, left: 80 });
    }
    run();
    return () => { cancelled = true; };
  }, [itinerary, selectedDay]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full" />
      {itinerary && (
        <div className="absolute top-4 left-4 paper-card-elevated px-4 py-3 max-w-[260px] pointer-events-none wf-reveal">
          <div className="flex items-center gap-2">
            <span className="inline-block size-2.5 rounded-full shrink-0" style={{ backgroundColor: dayColor(selectedDay).hex }} />
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Day {selectedDay}</span>
          </div>
          <p className="font-semibold text-sm text-ink mt-1 truncate">
            {itinerary.days.find((d) => d.dayNumber === selectedDay)?.theme}
          </p>
          <p className="text-xs text-ink-muted mt-0.5">
            {itinerary.days.find((d) => d.dayNumber === selectedDay)?.activities.length} stops planned
          </p>
        </div>
      )}
    </div>
  );
}
