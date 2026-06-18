import Papa from 'papaparse';
import type { AnalysisResult, LeadsResult } from '@/types';

function downloadCSV(data: object[], filename: string): void {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportCompetitorsCSV(analysis: AnalysisResult): void {
  const rows = analysis.competitors.map((c) => ({
    Name: c.name,
    URL: c.url,
    'Pricing Model': c.pricing.model,
    'Starting Price': c.pricing.startingPrice,
    'Target Audience': c.targetAudience,
    Positioning: c.positioning,
    'Key Features': c.features.join(' | '),
    Strengths: c.strengths.join(' | '),
    Weaknesses: c.weaknesses.join(' | '),
    'Confidence Score': `${Math.round(c.confidenceScore * 100)}%`,
    'Data Type': c.dataType,
    'Price Score (0-10)': c.marketPosition.x,
    'Feature Richness (0-10)': c.marketPosition.y,
  }));
  downloadCSV(rows, `competitor-analysis-${Date.now()}.csv`);
}

export function exportLeadsCSV(leadsResult: LeadsResult): void {
  const rows = leadsResult.leads.map((l) => ({
    'Company Name': l.companyName,
    Website: l.website,
    Industry: l.industry,
    'Employee Size': l.employeeSize,
    Location: l.location,
    'Contact Person': l.contactPerson,
    'Job Title': l.jobTitle,
    'LinkedIn URL': l.linkedinUrl ?? '',
    'Estimated Email': l.estimatedEmail ?? '',
    'Confidence Score': `${Math.round(l.confidenceScore * 100)}%`,
    Reasoning: l.reasoning,
    'Additional Info': l.additionalInfo,
    'Data Type': l.dataType,
  }));
  downloadCSV(rows, `leads-${Date.now()}.csv`);
}

export function exportFeatureMatrixCSV(analysis: AnalysisResult): void {
  const competitorNames = analysis.competitors.map((c) => c.name);
  const rows = analysis.featureMatrix.map((row) => {
    const base: Record<string, string | boolean> = {
      Feature: row.feature,
      Category: row.category,
      Importance: row.importance,
      [analysis.product.name]: row.ourProduct,
    };
    competitorNames.forEach((name) => {
      base[name] = row.competitors[name] ?? false;
    });
    return base;
  });
  downloadCSV(rows, `feature-matrix-${Date.now()}.csv`);
}

export function exportRecommendationsCSV(analysis: AnalysisResult): void {
  const allRecs = [
    ...analysis.recommendations.featuresToBuild.map((r) => ({ type: 'Feature to Build', ...r })),
    ...analysis.recommendations.competitiveAdvantages.map((r) => ({
      type: 'Competitive Advantage',
      ...r,
    })),
    ...analysis.recommendations.marketGaps.map((r) => ({ type: 'Market Gap', ...r })),
  ];
  const rows = allRecs.map((r) => ({
    Type: r.type,
    Title: r.title,
    Description: r.description,
    Priority: r.priority,
    Effort: r.effort,
    Impact: r.impact,
    Reasoning: r.reasoning,
    Evidence: r.evidence.join(' | '),
    'Confidence Score': `${Math.round(r.confidenceScore * 100)}%`,
  }));
  downloadCSV(rows, `recommendations-${Date.now()}.csv`);
}
