import { generateSustainabilityAdvice } from '@/lib/gemini';

// Mock the Google Generative AI SDK
const mockGenerateContent = jest.fn();

jest.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: jest.fn().mockImplementation(() => {
      return {
        getGenerativeModel: jest.fn().mockReturnValue({
          generateContent: (...args: any[]) => mockGenerateContent(...args),
          startChat: jest.fn().mockReturnValue({
            sendMessage: jest.fn().mockResolvedValue({ response: { text: () => "Hi" } })
          })
        })
      };
    })
  };
});

describe('Recommendation Engine', () => {
  const mockUserData = {
    onboarded: true,
    score: 10,
    breakdown: { transport: 4, energy: 3, diet: 2, shopping: 1 },
    history: [],
    goals: [],
    habits: [],
    completedActions: [],
    badges: [],
    xp: 0,
    level: 1,
    streak: 0,
    lastUpdate: ''
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('generates advice correctly using AI', async () => {
    mockGenerateContent.mockResolvedValue({
      response: {
        text: () => JSON.stringify({
          advice: [
            { title: "Test Advice", description: "Test Desc", impact: "High", co2Saving: "1.0 tons", why: "Reason", timeRequired: "1h", difficulty: "Easy" }
          ],
          motivation: "Keep going!",
          environmentalIQ: 70
        })
      }
    });

    const suggestions = await generateSustainabilityAdvice(mockUserData as any);
    expect(suggestions.advice).toHaveLength(1);
    expect(suggestions.advice[0].title).toBe("Test Advice");
  });

  test('handles API errors gracefully with fallback', async () => {
    // Reject for ALL calls to trigger ultimate fallback
    mockGenerateContent.mockRejectedValue(new Error("API Error"));

    const suggestions = await generateSustainabilityAdvice(mockUserData as any);
    expect(suggestions.advice).toHaveLength(3); // Default fallcoded fallbacks
  });
});
