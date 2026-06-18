'use client';

import { useState } from 'react';
import { Search, Globe, Building2, Lightbulb } from 'lucide-react';
import type { AnalysisInput } from '@/types';

const EXAMPLES = [
  'An AI-powered full stack app builder for Indian developers and startups — like Bolt.new but with UPI, Aadhaar, and GST integrations, Hindi support, and India-hosted infrastructure',
  'A B2B SaaS project management tool for remote engineering teams with built-in AI code review and sprint analytics',
  'A subscription-based meal planning app for fitness enthusiasts with AI nutrition tracking and grocery delivery integration',
];

interface Props {
  onSubmit: (input: AnalysisInput) => void;
}

export default function InputForm({ onSubmit }: Props) {
  const [productIdea, setProductIdea] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [companyName, setCompanyName] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (productIdea.trim().length < 10) return;
    onSubmit({
      productIdea: productIdea.trim(),
      websiteUrl: websiteUrl.trim() || undefined,
      companyName: companyName.trim() || undefined,
    });
  }

  return (
    <div className="max-w-2xl mx-auto pt-12">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
          AI-Powered Intelligence
        </div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
          Competitor Analysis & Lead Generation
        </h1>
        <p className="text-gray-500 text-base leading-relaxed max-w-lg mx-auto">
          Describe your product or startup. Get a comprehensive competitive landscape, feature gaps,
          market opportunities, and qualified leads — in under a minute.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-5">
        {/* Product Idea */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Product Idea or Description
            <span className="text-red-500 ml-1">*</span>
          </label>
          <div className="relative">
            <Lightbulb size={15} className="absolute left-3 top-3.5 text-gray-400" />
            <textarea
              value={productIdea}
              onChange={(e) => setProductIdea(e.target.value)}
              placeholder="Describe your product, startup idea, or business concept in detail..."
              rows={4}
              className="w-full pl-9 pr-4 py-3 text-sm border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              required
              minLength={10}
              maxLength={2000}
            />
          </div>
          <p className="text-xs text-gray-400 mt-1.5">
            {productIdea.length}/2000 characters. More detail = better analysis.
          </p>
        </div>

        {/* Optional fields */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Website URL
              <span className="text-gray-400 font-normal ml-1">(optional)</span>
            </label>
            <div className="relative">
              <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://yourproduct.com"
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Company Name
              <span className="text-gray-400 font-normal ml-1">(optional)</span>
            </label>
            <div className="relative">
              <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Acme Inc."
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={productIdea.trim().length < 10}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors"
        >
          <Search size={15} />
          Run Competitor Analysis
        </button>
      </form>

      {/* Examples */}
      <div className="mt-8">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 text-center">
          Try an example
        </p>
        <div className="space-y-2">
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setProductIdea(ex)}
              className="w-full text-left text-xs text-gray-600 bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-indigo-300 hover:text-indigo-700 transition-colors leading-relaxed"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
