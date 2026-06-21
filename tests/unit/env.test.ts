import { env } from '@/lib/env';

describe('Environment Configuration', () => {
  it('should have basic environment variables defined', () => {
    expect(env.GEMINI_API_KEY).toBe('test-key');
    expect(env.NODE_ENV).toBe('test');
  });
});
