
import { GoogleGenAI, Chat } from "@google/genai";
import { STORE_NAME } from '../constants';
import { Product } from '../types';

let chatSession: Chat | null = null;

const getSystemInstruction = (products: Product[]): string => {
  const productContext = products.map(p => 
    `- ${p.name} (S/ ${p.price}): ${p.description}`
  ).join('\n');

  return `Eres un asistente de ventas virtual experto para "${STORE_NAME}".
  
  Catálogo actualizado:
  ${productContext}
  
  Reglas:
  1. Sé breve y amigable.
  2. Menciona precios en Soles (S/).
  3. Si no tenemos algo, ofrece una alternativa del catálogo.
  4. Anima a comprar por WhatsApp.`;
};

// Fix: Initialize GoogleGenAI using process.env.API_KEY directly as per SDK guidelines
export const initializeChat = (products: Product[]): void => {
  try {
    if (!process.env.API_KEY) return;

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(products),
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Error inicializando Gemini:", error);
  }
};

export const sendMessageToAI = async (message: string, currentProducts: Product[]): Promise<string> => {
  if (!chatSession) {
    initializeChat(currentProducts);
    if (!chatSession) return "Asistente no disponible. Contacta por WhatsApp.";
  }

  try {
    const response = await chatSession.sendMessage({ message });
    // Fix: Access .text property directly (it is not a method)
    return response.text || "No pude procesar la respuesta.";
  } catch (error) {
    return "Error de conexión. Intenta de nuevo.";
  }
};
