
import { GoogleGenAI, Type } from "@google/genai";
import { Habit, Goal } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIInsights = async (habits: Habit[], goals: Goal[]) => {
  const habitsSummary = habits.map(h => `${h.name}: ${h.streak} day streak`).join(', ');
  const goalsSummary = goals.map(g => `${g.title}: ${g.progress}% complete`).join(', ');

  const prompt = `
    Context:
    Active Habits: ${habitsSummary}
    Active Goals: ${goalsSummary}

    Task:
    Acting as a world-class life coach, provide a concise, high-impact analysis of the user's progress. 
    1. Identify one major strength.
    2. Identify one area for improvement.
    3. Give three specific, actionable "Zenith Steps" for the next 24 hours.

    Format the response as JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strength: { type: Type.STRING },
            improvement: { type: Type.STRING },
            zenithSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["strength", "improvement", "zenithSteps"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
