import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeminiModel } from "../types";

const apiKey = process.env.API_KEY;

// Initialize the client strictly with process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: apiKey });

/**
 * Generates the Business Plan text using Gemini.
 */
export const generateBusinessPlanLogic = async (
  focusArea: string,
  targetMarket: string
): Promise<string> => {
  try {
    const prompt = `
      Act as a world-class Venture Capitalist and Startup Founder. 
      Write a specific section of a Business Plan for a startup called "RestRoam".
      
      Concept: An on-demand autonomous mobile restroom service. Users summon a clean, high-tech toilet vehicle via an app.
      Target Market Strategy: ${targetMarket}
      
      Please write the section regarding: "${focusArea}".
      
      Format the output with Markdown. Be professional, persuasive, and data-driven where possible. 
      Focus on scalability, hygiene technology, and the "Uber for Toilets" business model specifically tailored for ${targetMarket}.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GeminiModel.TEXT,
      contents: prompt,
    });

    return response.text || "Failed to generate business plan section.";
  } catch (error) {
    console.error("Gemini Business Plan Error:", error);
    return `Error generating plan: ${error instanceof Error ? error.message : "Unknown error"}`;
  }
};

/**
 * Generates an image of the autonomous vehicle.
 */
export const generateVehicleDesign = async (
  style: string,
  features: string[] = []
): Promise<string | null> => {
  try {
    const featuresText = features.length > 0 ? `Incorporating specific features: ${features.join(', ')}.` : '';
    const prompt = `
      A photorealistic product design rendering of an autonomous mobile restroom vehicle named "RestRoam".
      Style: ${style}.
      ${featuresText}
      The vehicle should look like a compact, futuristic van or pod. 
      No driver's seat (autonomous). 
      Clean, hygienic white and teal color scheme. 
      Show it parked on a modern city street. 
      High quality, 4k, architectural visualization.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GeminiModel.IMAGE,
      contents: {
        parts: [{ text: prompt }]
      }
    });

    // Extract image from parts
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};

/**
 * Chat assistant for the founder logic.
 */
export const chatWithBusinessAdvisor = async (
  history: { role: "user" | "model"; parts: { text: string }[] }[],
  newMessage: string
) => {
  try {
    const chat = ai.chats.create({
      model: GeminiModel.TEXT,
      history: history,
      config: {
        systemInstruction: "You are a savvy startup advisor helping to build 'RestRoam', the autonomous toilet network. Keep answers concise and strategic."
      }
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having trouble connecting to the strategy server right now.";
  }
};
