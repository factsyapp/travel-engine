import { NextRequest, NextResponse } from "next/server";
import { geocodeDestination, fetchWeather } from "@/lib/weather";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { destination, startDate, endDate, numDays } = await req.json();
    const geo = await geocodeDestination(destination);
    if (!geo) return NextResponse.json({ days: [] });

    const today = new Date().toISOString().split("T")[0];
    const start = startDate || today;
    const end = endDate || (() => {
      const d = new Date(start);
      d.setDate(d.getDate() + Math.max(0, (numDays ?? 3) - 1));
      return d.toISOString().split("T")[0];
    })();

    const days = await fetchWeather(geo.lat, geo.lng, start, end);
    return NextResponse.json({ days, lat: geo.lat, lng: geo.lng });
  } catch (e: any) {
    console.error("weather route error:", e);
    return NextResponse.json({ days: [] });
  }
}
