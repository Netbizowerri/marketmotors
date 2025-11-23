import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in environment variables");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateCarDescription = async (make: string, model: string, year: number, condition: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "AI Service Unavailable: Missing API Key.";

  try {
    const prompt = `Write a professional, persuasive, and SEO-optimized sales description for a car listing. 
    Details: ${year} ${make} ${model}. Condition: ${condition}.
    Keep it under 150 words. Focus on reliability and key features typical for this model.
    Do not invent specific damage details, keep it general but attractive.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating description. Please write manually.";
  }
};

export const estimateMarketPrice = async (make: string, model: string, year: number): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "";

  try {
    const prompt = `Provide a very short estimated price range in Nigerian Naira (₦) for a used ${year} ${make} ${model} in Nigeria. 
    Format: "Estimated Market Value: ₦X.Xm - ₦Y.Ym". Just the text.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "";
  } catch (error) {
    return "";
  }
};
