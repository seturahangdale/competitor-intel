import type { AnalysisInput } from '@/types';

export function buildAnalysisPrompt(input: AnalysisInput): string {
  const lines = [
    `Product/Idea: ${input.productIdea}`,
    input.websiteUrl ? `Website URL: ${input.websiteUrl}` : null,
    input.companyName ? `Company Name: ${input.companyName}` : null,
  ].filter(Boolean).join('\n');

  return `Analyze the following product and return comprehensive competitive intelligence as a single valid JSON object. Do not include any text before or after the JSON.

${lines}

Return exactly this JSON structure:

{
  "product": {
    "name": "short product name",
    "description": "2-3 sentence description of what the product does",
    "targetMarket": "specific target audience",
    "currentFeatures": ["feature1", "feature2", "feature3", "feature4", "feature5"],
    "uniqueValue": "the unique value proposition"
  },
  "competitors": [
    {
      "id": "comp1",
      "name": "Competitor Name",
      "url": "https://competitor.com",
      "pricing": {
        "model": "freemium",
        "startingPrice": "$29/mo",
        "monthlyPrice": 29,
        "tiers": [
          { "name": "Free", "price": "$0", "features": ["feature1", "feature2"] },
          { "name": "Pro", "price": "$29/mo", "features": ["everything in Free", "feature3"] }
        ]
      },
      "features": ["key feature 1", "key feature 2", "key feature 3", "key feature 4"],
      "targetAudience": "who they serve",
      "positioning": "their market positioning statement",
      "strengths": ["strength 1", "strength 2", "strength 3"],
      "weaknesses": ["weakness 1", "weakness 2"],
      "marketPosition": { "x": 5, "y": 6 },
      "confidenceScore": 0.82,
      "dataType": "ai-inferred"
    }
  ],
  "featureMatrix": [
    {
      "feature": "Feature Name",
      "category": "Category (e.g. Core, Collaboration, Analytics, Integration, Security)",
      "ourProduct": true,
      "competitors": { "Competitor1": true, "Competitor2": false },
      "importance": "critical"
    }
  ],
  "marketInsights": {
    "opportunities": [
      { "title": "Opportunity Title", "description": "detailed description", "confidenceScore": 0.8 }
    ],
    "threats": [
      { "title": "Threat Title", "description": "detailed description", "confidenceScore": 0.75 }
    ],
    "trends": ["trend 1", "trend 2", "trend 3"],
    "marketSize": "$X billion by 2027, growing at Y% CAGR"
  },
  "recommendations": {
    "featuresToBuild": [
      {
        "title": "Feature Title",
        "description": "what to build and how",
        "priority": "high",
        "effort": "medium",
        "impact": "high",
        "reasoning": "why this matters competitively",
        "evidence": ["competitors X and Y have this", "users frequently request this"],
        "confidenceScore": 0.88
      }
    ],
    "competitiveAdvantages": [
      {
        "title": "Advantage Title",
        "description": "what to do",
        "priority": "high",
        "effort": "low",
        "impact": "high",
        "reasoning": "why this creates advantage",
        "evidence": ["supporting evidence"],
        "confidenceScore": 0.85
      }
    ],
    "marketGaps": [
      {
        "title": "Gap Title",
        "description": "the gap and how to fill it",
        "priority": "medium",
        "effort": "medium",
        "impact": "high",
        "reasoning": "why this gap exists",
        "evidence": ["evidence"],
        "confidenceScore": 0.78
      }
    ]
  },
  "confidence": {
    "overall": 0.78,
    "dataSource": "ai-inferred",
    "caveats": ["Pricing data may have changed", "Market size estimates are approximate"]
  },
  "generatedAt": "${new Date().toISOString()}"
}

Rules:
- Identify exactly 5 real, specific competitors
- Include 15-18 features in featureMatrix covering: Core Product, Collaboration, Analytics, Integrations, Security/Compliance, Support
- Provide exactly 5 items each in featuresToBuild, competitiveAdvantages, marketGaps
- Provide exactly 5 opportunities and 5 threats
- marketPosition.x = price score 0-10 (0=free, 10=very expensive)
- marketPosition.y = feature richness 0-10 (0=minimal, 10=feature-rich)
- confidenceScore must be between 0 and 1
- All data should be specific to the actual product/industry, not generic`;
}

export function buildLeadsPrompt(
  productName: string,
  targetMarket: string,
  description: string
): string {
  return `You are a B2B sales intelligence expert. Identify 10 ideal potential leads for this product.

Product: ${productName}
Target Market: ${targetMarket}
Description: ${description}

Return ONLY a valid JSON array (no text before or after):

[
  {
    "id": "lead1",
    "companyName": "Real Company Name",
    "website": "https://company.com",
    "industry": "specific industry",
    "employeeSize": "50-200",
    "location": "City, Country",
    "contactPerson": "Full Name",
    "jobTitle": "CTO / Head of Product / CEO etc",
    "linkedinUrl": "https://linkedin.com/in/profile or null",
    "estimatedEmail": "firstname@company.com or null",
    "confidenceScore": 0.75,
    "reasoning": "Specific reason why this company needs the product — 1-2 sentences",
    "dataType": "ai-generated",
    "additionalInfo": "Additional context about the company or why they are a strong fit"
  }
]

Rules:
- Generate realistic, plausible company names and contacts that would genuinely need this product
- Target companies in the right industry and size range for the product's target market
- Job titles should be decision-makers who would buy this type of product
- Email format: firstname@companyname.com (estimated, clearly ai-generated)
- confidenceScore: 0.6-0.95 range based on fit quality
- All dataType must be "ai-generated"
- Make company names and contacts sound real and specific to the industry
- Vary company sizes, locations, and seniority of contacts
- Total: exactly 10 leads`;
}
