
import { GoogleGenAI } from "@google/genai";

export const generateThemeBackground = async (prompt: string): Promise<string | null> => {
  try {
    // Standard initialization using named parameters and environment variable directly
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-2.5-flash-image for artistic backgrounds
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Create a beautiful, professional, high-resolution header image for a 12-month annual calendar. 
            The theme is: ${prompt}. The image should be elegant, minimalist, and suitable for a top banner. 
            Avoid text in the image. High-end artistic style. Aspect ratio 16:9.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating background:", error);
    return null;
  }
};
