'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { AnalysisResult } from '@/types';

interface Props {
  analysis: AnalysisResult;
}

interface TooltipPayload {
  payload: { feature: string; competitorsWithIt: number; total: number; importance: string };
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload || payload.length === 0) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-gray-900 mb-1">{d.feature}</p>
      <p className="text-red-600 font-medium">You are missing this feature</p>
      <p className="text-gray-500 mt-1">
        {d.competitorsWithIt} of {d.total} competitors have it
      </p>
      <p className="text-gray-400 capitalize mt-0.5">Importance: {d.importance}</p>
    </div>
  );
}

export default function FeatureGapChart({ analysis }: Props) {
  const gaps = analysis.featureMatrix
    .filter((row) => !row.ourProduct)
    .map((row) => {
      const total = analysis.competitors.length;
      const competitorsWithIt = Object.values(row.competitors).filter(Boolean).length;
      return {
        feature: row.feature,
        competitorsWithIt,
        total,
        importance: row.importance,
        pct: (competitorsWithIt / total) * 100,
      };
    })
    .sort((a, b) => b.pct - a.pct)
    .slice(0, 12);

  if (gaps.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
        <p className="text-sm font-semibold text-green-700">No feature gaps detected!</p>
        <p className="text-xs text-gray-400 mt-1">Your product covers all analyzed features.</p>
      </div>
    );
  }

  const importanceColor = (imp: string) => {
    if (imp === 'critical') return '#ef4444';
    if (imp === 'high') return '#f59e0b';
    if (imp === 'medium') return '#6366f1';
    return '#9ca3af';
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-1">Feature Gap Analysis</h3>
      <p className="text-xs text-gray-400 mb-4">
        Features you are missing — sorted by how many competitors have them
      </p>
      <ResponsiveContainer width="100%" height={Math.max(200, gaps.length * 36)}>
        <BarChart
          data={gaps}
          layout="vertical"
          margin={{ top: 0, right: 60, bottom: 0, left: 140 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            tickFormatter={(v: number) => `${v}%`}
          />
          <YAxis
            type="category"
            dataKey="feature"
            width={135}
            tick={{ fontSize: 11, fill: '#374151' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="pct" radius={[0, 4, 4, 0]} maxBarSize={22}>
            {gaps.map((entry, i) => (
              <Cell key={i} fill={importanceColor(entry.importance)} opacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 text-xs text-gray-400 flex-wrap">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-red-500 inline-block" /> Critical</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-500 inline-block" /> High</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" /> Medium</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-gray-400 inline-block" /> Low</span>
      </div>
    </div>
  );
}
