
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getEventRecommendations = async (userInput: string, events: any[]) => {
  try {
    const context = events.map(e => `${e.title} at ${e.venueName} on ${e.dateTime}`).join('\n');
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User asks: "${userInput}". \n\nAvailable Sydney Events:\n${context}\n\nRecommend the best matching events. Be friendly and concise. Use markdown for the event titles.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again soon!";
  }
};

export const simulateScraper = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate 3-5 realistic upcoming Sydney events. Return them as a JSON array.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              dateTime: { type: Type.STRING },
              venueName: { type: Type.STRING },
              venueAddress: { type: Type.STRING },
              description: { type: Type.STRING },
              category: { type: Type.STRING },
              sourceName: { type: Type.STRING },
              imageUrl: { type: Type.STRING },
              originalEventUrl: { type: Type.STRING }
            },
            required: ["title", "dateTime", "venueName", "sourceName"]
          }
        }
      }
    });
    
    const raw = response.text || "[]";
    const parsed = JSON.parse(raw);
    
    return parsed.map((e: any) => ({
      ...e,
      id: Math.random().toString(36).substr(2, 9),
      city: "Sydney",
      lastScrapedAt: new Date().toISOString(),
      status: "new",
      hash: btoa(e.title + e.dateTime) // Simple hash simulation
    }));
  } catch (error) {
    console.error("Scraper Simulation Error:", error);
    return [];
  }
};
