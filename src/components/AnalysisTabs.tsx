'use client';

import type { AnalysisResult, LeadsResult, ActiveTab } from '@/types';
import CompetitorTable from './CompetitorTable';
import FeatureMatrix from './FeatureMatrix';
import LeadsTable from './LeadsTable';
import RecommendationsPanel from './RecommendationsPanel';
import FounderDashboard from './FounderDashboard';
import ExportButtons from './ExportButtons';
import PricingChart from './charts/PricingChart';
import PositioningChart from './charts/PositioningChart';
import FeatureGapChart from './charts/FeatureGapChart';

const TABS: { id: ActiveTab; label: string }[] = [
  { id: 'analysis', label: 'Competitor Analysis' },
  { id: 'leads', label: 'Lead Generation' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'dashboard', label: 'Founder Dashboard' },
];

interface Props {
  analysis: AnalysisResult;
  leads: LeadsResult | null;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export default function AnalysisTabs({ analysis, leads, activeTab, onTabChange }: Props) {
  return (
    <div>
      {/* Product summary banner */}
      <div className="bg-indigo-600 rounded-xl p-5 mb-6 text-white">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-1">
              Analysis Complete
            </div>
            <h2 className="text-xl font-bold tracking-tight mb-1">{analysis.product.name}</h2>
            <p className="text-indigo-200 text-sm max-w-xl leading-relaxed">
              {analysis.product.description}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Stat label="Competitors" value={analysis.competitors.length.toString()} />
            <Stat label="Features Analyzed" value={analysis.featureMatrix.length.toString()} />
            <Stat label="Leads Found" value={leads ? leads.totalFound.toString() : '—'} />
            <div className="text-center">
              <div className="text-xl font-bold">
                {Math.round(analysis.confidence.overall * 100)}%
              </div>
              <div className="text-indigo-200 text-xs">Confidence</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs + Export */}
      <div className="flex items-center justify-between mb-6 border-b border-gray-200">
        <nav className="flex -mb-px gap-1 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-gray-900 font-semibold'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab.label}
              {tab.id === 'leads' && leads && (
                <span className="ml-2 bg-indigo-100 text-indigo-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {leads.totalFound}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="pb-2 pl-4">
          <ExportButtons analysis={analysis} leads={leads} />
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'analysis' && (
        <div className="space-y-6">
          <CompetitorTable analysis={analysis} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PricingChart competitors={analysis.competitors} productName={analysis.product.name} />
            <PositioningChart competitors={analysis.competitors} productName={analysis.product.name} />
          </div>
          <FeatureMatrix analysis={analysis} />
          <FeatureGapChart analysis={analysis} />
          <MarketInsightsPanel analysis={analysis} />
        </div>
      )}

      {activeTab === 'leads' && (
        <LeadsTable leads={leads} />
      )}

      {activeTab === 'recommendations' && (
        <RecommendationsPanel analysis={analysis} />
      )}

      {activeTab === 'dashboard' && (
        <FounderDashboard analysis={analysis} leads={leads} />
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-xl font-bold">{value}</div>
      <div className="text-indigo-200 text-xs">{label}</div>
    </div>
  );
}

function MarketInsightsPanel({ analysis }: { analysis: AnalysisResult }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
            Market Opportunities
          </h3>
        </div>
        <div className="space-y-3">
          {analysis.marketInsights.opportunities.map((opp, i) => (
            <div key={i} className="border-l-2 border-green-400 pl-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-gray-800">{opp.title}</p>
                <ConfidencePill score={opp.confidenceScore} />
              </div>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{opp.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
            Threats to Navigate
          </h3>
        </div>
        <div className="space-y-3">
          {analysis.marketInsights.threats.map((threat, i) => (
            <div key={i} className="border-l-2 border-red-400 pl-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-gray-800">{threat.title}</p>
                <ConfidencePill score={threat.confidenceScore} />
              </div>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{threat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ConfidencePill({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const cls =
    pct >= 80
      ? 'bg-green-50 text-green-700 border-green-200'
      : pct >= 60
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-red-50 text-red-700 border-red-200';
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap flex-shrink-0 ${cls}`}>
      {pct}%
    </span>
  );
}
