import { NextRequest, NextResponse } from "next/server";
import { getItineraryModel } from "@/lib/gemini";
import { buildGeneratePrompt } from "@/lib/prompts";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const prefs = await req.json();
    const model = getItineraryModel();
    const result = await model.generateContent(buildGeneratePrompt(prefs));
    const raw = result.response.text();
    const itinerary = JSON.parse(raw);
    // Coerce lat/lng in case Gemini returns strings
    itinerary.days?.forEach((d: any) =>
      d.activities?.forEach((a: any) => {
        a.lat = Number(a.lat);
        a.lng = Number(a.lng);
      })
    );
    itinerary.generatedAt = new Date().toISOString();
    return NextResponse.json(itinerary);
  } catch (e: any) {
    console.error("generate error:", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
