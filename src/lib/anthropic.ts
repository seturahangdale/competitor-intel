import Anthropic from '@anthropic-ai/sdk';
import type { AnalysisResult, LeadsResult, Lead } from '@/types';
import { buildAnalysisPrompt, buildLeadsPrompt } from './prompts';
import type { AnalysisInput } from '@/types';

function getClient(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY is not set in environment variables');
  }
  return new Anthropic({ apiKey });
}

function extractJSON(text: string): unknown {
  const codeBlock = text.match(/```(?:json)?\s*([\s\S]+?)\s*```/);
  if (codeBlock) {
    return JSON.parse(codeBlock[1]);
  }
  const start = text.indexOf('{') !== -1 ? text.indexOf('{') : text.indexOf('[');
  const end = text.lastIndexOf('}') !== -1 ? text.lastIndexOf('}') : text.lastIndexOf(']');
  if (start !== -1 && end !== -1) {
    return JSON.parse(text.slice(start, end + 1));
  }
  return JSON.parse(text);
}

export async function analyzeCompetitors(input: AnalysisInput): Promise<AnalysisResult> {
  const client = getClient();

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 8000,
    system:
      'You are an expert business intelligence analyst and startup advisor. Always respond with valid JSON only — no markdown, no prose, no explanation outside the JSON structure.',
    messages: [
      {
        role: 'user',
        content: buildAnalysisPrompt(input),
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude');
  }

  const parsed = extractJSON(content.text) as AnalysisResult;

  parsed.competitors = parsed.competitors.map((c, i) => ({
    ...c,
    id: c.id || `comp${i + 1}`,
  }));

  parsed.generatedAt = new Date().toISOString();
  return parsed;
}

export async function generateLeads(
  productName: string,
  targetMarket: string,
  description: string
): Promise<LeadsResult> {
  const client = getClient();

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 4000,
    system:
      'You are a B2B sales intelligence expert. Always respond with a valid JSON array only — no markdown, no prose, no explanation outside the JSON array.',
    messages: [
      {
        role: 'user',
        content: buildLeadsPrompt(productName, targetMarket, description),
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude');
  }

  const leads = extractJSON(content.text) as Lead[];
  const mappedLeads = leads.map((l, i) => ({ ...l, id: l.id || `lead${i + 1}` }));

  return {
    leads: mappedLeads,
    totalFound: mappedLeads.length,
    generatedAt: new Date().toISOString(),
  };
}
