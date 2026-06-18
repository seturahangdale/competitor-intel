'use client';

import type { AnalysisResult, Recommendation, Priority, Effort, Impact } from '@/types';
import { ConfidencePill } from './AnalysisTabs';

interface Props {
  analysis: AnalysisResult;
}

const PRIORITY_STYLES: Record<Priority, string> = {
  high: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low: 'bg-gray-100 text-gray-600 border-gray-200',
};

const EFFORT_STYLES: Record<Effort, string> = {
  low: 'text-green-700',
  medium: 'text-amber-700',
  high: 'text-red-700',
};

const IMPACT_STYLES: Record<Impact, string> = {
  high: 'text-green-700',
  medium: 'text-amber-700',
  low: 'text-gray-500',
};

function RecCard({ rec, index }: { rec: Recommendation; index: number }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
            {index + 1}
          </div>
          <h4 className="text-sm font-semibold text-gray-900 leading-tight mt-0.5">{rec.title}</h4>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${PRIORITY_STYLES[rec.priority]}`}>
            {rec.priority}
          </span>
          <ConfidencePill score={rec.confidenceScore} />
        </div>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-3">{rec.description}</p>

      <div className="flex items-center gap-4 text-xs mb-3">
        <span className="text-gray-400">
          Effort: <span className={`font-semibold capitalize ${EFFORT_STYLES[rec.effort]}`}>{rec.effort}</span>
        </span>
        <span className="text-gray-300">|</span>
        <span className="text-gray-400">
          Impact: <span className={`font-semibold capitalize ${IMPACT_STYLES[rec.impact]}`}>{rec.impact}</span>
        </span>
      </div>

      <div className="bg-gray-50 rounded-lg px-3 py-2.5 mb-3">
        <p className="text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wide">Reasoning</p>
        <p className="text-xs text-gray-700 leading-relaxed">{rec.reasoning}</p>
      </div>

      {rec.evidence.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Supporting Evidence</p>
          <ul className="space-y-1">
            {rec.evidence.map((e, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                <span className="text-indigo-400 flex-shrink-0 mt-0.5 font-bold">•</span>
                {e}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Section({
  title,
  subtitle,
  items,
  color,
}: {
  title: string;
  subtitle: string;
  items: Recommendation[];
  color: string;
}) {
  return (
    <div>
      <div className={`border-l-4 ${color} pl-4 mb-5`}>
        <h3 className="text-base font-bold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {items.map((rec, i) => (
          <RecCard key={i} rec={rec} index={i} />
        ))}
      </div>
    </div>
  );
}

export default function RecommendationsPanel({ analysis }: Props) {
  const { recommendations } = analysis;

  return (
    <div className="space-y-10">
      <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-5 py-4 flex items-start gap-3">
        <div className="text-xs text-indigo-800 leading-relaxed">
          <strong>About these recommendations:</strong> All recommendations are AI-generated based on competitive analysis.
          Confidence scores indicate how strongly the evidence supports each recommendation.
          Recommendations marked <em>ai-inferred</em> should be validated with user research before execution.
        </div>
      </div>

      <Section
        title="Features to Build Next"
        subtitle="Top features that will close competitive gaps and drive user adoption"
        items={recommendations.featuresToBuild}
        color="border-indigo-500"
      />

      <Section
        title="Competitive Advantages to Pursue"
        subtitle="Differentiation opportunities where you can outperform competitors"
        items={recommendations.competitiveAdvantages}
        color="border-green-500"
      />

      <Section
        title="Market Gaps to Target"
        subtitle="Underserved segments and opportunities in the current market"
        items={recommendations.marketGaps}
        color="border-amber-500"
      />
    </div>
  );
}
