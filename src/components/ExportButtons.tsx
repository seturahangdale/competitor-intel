'use client';

import { Download } from 'lucide-react';
import type { AnalysisResult, LeadsResult } from '@/types';
import {
  exportCompetitorsCSV,
  exportLeadsCSV,
  exportFeatureMatrixCSV,
  exportRecommendationsCSV,
} from '@/lib/export';

interface Props {
  analysis: AnalysisResult;
  leads: LeadsResult | null;
}

interface ExportAction {
  label: string;
  description: string;
  disabled: boolean;
  onClick: () => void;
}

export default function ExportButtons({ analysis, leads }: Props) {
  const exports: ExportAction[] = [
    {
      label: 'Competitors CSV',
      description: `${analysis.competitors.length} competitors`,
      disabled: false,
      onClick: () => exportCompetitorsCSV(analysis),
    },
    {
      label: 'Feature Matrix CSV',
      description: `${analysis.featureMatrix.length} features`,
      disabled: false,
      onClick: () => exportFeatureMatrixCSV(analysis),
    },
    {
      label: 'Leads CSV',
      description: leads ? `${leads.totalFound} leads` : 'Not available',
      disabled: !leads,
      onClick: () => leads && exportLeadsCSV(leads),
    },
    {
      label: 'Recommendations CSV',
      description: `${
        analysis.recommendations.featuresToBuild.length +
        analysis.recommendations.competitiveAdvantages.length +
        analysis.recommendations.marketGaps.length
      } recommendations`,
      disabled: false,
      onClick: () => exportRecommendationsCSV(analysis),
    },
  ];

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {exports.map((exp) => (
        <button
          key={exp.label}
          onClick={exp.onClick}
          disabled={exp.disabled}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-colors
            ${exp.disabled
              ? 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-white border-gray-200 text-gray-700 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50'
            }`}
        >
          <Download size={14} />
          <span>{exp.label}</span>
          <span className={`text-xs ${exp.disabled ? 'text-gray-300' : 'text-gray-400'}`}>
            ({exp.description})
          </span>
        </button>
      ))}
    </div>
  );
}
