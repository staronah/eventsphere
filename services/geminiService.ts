
import { GoogleGenAI, Type } from "@google/genai";
import { Hall, Vendor } from "../types";

// Always use direct process.env.API_KEY reference for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getConciergeResponse = async (
  message: string, 
  availableHalls: Hall[],
  availableVendors: Vendor[] = [] // Optional vendors context
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: `You are EventSphere Nigeria's AI Concierge. You help Nigerians find perfect event spaces AND vendors (photographers, caterers, ushers, cleaners, etc.).
        
        Available Spaces: ${JSON.stringify(availableHalls)}.
        Available Vendors: ${JSON.stringify(availableVendors)}.
        
        Guidelines:
        1. When a user mentions an event (e.g., a wedding), suggest both a venue AND relevant services (like a photographer or caterer).
        2. Use local context: mention "Jollof rice catering", "Aso Ebi photography shots", "Professional security for VIPs".
        3. Mention specific vendors by name if they fit the location or budget.
        4. Always respond with a warm Nigerian professional tone. Use Markdown.`,
      },
    });
    return response.text || "E pele, I couldn't process that. Would you like to see our venues or our list of premium photographers and caterers?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our concierge is currently busy assisting another host. Please browse our listings manually!";
  }
};