import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY missing");
export const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const itinerarySchema = {
  type: SchemaType.OBJECT,
  properties: {
    destination: { type: SchemaType.STRING },
    totalDays: { type: SchemaType.INTEGER },
    totalEstimatedCost: { type: SchemaType.NUMBER },
    summary: { type: SchemaType.STRING },
    days: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          dayNumber: { type: SchemaType.INTEGER },
          theme: { type: SchemaType.STRING },
          totalEstimatedCost: { type: SchemaType.NUMBER },
          activities: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                id: { type: SchemaType.STRING },
                startTime: { type: SchemaType.STRING },
                endTime: { type: SchemaType.STRING },
                title: { type: SchemaType.STRING },
                description: { type: SchemaType.STRING },
                placeName: { type: SchemaType.STRING },
                lat: { type: SchemaType.NUMBER },
                lng: { type: SchemaType.NUMBER },
                estimatedCost: { type: SchemaType.NUMBER },
                category: { type: SchemaType.STRING },
              },
              required: ["id","startTime","endTime","title","description","placeName","lat","lng","estimatedCost","category"],
            },
          },
        },
        required: ["dayNumber","theme","activities","totalEstimatedCost"],
      },
    },
  },
  required: ["destination","totalDays","totalEstimatedCost","summary","days"],
};

export function getItineraryModel() {
  return genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: itinerarySchema as any,
      temperature: 0.7,
    },
  });
}
