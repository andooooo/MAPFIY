import { GoogleGenAI, Modality } from "@google/genai";

// Initialize the client
// API Key is injected via process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Converts a map image to a Theme Park isometric style.
 */
export const generateIsometricMap = async (base64Image: string): Promise<string> => {
  try {
    const prompt = "Convert this 2D map into a detailed isometric pixel art style city builder game view, specifically resembling the 1994 game 'Theme Park'. Convert landmarks into distinct isometric buildings, roads into pixelated streets, and parks into vibrant green zones. Keep the general layout but change the perspective to isometric. High contrast, vibrant colors, chunky pixel art aesthetic.";
    
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/png', // Assuming PNG for simplicity in handling
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const part = response.candidates?.[0]?.content?.parts?.[0];
    if (part && part.inlineData && part.inlineData.data) {
      return part.inlineData.data;
    }
    throw new Error("No image data returned from Gemini.");
  } catch (error) {
    console.error("Error generating isometric map:", error);
    throw error;
  }
};

/**
 * Edits an existing image based on a text prompt using Gemini 2.5 Flash Image.
 */
export const editImageWithPrompt = async (base64Image: string, editPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/png',
            },
          },
          {
            text: editPrompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const part = response.candidates?.[0]?.content?.parts?.[0];
    if (part && part.inlineData && part.inlineData.data) {
      return part.inlineData.data;
    }
    throw new Error("No image data returned from Gemini during edit.");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};