'use client';

import { useState } from 'react';
import type { AnalysisResult, Importance } from '@/types';

interface Props {
  analysis: AnalysisResult;
}

const IMPORTANCE_ORDER: Importance[] = ['critical', 'high', 'medium', 'low'];
const IMPORTANCE_COLORS: Record<Importance, string> = {
  critical: 'bg-red-50 text-red-700 border-red-200',
  high: 'bg-amber-50 text-amber-700 border-amber-200',
  medium: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  low: 'bg-gray-100 text-gray-600 border-gray-200',
};

export default function FeatureMatrix({ analysis }: Props) {
  const [filter, setFilter] = useState<Importance | 'all'>('all');

  const categories = Array.from(new Set(analysis.featureMatrix.map((r) => r.category)));
  const filtered = filter === 'all'
    ? analysis.featureMatrix
    : analysis.featureMatrix.filter((r) => r.importance === filter);

  const grouped = categories.reduce<Record<string, typeof analysis.featureMatrix>>((acc, cat) => {
    acc[cat] = filtered.filter((r) => r.category === cat);
    return acc;
  }, {});

  const competitorNames = analysis.competitors.map((c) => c.name);

  const weHave = analysis.featureMatrix.filter((r) => r.ourProduct).length;
  const total = analysis.featureMatrix.length;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Feature Comparison Matrix</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            You have {weHave} of {total} features. Gap: {total - weHave} features.
          </p>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['all', ...IMPORTANCE_ORDER] as const).map((imp) => (
            <button
              key={imp}
              onClick={() => setFilter(imp)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors capitalize ${
                filter === imp
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              {imp === 'all' ? 'All' : imp}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse" style={{ minWidth: `${200 + (competitorNames.length + 1) * 90}px` }}>
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-48">
                Feature
              </th>
              <th className="text-center px-3 py-3 text-xs font-semibold text-indigo-600 uppercase tracking-wider w-24">
                {analysis.product.name}
              </th>
              {competitorNames.map((name) => (
                <th
                  key={name}
                  className="text-center px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-24"
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => {
              const rows = grouped[cat];
              if (!rows || rows.length === 0) return null;
              return [
                <tr key={`cat-${cat}`} className="bg-gray-50">
                  <td
                    colSpan={2 + competitorNames.length}
                    className="px-5 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider"
                  >
                    {cat}
                  </td>
                </tr>,
                ...rows
                  .sort((a, b) => IMPORTANCE_ORDER.indexOf(a.importance) - IMPORTANCE_ORDER.indexOf(b.importance))
                  .map((row, i) => (
                    <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-5 py-3 text-xs text-gray-700 leading-relaxed">
                        <div className="flex items-center gap-2">
                          <span>{row.feature}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold capitalize ${IMPORTANCE_COLORS[row.importance]}`}
                          >
                            {row.importance}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-center">
                        <Check value={row.ourProduct} isOurs />
                      </td>
                      {competitorNames.map((name) => (
                        <td key={name} className="px-3 py-3 text-center">
                          <Check value={row.competitors[name] ?? false} />
                        </td>
                      ))}
                    </tr>
                  )),
              ];
            })}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center gap-6 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <CheckIcon available isOurs />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CrossIcon />
          <span>Not available</span>
        </div>
      </div>
    </div>
  );
}

function Check({ value, isOurs = false }: { value: boolean; isOurs?: boolean }) {
  return value ? <CheckIcon isOurs={isOurs} available /> : <CrossIcon />;
}

function CheckIcon({ isOurs = false, available }: { isOurs?: boolean; available?: boolean }) {
  if (!available) return null;
  return (
    <div
      className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
        isOurs ? 'bg-indigo-100' : 'bg-green-100'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`w-3.5 h-3.5 fill-none stroke-2 ${isOurs ? 'stroke-indigo-600' : 'stroke-green-600'}`}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
  );
}

function CrossIcon() {
  return (
    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100">
      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-none stroke-2 stroke-gray-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </div>
  );
}
