'use client';

import { ExternalLink } from 'lucide-react';
import type { AnalysisResult } from '@/types';
import { ConfidencePill } from './AnalysisTabs';

interface Props {
  analysis: AnalysisResult;
}

export default function CompetitorTable({ analysis }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Competitor Comparison</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {analysis.competitors.length} competitors analyzed
          </p>
        </div>
        <span className="text-xs text-gray-400 bg-gray-50 border border-gray-200 px-2 py-1 rounded-md">
          Market Size: {analysis.marketInsights.marketSize}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse" style={{ minWidth: '900px' }}>
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-40">
                Product
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Pricing
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Target Audience
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Key Features
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Strengths
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Weaknesses
              </th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Confidence
              </th>
            </tr>
          </thead>
          <tbody>
            {/* Our product row */}
            <tr className="bg-indigo-50 border-b border-indigo-100">
              <td className="px-5 py-4 align-top">
                <div className="font-semibold text-indigo-700 flex items-center gap-1.5">
                  {analysis.product.name}
                  <span className="bg-indigo-600 text-white text-xs font-bold px-1.5 py-0.5 rounded text-[10px]">
                    YOU
                  </span>
                </div>
                <div className="text-xs text-indigo-400 mt-0.5">Your product</div>
              </td>
              <td className="px-4 py-4 align-top">
                <span className="text-xs bg-indigo-100 text-indigo-700 border border-indigo-200 px-2 py-1 rounded font-medium">
                  TBD
                </span>
              </td>
              <td className="px-4 py-4 align-top text-xs text-gray-700 leading-relaxed">
                {analysis.product.targetMarket}
              </td>
              <td className="px-4 py-4 align-top">
                <ul className="space-y-1">
                  {analysis.product.currentFeatures.slice(0, 4).map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-xs text-gray-700">
                      <span className="text-indigo-500 mt-0.5 flex-shrink-0">•</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </td>
              <td className="px-4 py-4 align-top">
                <div className="text-xs text-gray-500 italic">
                  {analysis.product.uniqueValue}
                </div>
              </td>
              <td className="px-4 py-4 align-top">
                <span className="text-xs text-gray-400 italic">—</span>
              </td>
              <td className="px-4 py-4 align-top text-center">
                <span className="text-xs text-indigo-600 font-semibold">Your Product</span>
              </td>
            </tr>

            {analysis.competitors.map((comp) => (
              <tr key={comp.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 align-top">
                  <div className="font-semibold text-gray-900">{comp.name}</div>
                  <a
                    href={comp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-indigo-500 hover:underline flex items-center gap-1 mt-0.5"
                  >
                    {comp.url.replace('https://', '')}
                    <ExternalLink size={10} />
                  </a>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="text-xs bg-gray-50 text-gray-700 border border-gray-200 px-2 py-1 rounded font-medium whitespace-nowrap">
                    {comp.pricing.startingPrice}
                  </span>
                  <div className="text-xs text-gray-400 mt-1 capitalize">{comp.pricing.model}</div>
                </td>
                <td className="px-4 py-4 align-top text-xs text-gray-600 leading-relaxed max-w-36">
                  {comp.targetAudience}
                </td>
                <td className="px-4 py-4 align-top">
                  <ul className="space-y-1">
                    {comp.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-gray-600">
                        <span className="text-gray-300 mt-0.5 flex-shrink-0">•</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-4 align-top">
                  <ul className="space-y-1">
                    {comp.strengths.slice(0, 3).map((s, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs text-green-700">
                        <span className="text-green-500 mt-0.5 flex-shrink-0 font-bold">+</span>
                        {s}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-4 align-top">
                  <ul className="space-y-1">
                    {comp.weaknesses.slice(0, 2).map((w, i) => (
                      <li key={i} className="text-xs text-red-600 italic leading-relaxed">
                        {w}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-4 align-top text-center">
                  <ConfidencePill score={comp.confidenceScore} />
                  <div className="text-xs text-gray-400 mt-1 capitalize">{comp.dataType.replace('-', ' ')}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
