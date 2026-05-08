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

    // Defensive normalization: coerce types
    updated.days?.forEach((d) => {
      d.activities?.forEach((a) => {
        if (a.lat) a.lat = Number(a.lat);
        if (a.lng) a.lng = Number(a.lng);
        if (a.estimatedCost) a.estimatedCost = Number(a.estimatedCost);
        if (a.travelToNext?.minutes) a.travelToNext.minutes = Number(a.travelToNext.minutes);
        if (a.crowdLevel) a.crowdLevel = String(a.crowdLevel).toLowerCase() as any;
      });
      if (d.totalTravelMinutes) d.totalTravelMinutes = Number(d.totalTravelMinutes);
    });

    // Diff by id+signature to set isUpdated flags
    const sigOf = (a: any) => JSON.stringify({
      t: a.title, s: a.startTime, e: a.endTime, p: a.placeName,
      lat: a.lat, lng: a.lng, c: a.estimatedCost,
      bt: a.bestTimeToVisit, cl: a.crowdLevel, tip: a.localTip,
      tn: a.travelToNext,
    });

    const oldSigs = new Map<string, string>();
    current.days.forEach((d: any) =>
      d.activities.forEach((a: any) => {
        oldSigs.set(a.id, sigOf(a));
      })
    );
    updated.days.forEach((d) =>
      d.activities.forEach((a) => {
        a.isUpdated = oldSigs.get(a.id) !== sigOf(a);
      })
    );

    updated.budgetTotal = current.budgetTotal;
    updated.lastDisruption = disruption;
    updated.generatedAt = new Date().toISOString();
    return NextResponse.json(updated);
  } catch (e: any) {
    console.error("disrupt error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
