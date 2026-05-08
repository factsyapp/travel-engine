import { NextRequest, NextResponse } from "next/server";
import { getItineraryModel } from "@/lib/gemini";
import { buildDisruptPrompt } from "@/lib/prompts";
import { Itinerary } from "@/types/itinerary";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { current, disruption } = await req.json();
    const model = getItineraryModel();
    const result = await model.generateContent(buildDisruptPrompt(current, disruption));
    const raw = result.response.text();
    const updated: Itinerary = JSON.parse(raw);

    // Coerce lat/lng
    updated.days?.forEach((d) =>
      d.activities?.forEach((a) => {
        a.lat = Number(a.lat);
        a.lng = Number(a.lng);
      })
    );

    // Diff by id+signature to set isUpdated flags
    const oldSigs = new Map<string, string>();
    current.days.forEach((d: any) =>
      d.activities.forEach((a: any) => {
        oldSigs.set(a.id, JSON.stringify({ t: a.title, s: a.startTime, e: a.endTime, p: a.placeName, lat: a.lat, lng: a.lng }));
      })
    );
    updated.days.forEach((d) =>
      d.activities.forEach((a) => {
        const sig = JSON.stringify({ t: a.title, s: a.startTime, e: a.endTime, p: a.placeName, lat: a.lat, lng: a.lng });
        a.isUpdated = oldSigs.get(a.id) !== sig;
      })
    );

    updated.lastDisruption = disruption;
    updated.generatedAt = new Date().toISOString();
    return NextResponse.json(updated);
  } catch (e: any) {
    console.error("disrupt error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
