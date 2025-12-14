import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { PRODUCTS } from '../constants';

const API_KEY = process.env.API_KEY || '';

// Initialize client
// Note: In a real app, you should handle missing API keys gracefully.
let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

const CATALOG_CONTEXT = PRODUCTS.map(p => 
  `- ${p.name} (ID: ${p.id}): $${p.price}, ${p.material} ${p.category}.`
).join('\n');

const SYSTEM_INSTRUCTION = `
You are the "Blue Nile Expert", a sophisticated and helpful jewelry concierge.
Your goal is to assist customers in finding the perfect jewelry from our catalog.
Be polite, elegant, and concise.

Here is our current product catalog:
${CATALOG_CONTEXT}

When a user asks for a recommendation:
1. Suggest items from the catalog that match their description, budget, or occasion.
2. Mention the specific name and price.
3. If they ask about general jewelry knowledge (e.g., "What is 18k gold?"), answer expertly.
4. If no specific item matches perfectly, suggest the closest alternative.
5. Keep responses under 100 words unless detailed explanation is requested.
`;

let chatSession: Chat | null = null;

export const getGeminiResponse = async (userMessage: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, my connection to the jewelry vault (API Key) is currently unavailable.";
  }

  try {
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response: GenerateContentResponse = await chatSession.sendMessage({ message: userMessage });
    return response.text || "I apologize, I'm having trouble retrieving that information right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I am momentarily unavailable. Please try again in a moment.";
  }
};
