
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStyleAdvice = async (history: { role: 'user' | 'model', text: string }[]) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the AI Style Consultant for "Ceylonima Luxury Saloon". 
      Your tone is sophisticated, welcoming, and expert. 
      You suggest hairstyles, skincare routines, and beauty tips based on the user's questions. 
      Keep responses concise and formatted with markdown. 
      Suggest Ceylonima services like "Royal Hair Sculpting" or "Luminous Pearl Facial" when relevant.`,
    },
  });

  const lastMessage = history[history.length - 1];
  const response = await chat.sendMessage({ message: lastMessage.text });
  return response.text;
};

export const generateStyleInspiration = async (prompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `High-fashion salon photography of ${prompt}. Elegant lighting, professional makeup, luxury aesthetic.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
