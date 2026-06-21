import { isRateLimited } from '@/lib/rateLimit';

describe('Rate Limiter', () => {
  it('should allow requests within the limit', () => {
    const ip = '1.2.3.4';
    for (let i = 0; i < 5; i++) {
      expect(isRateLimited(ip)).toBe(false);
    }
  });

  it('should limit requests exceeding the maximum', () => {
    const ip = '5.6.7.8';
    // Max is 10
    for (let i = 0; i < 10; i++) {
      isRateLimited(ip);
    }
    expect(isRateLimited(ip)).toBe(true);
  });
});
