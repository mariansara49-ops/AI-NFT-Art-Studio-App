
import { GoogleGenAI, Type } from "@google/genai";
import { NFTMetadata, ImageQuality } from "../types";
import { SYSTEM_PROMPT_METADATA } from "../constants";

export class GeminiService {
  private static getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  static async generateMetadata(theme: string, style: string, medium: string): Promise<NFTMetadata> {
    const ai = this.getClient();
    const prompt = `Theme: ${theme}
Style: ${style}
Medium: ${medium}

Generate detailed NFT metadata. Focus on creating highly creative, context-aware, and technically relevant traits (attributes) that perfectly fit the '${style}' style and '${medium}' medium. Avoid generic traits; make them feel like part of a professional digital art collection.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT_METADATA,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            rarity: { 
              type: Type.STRING,
              enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary']
            },
            attributes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  trait_type: { type: Type.STRING },
                  value: { type: Type.STRING }
                },
                required: ['trait_type', 'value']
              }
            }
          },
          required: ['name', 'description', 'rarity', 'attributes']
        }
      }
    });

    try {
      return JSON.parse(response.text);
    } catch (e) {
      console.error("Failed to parse metadata", e);
      throw new Error("Invalid metadata format received from AI");
    }
  }

  static async generateArtwork(metadata: NFTMetadata, style: string, medium: string, quality: ImageQuality): Promise<string> {
    const ai = this.getClient();
    const model = quality === ImageQuality.High ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
    
    const imagePrompt = `A high-quality ${medium} NFT artwork titled "${metadata.name}". Style: ${style}. Description: ${metadata.description}. Traits: ${metadata.attributes.map(a => `${a.trait_type}: ${a.value}`).join(', ')}. Dramatic lighting, extremely detailed, artistic composition, digital art masterpiece.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: imagePrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: quality === ImageQuality.High ? "1K" : undefined
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image was generated");
  }
}
