import { NextRequest, NextResponse } from 'next/server';
import { generateLeads } from '@/lib/anthropic';
import type { ApiError } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      const err: ApiError = {
        error: 'API key not configured. Add ANTHROPIC_API_KEY to your .env.local file.',
        code: 'MISSING_API_KEY',
      };
      return NextResponse.json(err, { status: 401 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      const err: ApiError = { error: 'Invalid JSON in request body', code: 'INVALID_JSON' };
      return NextResponse.json(err, { status: 400 });
    }

    if (typeof body !== 'object' || body === null) {
      return NextResponse.json({ error: 'Invalid request body', code: 'VALIDATION_ERROR' }, { status: 400 });
    }

    const { productName, targetMarket, description } = body as Record<string, unknown>;

    if (!productName || !targetMarket || !description) {
      return NextResponse.json(
        { error: 'productName, targetMarket, and description are required', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    const result = await generateLeads(
      String(productName),
      String(targetMarket),
      String(description)
    );

    return NextResponse.json(result, { status: 200 });
  } catch (e) {
    console.error('[/api/leads]', e);
    const err: ApiError = {
      error: 'Lead generation failed. Please try again.',
      code: 'LEADS_FAILED',
    };
    return NextResponse.json(err, { status: 500 });
  }
}
