
import { GoogleGenAI, Type } from "@google/genai";
import { ActivityIdea, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateActivityIdea = async (ageGroup: string, interest: string, language: Language): Promise<ActivityIdea> => {
  const languageNames: Record<Language, string> = {
    en: 'English',
    ru: 'Russian',
    es: 'Spanish'
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest a creative, educational home activity for a child in the ${ageGroup} age group who is interested in ${interest}. 
    The response MUST be written in ${languageNames[language]}. 
    The activity should align with Balakai Daycare's nurturing curriculum.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          materials: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          learningOutcome: { type: Type.STRING }
        },
        required: ["title", "description", "materials", "learningOutcome"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
