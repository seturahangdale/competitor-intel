'use client';

import { useState } from 'react';
import { Search, RotateCcw, AlertCircle, Zap } from 'lucide-react';
import InputForm from '@/components/InputForm';
import AnalysisTabs from '@/components/AnalysisTabs';
import type { AnalysisInput, AnalysisResult, LeadsResult, AppStatus, ActiveTab, ApiError } from '@/types';
import { MOCK_ANALYSIS, MOCK_LEADS } from '@/lib/mockData';

export default function HomePage() {
  const [status, setStatus] = useState<AppStatus>('idle');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [leads, setLeads] = useState<LeadsResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('analysis');

  async function handleAnalyze(input: AnalysisInput) {
    setStatus('analyzing-competitors');
    setError(null);
    setAnalysis(null);
    setLeads(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      const data = (await res.json()) as AnalysisResult | ApiError;

      if (!res.ok) {
        const err = data as ApiError;
        setError(err.error);
        setStatus('error');
        return;
      }

      const analysisResult = data as AnalysisResult;
      setAnalysis(analysisResult);
      setStatus('analyzing-leads');

      const leadsRes = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: analysisResult.product.name,
          targetMarket: analysisResult.product.targetMarket,
          description: analysisResult.product.description,
        }),
      });

      if (leadsRes.ok) {
        const leadsData = (await leadsRes.json()) as LeadsResult;
        setLeads(leadsData);
      }

      setStatus('done');
      setActiveTab('analysis');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  function handleReset() {
    setStatus('idle');
    setAnalysis(null);
    setLeads(null);
    setError(null);
  }

  function handleDemo() {
    setStatus('done');
    setAnalysis(MOCK_ANALYSIS);
    setLeads(MOCK_LEADS);
    setError(null);
    setActiveTab('analysis');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center">
              <Search size={14} className="text-white" />
            </div>
            <span className="font-bold text-gray-900 tracking-tight">Competitor Intel</span>
            <span className="text-gray-300 mx-1">|</span>
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wider hidden sm:block">
              AI-Powered Analysis
            </span>
          </div>
          {status !== 'idle' && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              <RotateCcw size={13} />
              <span className="hidden sm:inline">New Analysis</span>
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {status === 'idle' && (
          <div>
            <InputForm onSubmit={handleAnalyze} />
            <div className="max-w-2xl mx-auto mt-4 text-center">
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 font-medium">or</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              <button
                onClick={handleDemo}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-lg hover:border-indigo-300 hover:text-indigo-600 transition-colors shadow-sm"
              >
                <Zap size={14} className="text-amber-500" />
                Try Demo (no API key needed)
              </button>
              <p className="text-xs text-gray-400 mt-2">Loads a sample analysis for an AI app builder — Nexus</p>
            </div>
          </div>
        )}

        {(status === 'analyzing-competitors' || status === 'analyzing-leads') && (
          <LoadingState status={status} />
        )}

        {status === 'error' && (
          <div className="max-w-xl mx-auto mt-16 text-center">
            <div className="bg-white border border-red-200 rounded-xl p-8">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={24} className="text-red-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Analysis Failed</h2>
              <p className="text-sm text-gray-600 mb-6 leading-relaxed">{error}</p>
              {error?.includes('API key') && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-left text-xs font-mono text-gray-700 mb-6">
                  <p className="font-sans text-gray-500 text-xs mb-2 font-semibold">Add to .env.local:</p>
                  <p>ANTHROPIC_API_KEY=sk-ant-...</p>
                </div>
              )}
              <button
                onClick={handleReset}
                className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {status === 'done' && analysis && (
          <AnalysisTabs
            analysis={analysis}
            leads={leads}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        )}
      </main>
    </div>
  );
}

function LoadingState({ status }: { status: AppStatus }) {
  const steps = [
    { label: 'Analyzing product and market positioning', done: false },
    { label: 'Identifying top competitors', done: false },
    { label: 'Comparing features and pricing', done: status === 'analyzing-leads' },
    { label: 'Generating strategic recommendations', done: status === 'analyzing-leads' },
    { label: 'Finding decision-makers and leads', done: false },
  ];

  const activeIndex = status === 'analyzing-competitors' ? 1 : 4;

  return (
    <div className="max-w-md mx-auto mt-20 text-center">
      <div className="w-10 h-10 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
      <h2 className="text-base font-semibold text-gray-900 mb-6">
        {status === 'analyzing-competitors' ? 'Running competitor analysis...' : 'Generating leads...'}
      </h2>
      <div className="space-y-3 text-left bg-white border border-gray-200 rounded-xl p-5">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                step.done
                  ? 'bg-green-100 text-green-600'
                  : i === activeIndex
                  ? 'bg-indigo-100 text-indigo-600'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {step.done ? (
                <svg viewBox="0 0 24 24" className="w-3 h-3 fill-none stroke-current stroke-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : i === activeIndex ? (
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-gray-300" />
              )}
            </div>
            <span className={`text-sm ${step.done ? 'text-gray-400 line-through' : i === activeIndex ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4">This usually takes 20–40 seconds.</p>
    </div>
  );
}
