import { runWithFallback } from "./geminiFallback";
import { UserData } from "@/store/useEcoStore";
import DOMPurify from 'isomorphic-dompurify';

/**
 * Interface for personalized sustainability advice.
 */
export interface Advice {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  co2Saving: string;
  why: string;
  timeRequired: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
}

/**
 * Interface for the AI response structure.
 */
export interface AIResponse {
  advice: Advice[];
  motivation: string;
  environmentalIQ: number;
}

/**
 * Generates personalized sustainability advice using resilient AI models.
 * @param userData - The user's carbon footprint data.
 * @returns A structured AI response.
 */
export const generateSustainabilityAdvice = async (userData: UserData): Promise<AIResponse> => {
  const prompt = `
    As a Senior Sustainability Architect for CarbonIQ AI, analyze this user's carbon footprint and provide 3 actionable, high-impact, personalized recommendations.
    
    User Carbon Footprint: ${userData.score} tons CO2/year.
    Breakdown: 
    - Transport: ${userData.breakdown.transport}
    - Energy: ${userData.breakdown.energy}
    - Diet: ${userData.breakdown.diet}
    - Shopping: ${userData.breakdown.shopping}
    
    Format the response as STRICT JSON:
    {
      "advice": [
        { 
          "title": "...", 
          "description": "...", 
          "impact": "High/Medium/Low", 
          "co2Saving": "0.X tons",
          "why": "Explanation of why this is important for this specific user.",
          "timeRequired": "e.g. 1 hour, 1 week",
          "difficulty": "Easy/Moderate/Challenging"
        }
      ],
      "motivation": "...",
      "environmentalIQ": 0-100 score based on their profile
    }
  `;

  try {
    return await runWithFallback(async (model) => {
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleanedText = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleanedText);
      
      // Sanitize text fields
      parsed.motivation = DOMPurify.sanitize(parsed.motivation);
      parsed.advice = parsed.advice.map((a: Advice) => ({
        ...a,
        title: DOMPurify.sanitize(a.title),
        description: DOMPurify.sanitize(a.description),
        why: DOMPurify.sanitize(a.why),
      }));

      return parsed as AIResponse;
    });
  } catch (error) {
    console.error("Gemini API Ultimate Error:", error);
    return {
      advice: [
        { 
          title: "Switch to Renewable Energy", 
          description: "Transition your home to a 100% renewable energy provider.", 
          impact: "High", 
          co2Saving: "2.1 tons",
          why: "Energy consumption is a major contributor to your footprint.",
          timeRequired: "1 hour",
          difficulty: "Easy"
        },
        { 
          title: "Optimize Commute", 
          description: "Replace short car trips with walking or cycling.", 
          impact: "Medium", 
          co2Saving: "0.8 tons",
          why: "Transport emissions can be significantly reduced through lifestyle shifts.",
          timeRequired: "Daily habit",
          difficulty: "Moderate"
        },
        { 
          title: "Smart Thermostat", 
          description: "Install a smart thermostat to optimize home heating and cooling.", 
          impact: "Low", 
          co2Saving: "0.4 tons",
          why: "Small efficiency gains in heating lead to consistent savings.",
          timeRequired: "2 hours",
          difficulty: "Easy"
        }
      ],
      motivation: "Small changes in high-impact areas lead to major results.",
      environmentalIQ: 65
    };
  }
};

/**
 * Chat with the AI Sustainability Coach.
 * @param message - User message.
 * @param history - Conversation history.
 * @returns AI response text.
 */
export const chatWithCoach = async (message: string, history: { role: 'user' | 'model'; content: string }[]): Promise<string> => {
  try {
    return await runWithFallback(async (model) => {
      const chat = model.startChat({
        history: history.map(h => ({
          role: h.role,
          parts: [{ text: h.content }]
        })),
      });

      const result = await chat.sendMessage(message);
      return DOMPurify.sanitize(result.response.text());
    });
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm currently recalibrating my intelligence systems. Please try again in a moment.";
  }
};
