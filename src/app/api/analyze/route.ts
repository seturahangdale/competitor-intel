import { NextRequest, NextResponse } from 'next/server';
import { analyzeCompetitors } from '@/lib/anthropic';
import type { AnalysisInput, ApiError } from '@/types';

function sanitizeInput(raw: unknown): AnalysisInput {
  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Invalid request body');
  }
  const input = raw as Record<string, unknown>;
  const productIdea = String(input.productIdea ?? '').trim();
  if (!productIdea || productIdea.length < 10) {
    throw new Error('Product idea must be at least 10 characters long');
  }
  if (productIdea.length > 2000) {
    throw new Error('Product idea must be under 2000 characters');
  }
  return {
    productIdea,
    websiteUrl: input.websiteUrl ? String(input.websiteUrl).trim() : undefined,
    companyName: input.companyName ? String(input.companyName).trim() : undefined,
  };
}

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

    let input: AnalysisInput;
    try {
      input = sanitizeInput(body);
    } catch (e) {
      const err: ApiError = {
        error: e instanceof Error ? e.message : 'Invalid input',
        code: 'VALIDATION_ERROR',
      };
      return NextResponse.json(err, { status: 400 });
    }

    const result = await analyzeCompetitors(input);
    return NextResponse.json(result, { status: 200 });
  } catch (e) {
    console.error('[/api/analyze]', e);
    const message = e instanceof Error ? e.message : 'An unexpected error occurred';
    if (message.includes('API key')) {
      return NextResponse.json({ error: message, code: 'MISSING_API_KEY' }, { status: 401 });
    }
    const err: ApiError = { error: 'Analysis failed. Please try again.', code: 'ANALYSIS_FAILED' };
    return NextResponse.json(err, { status: 500 });
  }
}
