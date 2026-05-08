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
          center: { lat: 20, lng: 0 },
          zoom: 2,
          mapId: "DEMO_MAP_ID",
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
          zoomControl: true,
          zoomControlOptions: {
            position: google.maps.ControlPosition.RIGHT_BOTTOM,
          },
          backgroundColor: "#FBF7EE",
          gestureHandling: "greedy",
        });
      }

      // Clear markers + polyline
      markersRef.current.forEach((m) => {
        m.map = null;
      });
      markersRef.current = [];
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
        polylineRef.current = null;
      }

      if (!itinerary) return;

      const day = itinerary.days.find((d) => d.dayNumber === selectedDay);
      if (!day) return;

      const color = dayColor(selectedDay);
      const valid = day.activities.filter(
        (a) => !isNaN(Number(a.lat)) && !isNaN(Number(a.lng))
      );

      if (valid.length === 0) return;

      const { AdvancedMarkerElement } = (await importLibrary(
        "marker"
      )) as google.maps.MarkerLibrary;
      const bounds = new google.maps.LatLngBounds();

      valid.forEach((activity, i) => {
        const lat = Number(activity.lat);
        const lng = Number(activity.lng);

        // Warm editorial pin: cream filled, day-color outline, ink number
        const pin = document.createElement("div");
        pin.style.transform = "translateY(-3px)";
        pin.innerHTML = `
          <div style="position:relative; transform:translate(0,0); transition:transform 200ms cubic-bezier(0.16,1,0.3,1);">
            <svg xmlns="http://www.w3.org/2000/svg" width="34" height="42" viewBox="0 0 34 42">
              <defs>
                <filter id="shadow${i}" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="rgba(20,18,14,0.18)" />
                </filter>
              </defs>
              <g filter="url(#shadow${i})">
                <path d="M17 2 C 8.7 2, 2 8.7, 2 17 C 2 27, 17 40, 17 40 C 17 40, 32 27, 32 17 C 32 8.7, 25.3 2, 17 2 Z"
                      fill="#FBF7EE"
                      stroke="${color.hex}"
                      stroke-width="1.75" />
                <circle cx="17" cy="17" r="11" fill="${color.hex}" opacity="0.12" />
              </g>
              <text x="17" y="21" text-anchor="middle"
                    fill="${color.hex}"
                    font-size="13"
                    font-weight="600"
                    font-family="ui-monospace, SFMono-Regular, Menlo, monospace">
                ${i + 1}
              </text>
            </svg>
          </div>`;

        const marker = new AdvancedMarkerElement({
          position: { lat, lng },
          map: mapInstanceRef.current,
          content: pin,
          title: activity.title,
        });

        markersRef.current.push(marker);
        bounds.extend({ lat, lng });
      });

      // Polyline — thin, warm, day color at low opacity
      if (valid.length > 1) {
        polylineRef.current = new google.maps.Polyline({
          path: valid.map((a) => ({
            lat: Number(a.lat),
            lng: Number(a.lng),
          })),
          geodesic: true,
          strokeColor: color.hex,
          strokeOpacity: 0,
          icons: [
            {
              icon: {
                path: "M 0,-1 0,1",
                strokeOpacity: 0.7,
                strokeWeight: 2,
                scale: 3,
              },
              offset: "0",
              repeat: "12px",
            },
          ],
          map: mapInstanceRef.current,
        });
      }

      mapInstanceRef.current!.fitBounds(bounds, {
        top: 80,
        right: 80,
        bottom: 80,
        left: 80,
      });
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [itinerary, selectedDay]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full" />

      {/* Editorial overlay — top-left masthead for the active day */}
      {itinerary && (
        <div className="absolute top-5 left-5 paper-card-elevated px-4 py-3 max-w-[280px] pointer-events-none wf-reveal">
          <div className="flex items-center gap-2">
            <span
              className="inline-block size-2 rounded-full shrink-0"
              style={{ backgroundColor: dayColor(selectedDay).hex }}
            />
            <span className="label-cap">Day {selectedDay}</span>
          </div>
          <p className="font-display italic text-base leading-tight tracking-[-0.015em] text-ink mt-1 truncate">
            {itinerary.days.find((d) => d.dayNumber === selectedDay)?.theme}
          </p>
          <p className="text-[0.7rem] text-ink-muted mt-0.5 italic">
            {itinerary.days.find((d) => d.dayNumber === selectedDay)?.activities
              .length}{" "}
            stops, threaded by foot and metro
          </p>
        </div>
      )}

      {/* Compass mark, bottom-left */}
      <div className="absolute bottom-5 left-5 pointer-events-none">
        <span className="font-mono tabular text-[0.65rem] tracking-[0.15em] uppercase text-ink-muted/60 bg-paper/60 backdrop-blur-[1px] px-2 py-1 rounded">
          N ↑
        </span>
      </div>
    </div>
  );
}
