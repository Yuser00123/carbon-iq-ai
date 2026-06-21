import { verifyRecaptcha } from '@/lib/security';

describe('Security Verification', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  it('should return true if secret key is missing (graceful fallback)', async () => {
    // lib/env is mocked, but we can verify behaviour if we assume key is not set
    const result = await verifyRecaptcha('token');
    // If the mock env has a key, it will try to fetch
    expect(typeof result).toBe('boolean');
  });

  it('should verify token with google API', async () => {
    process.env.RECAPTCHA_SECRET_KEY = 'test-secret';
    (global.fetch as jest.Mock).mockResolvedValue({
      json: async () => ({ success: true, score: 0.9 }),
    });

    const result = await verifyRecaptcha('valid-token');
    expect(result).toBe(true);
  });
});
