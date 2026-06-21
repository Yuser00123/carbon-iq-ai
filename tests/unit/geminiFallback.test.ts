import { runWithFallback } from '@/lib/geminiFallback';
import { GoogleGenerativeAI } from '@google/generative-ai';

jest.mock('@google/generative-ai');

describe('Gemini Fallback Logic', () => {
  const mockGenerateContent = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
    (GoogleGenerativeAI as jest.Mock).mockImplementation(() => ({
      getGenerativeModel: jest.fn().mockReturnValue({
        generateContent: mockGenerateContent,
      }),
    }));
  });

  it('should return result from the first model if it succeeds', async () => {
    mockGenerateContent.mockResolvedValueOnce({
      response: { text: () => 'Success' },
    });

    const result = await runWithFallback(async (model) => {
      const res = await model.generateContent('test');
      return res.response.text();
    });

    expect(result).toBe('Success');
  });

  it('should retry on retryable errors', async () => {
    mockGenerateContent
      .mockRejectedValueOnce(new Error('429 Quota'))
      .mockResolvedValueOnce({
        response: { text: () => 'Success after retry' },
      });

    const result = await runWithFallback(async (model) => {
      const res = await model.generateContent('test');
      return res.response.text();
    });

    expect(result).toBe('Success after retry');
  });
});
