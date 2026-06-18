# Competitor Intel — AI-Powered Competitive Analysis Tool

Built for the Nexus Internship Assignment. Accepts a product idea or URL and runs a full competitive intelligence workflow using Claude AI.

## Modules

| Module | What it does |
|--------|-------------|
| **Competitor Analysis** | Identifies 5 top competitors, compares pricing, features, strengths/weaknesses |
| **Lead Generation** | Generates 10 qualified B2B leads with contacts and reasoning |
| **Recommendation Engine** | Outputs features to build, competitive advantages, and market gaps |
| **Founder Dashboard** | Decision-ready view: what to build next, who to contact, threats, quick wins |

## Setup

### 1. Clone and install

```bash
cd competitor-intel
npm install
```

### 2. Add your API key

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-api03-...
```

Get a key from [console.anthropic.com](https://console.anthropic.com/).

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Deploy to Vercel

```bash
npx vercel
```

Set the `ANTHROPIC_API_KEY` environment variable in Vercel's project settings under Settings → Environment Variables.

## Architecture

```
src/
  app/
    api/
      analyze/route.ts   # POST /api/analyze — competitor + market analysis
      leads/route.ts     # POST /api/leads — lead generation
    page.tsx             # Main client component + state machine
    layout.tsx           # Inter font, metadata
    globals.css          # Light theme base styles
  components/
    InputForm.tsx            # Product idea input
    AnalysisTabs.tsx         # Tab nav + ConfidencePill
    CompetitorTable.tsx      # Scrollable competitor comparison table
    FeatureMatrix.tsx        # Feature grid with importance filter
    LeadsTable.tsx           # Qualified leads table
    RecommendationsPanel.tsx # Ranked recommendations (build/advantage/gap)
    FounderDashboard.tsx     # KPIs + action cards + priority build list
    ExportButtons.tsx        # CSV export buttons
    charts/
      PricingChart.tsx       # Bar chart: monthly pricing comparison
      PositioningChart.tsx   # Scatter: price vs feature richness map
      FeatureGapChart.tsx    # Horizontal bar: features you're missing
  lib/
    anthropic.ts   # Claude API wrapper with JSON extraction
    prompts.ts     # Structured prompt builders
    export.ts      # CSV export via papaparse
  types/
    index.ts       # All TypeScript interfaces and union types
```

## Tech Stack

- **Framework:** Next.js 14 App Router (TypeScript)
- **AI:** Anthropic Claude (`claude-sonnet-4-6`)
- **Charts:** Recharts
- **Export:** PapaParse (CSV)
- **Icons:** Lucide React
- **Styles:** Tailwind CSS v4

## Assumptions & Limitations

1. **AI-generated data:** All competitor data, leads, and recommendations are AI-inferred. Confidence scores indicate how reliable each data point is. For production use, augment with live data from Crunchbase, LinkedIn, and Hunter.io APIs.

2. **Lead contacts are illustrative:** Email addresses and LinkedIn URLs are generated for plausibility — they are not verified. Always validate before outreach.

3. **Market positioning chart:** Our product is placed at (3, 5) by default since there's no live data. In production this would come from user-input or product analytics.

4. **Rate limits:** Each analysis makes 2 API calls (analyze + leads). At high concurrency this may hit Anthropic rate limits — add a queue (e.g. Upstash Redis) for production scale.

5. **JSON extraction:** Claude sometimes wraps JSON in code blocks. The `extractJSON` function handles both formats robustly.

## Data Type Labels

- `verified` — Cross-referenced from multiple sources (rare in AI-only mode)
- `ai-inferred` — Logically derived from product/market patterns
- `ai-generated` — Synthesized; highest uncertainty
