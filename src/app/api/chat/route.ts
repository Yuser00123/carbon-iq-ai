import { NextResponse } from 'next/server';
import { chatWithCoach } from '@/lib/gemini';
import { verifyRecaptcha } from '@/lib/security';
import { isRateLimited } from '@/lib/rateLimit';

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    
    // Check Rate Limit
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { message, history, captchaToken } = await req.json();

    // Verify reCAPTCHA
    const isValid = await verifyRecaptcha(captchaToken);
    if (!isValid) {
      return NextResponse.json({ error: 'Security verification failed' }, { status: 403 });
    }

    const response = await chatWithCoach(message, history);
    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to chat with coach' }, { status: 500 });
  }
}
