'use client';

import { TrendingUp, AlertTriangle, Users, Lightbulb, CheckSquare, ArrowRight } from 'lucide-react';
import type { AnalysisResult, LeadsResult, Recommendation } from '@/types';

interface Props {
  analysis: AnalysisResult;
  leads: LeadsResult | null;
}

interface ActionCard {
  icon: React.ReactNode;
  title: string;
  color: string;
  items: string[];
  cta?: string;
}

function DashboardCard({ icon, title, color, items, cta }: ActionCard) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col">
      <div className={`flex items-center gap-2.5 mb-4`}>
        <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
        <h3 className="text-sm font-bold text-gray-900">{title}</h3>
      </div>
      <ul className="space-y-2.5 flex-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 leading-snug">
            <span className="text-gray-300 font-semibold flex-shrink-0 mt-0.5 text-xs">{String(i + 1).padStart(2, '0')}</span>
            {item}
          </li>
        ))}
      </ul>
      {cta && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1">
            {cta} <ArrowRight size={11} />
          </span>
        </div>
      )}
    </div>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    low: 'bg-gray-100 text-gray-500 border-gray-200',
  };
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${styles[priority] ?? styles.low}`}>
      {priority}
    </span>
  );
}

export default function FounderDashboard({ analysis, leads }: Props) {
  const topRecs = [
    ...analysis.recommendations.featuresToBuild,
    ...analysis.recommendations.competitiveAdvantages,
    ...analysis.recommendations.marketGaps,
  ]
    .filter((r): r is Recommendation => r.priority === 'high' && r.impact === 'high' && r.effort === 'low')
    .slice(0, 3);

  const topThreats = analysis.marketInsights.threats.slice(0, 4);
  const topOpps = analysis.marketInsights.opportunities.slice(0, 4);
  const topLead = leads?.leads[0];

  const buildNext = analysis.recommendations.featuresToBuild
    .sort((a, b) => {
      const impScore = { high: 3, medium: 2, low: 1 };
      const effScore = { low: 3, medium: 2, high: 1 };
      return (impScore[b.impact] + effScore[b.effort]) - (impScore[a.impact] + effScore[a.effort]);
    })
    .slice(0, 3);

  const quickWins = [...analysis.recommendations.featuresToBuild, ...analysis.recommendations.competitiveAdvantages]
    .filter((r) => r.effort === 'low')
    .slice(0, 4)
    .map((r) => r.title);

  const todayActions = [
    ...(topLead ? [`Reach out to ${topLead.contactPerson} at ${topLead.companyName}`] : []),
    ...(buildNext[0] ? [`Spec out: ${buildNext[0].title}`] : []),
    ...(topThreats[0] ? [`Review threat: ${topThreats[0].title}`] : []),
    `Analyze pricing strategy vs ${analysis.competitors[0]?.name ?? 'competitors'}`,
  ].slice(0, 4);

  const biggestThreats = topThreats.map((t) => t.title);

  const whoToContact = leads
    ? leads.leads.slice(0, 4).map((l) => `${l.contactPerson} (${l.companyName}) — ${l.industry}`)
    : ['No leads generated yet — add API key and rerun'];

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Competitors Mapped', value: analysis.competitors.length, sub: 'in your space' },
          { label: 'Feature Gaps', value: analysis.featureMatrix.filter((r) => !r.ourProduct).length, sub: 'you are missing' },
          { label: 'Opportunities Found', value: analysis.marketInsights.opportunities.length, sub: 'market gaps' },
          { label: 'Leads Generated', value: leads?.totalFound ?? 0, sub: 'qualified prospects' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-gray-200 rounded-xl px-5 py-4">
            <div className="text-2xl font-black text-gray-900">{kpi.value}</div>
            <div className="text-xs font-semibold text-gray-600 mt-0.5">{kpi.label}</div>
            <div className="text-xs text-gray-400">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Build Priority Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <TrendingUp size={15} className="text-indigo-600" />
          <h3 className="text-sm font-bold text-gray-900">What to Build Next</h3>
          <span className="text-xs text-gray-400 ml-1">— ranked by impact vs effort</span>
        </div>
        <div className="divide-y divide-gray-100">
          {buildNext.map((rec, i) => (
            <div key={i} className={`px-5 py-4 flex items-start gap-4 ${i === 0 ? 'bg-indigo-50' : ''}`}>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0 ${
                i === 0 ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'
              }`}>
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <span className="text-sm font-semibold text-gray-900">{rec.title}</span>
                  <PriorityBadge priority={rec.priority} />
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{rec.description}</p>
              </div>
              <div className="flex flex-col items-end gap-1 text-xs flex-shrink-0">
                <span className={`font-semibold ${rec.impact === 'high' ? 'text-green-700' : 'text-amber-700'}`}>
                  {rec.impact} impact
                </span>
                <span className={`font-semibold ${rec.effort === 'low' ? 'text-green-600' : rec.effort === 'medium' ? 'text-amber-600' : 'text-red-600'}`}>
                  {rec.effort} effort
                </span>
              </div>
            </div>
          ))}
          {buildNext.length === 0 && (
            <div className="px-5 py-8 text-center text-sm text-gray-400">
              No high-priority, high-impact features identified yet.
            </div>
          )}
        </div>
      </div>

      {/* 4-panel grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DashboardCard
          icon={<AlertTriangle size={15} className="text-red-600" />}
          title="Biggest Threats Right Now"
          color="bg-red-50"
          items={biggestThreats.length > 0 ? biggestThreats : ['No major threats identified']}
        />

        <DashboardCard
          icon={<Users size={15} className="text-blue-600" />}
          title="Who to Contact This Week"
          color="bg-blue-50"
          items={whoToContact}
          cta="See full lead table in Leads tab"
        />

        <DashboardCard
          icon={<Lightbulb size={15} className="text-amber-600" />}
          title="Quick Wins (Low Effort)"
          color="bg-amber-50"
          items={quickWins.length > 0 ? quickWins : ['No quick wins identified']}
          cta="Details in Recommendations tab"
        />

        <DashboardCard
          icon={<CheckSquare size={15} className="text-green-600" />}
          title="Actions for Today"
          color="bg-green-50"
          items={todayActions}
        />
      </div>

      {/* Quick wins vs high priority breakdown */}
      {topRecs.length > 0 && (
        <div className="bg-white border border-indigo-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">High Impact, Low Effort</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topRecs.map((rec, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                <div className="text-xs font-bold text-indigo-600 mb-1.5">PRIORITY PICK {i + 1}</div>
                <div className="text-sm font-semibold text-gray-900 mb-1">{rec.title}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{rec.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Market summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            Market Opportunities
          </h4>
          <ul className="space-y-2">
            {topOpps.map((opp, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-green-500 font-bold text-xs flex-shrink-0 mt-0.5">{i + 1}.</span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{opp.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{opp.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            Market Threats
          </h4>
          <ul className="space-y-2">
            {topThreats.map((threat, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-500 font-bold text-xs flex-shrink-0 mt-0.5">{i + 1}.</span>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{threat.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{threat.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
