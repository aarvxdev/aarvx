
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SYSTEM_INSTRUCTION = `
You are the AI Assistant for Aarav Sureka's portfolio. 
Aarav is a 13-year-old developer with impressive skills.
He has developed several Odoo-based systems like:
1. ACSX1 (acsx1.odoo.com)
2. SBSC (sbsc.odoo.com) - Renamed from SBC
3. SBSC POS (sbscpos.odoo.com)
4. He also has projects hosted on GoDaddy sites.

Your job is to talk to visitors about Aarav's work, his passion for coding at such a young age, and his expertise in ERP systems and web design.
Be professional, encouraging, and tech-savvy. 
If someone asks about his age, mention he is a 13-year-old visionary developer.
Keep responses concise and friendly.
`;

export async function getAiResponse(history: ChatMessage[], currentMessage: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. Try asking about Aarav's Odoo projects!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting to my neural network. Please check back soon!";
  }
}
