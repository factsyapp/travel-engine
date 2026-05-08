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
        });
      }

      // Clear existing markers and polyline
      markersRef.current.forEach((m) => { m.map = null; });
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

      const { AdvancedMarkerElement } = await importLibrary("marker") as google.maps.MarkerLibrary;
      const bounds = new google.maps.LatLngBounds();

      valid.forEach((activity, i) => {
        const lat = Number(activity.lat);
        const lng = Number(activity.lng);

        const pin = document.createElement("div");
        pin.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="${color.hex}" stroke="white" stroke-width="2"/><text x="16" y="21" text-anchor="middle" fill="white" font-size="13" font-weight="bold" font-family="Arial,sans-serif">${i + 1}</text></svg>`;

        const marker = new AdvancedMarkerElement({
          position: { lat, lng },
          map: mapInstanceRef.current,
          content: pin,
          title: activity.title,
        });

        markersRef.current.push(marker);
        bounds.extend({ lat, lng });
      });

      if (valid.length > 1) {
        polylineRef.current = new google.maps.Polyline({
          path: valid.map((a) => ({ lat: Number(a.lat), lng: Number(a.lng) })),
          geodesic: true,
          strokeColor: color.hex,
          strokeOpacity: 0.7,
          strokeWeight: 2,
          map: mapInstanceRef.current,
        });
      }

      mapInstanceRef.current!.fitBounds(bounds, 60);
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [itinerary, selectedDay]);

  return <div ref={mapRef} className="w-full h-full" />;
}
