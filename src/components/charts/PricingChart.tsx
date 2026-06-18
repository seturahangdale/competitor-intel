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
import type { Competitor } from '@/types';

interface Props {
  competitors: Competitor[];
  productName: string;
}

interface TooltipPayload {
  name: string;
  value: number;
  payload: { name: string; price: number; model: string };
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload || payload.length === 0) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-gray-900">{d.name}</p>
      <p className="text-gray-500 capitalize">{d.model}</p>
      <p className="text-indigo-600 font-bold mt-1">
        {d.price === 0 ? 'Free' : `$${d.price}/mo`}
      </p>
    </div>
  );
}

export default function PricingChart({ competitors, productName }: Props) {
  const data = [
    { name: productName, price: 0, model: 'tbd', isOurs: true },
    ...competitors.map((c) => ({
      name: c.name,
      price: c.pricing.monthlyPrice,
      model: c.pricing.model,
      isOurs: false,
    })),
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-1">Pricing Comparison</h3>
      <p className="text-xs text-gray-400 mb-4">Starting monthly price (USD)</p>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#6b7280' }}
            angle={-30}
            textAnchor="end"
            interval={0}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#6b7280' }}
            tickFormatter={(v: number) => (v === 0 ? 'Free' : `$${v}`)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="price" radius={[4, 4, 0, 0]} maxBarSize={52}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.isOurs ? '#6366f1' : entry.price === 0 ? '#e5e7eb' : '#c7d2fe'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" /> Your product
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-indigo-200 inline-block" /> Paid competitors
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gray-200 inline-block" /> Free tier
        </span>
      </div>
    </div>
  );
}
