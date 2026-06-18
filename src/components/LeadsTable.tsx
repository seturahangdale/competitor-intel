'use client';

import { ExternalLink, Mail, AlertCircle } from 'lucide-react';
import type { LeadsResult } from '@/types';
import { ConfidencePill } from './AnalysisTabs';

interface Props {
  leads: LeadsResult | null;
}

export default function LeadsTable({ leads }: Props) {
  if (!leads) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
        <AlertCircle size={32} className="text-gray-300 mx-auto mb-3" />
        <p className="text-sm font-medium text-gray-600">Lead generation unavailable</p>
        <p className="text-xs text-gray-400 mt-1">Check your API key and try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 flex items-start gap-3">
        <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-amber-800 leading-relaxed">
          <strong>AI-Generated Leads:</strong> These profiles are AI-generated based on your product&apos;s target market.
          Company names and contacts are illustrative. In production, integrate Hunter.io, Apollo.io, or LinkedIn Sales
          Navigator for verified contact data. Always verify before outreach.
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Qualified Leads</h3>
            <p className="text-xs text-gray-400 mt-0.5">{leads.totalFound} leads identified</p>
          </div>
          <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full font-medium">
            AI-Generated
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse" style={{ minWidth: '1000px' }}>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {['Company', 'Industry', 'Size & Location', 'Decision-Maker', 'Contact', 'Fit Score', 'Why a Good Lead'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.leads.map((lead, i) => (
                <tr key={lead.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${i === 0 ? 'bg-indigo-50 hover:bg-indigo-50' : ''}`}>
                  <td className="px-4 py-4 align-top">
                    <div className="font-semibold text-gray-900 text-sm">{lead.companyName}</div>
                    {lead.website && (
                      <a
                        href={lead.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-indigo-500 hover:underline flex items-center gap-1 mt-0.5"
                      >
                        {lead.website.replace('https://', '').replace('http://', '')}
                        <ExternalLink size={9} />
                      </a>
                    )}
                    {i === 0 && (
                      <span className="text-xs bg-indigo-100 text-indigo-700 border border-indigo-200 px-1.5 py-0.5 rounded font-semibold mt-1 inline-block">
                        Top Pick
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 align-top text-xs text-gray-600">{lead.industry}</td>
                  <td className="px-4 py-4 align-top">
                    <div className="text-xs text-gray-700 font-medium">{lead.employeeSize} employees</div>
                    <div className="text-xs text-gray-400 mt-0.5">{lead.location}</div>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <div className="text-xs font-semibold text-gray-900">{lead.contactPerson}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{lead.jobTitle}</div>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <div className="flex flex-col gap-1.5">
                      {lead.estimatedEmail && (
                        <a
                          href={`mailto:${lead.estimatedEmail}`}
                          className="flex items-center gap-1 text-xs text-gray-600 hover:text-indigo-600 transition-colors"
                        >
                          <Mail size={11} />
                          <span className="truncate max-w-32">{lead.estimatedEmail}</span>
                        </a>
                      )}
                      {lead.linkedinUrl && (
                        <a
                          href={lead.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-blue-600 hover:underline"
                        >
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                          LinkedIn
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <ConfidencePill score={lead.confidenceScore} />
                  </td>
                  <td className="px-4 py-4 align-top text-xs text-gray-600 leading-relaxed max-w-64">
                    {lead.reasoning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
