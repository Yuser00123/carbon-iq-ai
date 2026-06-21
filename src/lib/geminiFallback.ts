import { GoogleGenerativeAI, GenerativeModel, ChatSession } from "@google/generative-ai";

const MODELS = [
  "gemini-2.5-flash",
  "gemini-3.5-flash",
  "gemini-2.5-pro",
  "gemini-2.5-flash-lite"
];

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getResilientModel(): Promise<GenerativeModel> {
  return genAI.getGenerativeModel({ model: MODELS[0] });
}

export async function runWithFallback<T>(
  operation: (model: GenerativeModel) => Promise<T>
): Promise<T> {
  let lastError: Error | unknown;

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      return await operation(model);
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message.toLowerCase() : "";
      const isQuotaError = msg.includes("429") || msg.includes("quota");
      const isOverloaded = msg.includes("503") || msg.includes("overloaded");
      const isTimeout = msg.includes("timeout");

      if (isQuotaError || isOverloaded || isTimeout || msg.includes("api error")) {
        console.warn(`Model ${modelName} failed. Retrying with next model...`);
        lastError = error;
        continue;
      }

      throw error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("All Gemini models failed to process the request.");
}
