'use client';

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label,
} from 'recharts';
import type { Competitor } from '@/types';

interface Props {
  competitors: Competitor[];
  productName: string;
}

interface DataPoint {
  x: number;
  y: number;
  name: string;
  isOurs: boolean;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: DataPoint }> }) {
  if (!active || !payload || payload.length === 0) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-md text-xs">
      <p className="font-semibold text-gray-900">{d.name}</p>
      <p className="text-gray-500">Price: {d.x}/10</p>
      <p className="text-gray-500">Features: {d.y}/10</p>
    </div>
  );
}

function CustomDot(props: {
  cx?: number;
  cy?: number;
  payload?: DataPoint;
}) {
  const { cx = 0, cy = 0, payload } = props;
  if (!payload) return null;
  const isOurs = payload.isOurs;
  const r = isOurs ? 10 : 7;
  const fill = isOurs ? '#6366f1' : '#c7d2fe';
  const stroke = isOurs ? '#4f46e5' : '#a5b4fc';
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={2} />
      {isOurs && (
        <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize={9} fontWeight="bold">
          U
        </text>
      )}
    </g>
  );
}

function CustomLabel(props: {
  viewBox?: { cx?: number; cy?: number };
  value?: string;
}) {
  const { viewBox, value } = props;
  const cx = viewBox?.cx ?? 0;
  const cy = viewBox?.cy ?? 0;
  return (
    <text x={cx} y={cy - 14} textAnchor="middle" fill="#374151" fontSize={11} fontWeight="600">
      {value}
    </text>
  );
}

export default function PositioningChart({ competitors, productName }: Props) {
  const ourData: DataPoint[] = [{ x: 3, y: 5, name: productName, isOurs: true }];
  const compData: DataPoint[] = competitors.map((c) => ({
    x: c.marketPosition.x,
    y: c.marketPosition.y,
    name: c.name,
    isOurs: false,
  }));

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h3 className="text-sm font-semibold text-gray-900 mb-1">Market Positioning Map</h3>
      <p className="text-xs text-gray-400 mb-4">Price (x) vs Feature Richness (y)</p>
      <ResponsiveContainer width="100%" height={240}>
        <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis
            type="number"
            dataKey="x"
            name="Price"
            domain={[0, 10]}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            label={{ value: 'Price (Low → High)', position: 'insideBottom', offset: -5, fontSize: 10, fill: '#9ca3af' }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Features"
            domain={[0, 10]}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            label={{ value: 'Feature Richness', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#9ca3af' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine x={5} stroke="#e5e7eb" strokeDasharray="4 4" />
          <ReferenceLine y={5} stroke="#e5e7eb" strokeDasharray="4 4" />

          <Scatter name="Competitors" data={compData} shape={<CustomDot />}>
            {compData.map((entry) => (
              <Label
                key={entry.name}
                content={<CustomLabel value={entry.name} />}
                position="top"
              />
            ))}
          </Scatter>
          <Scatter name={productName} data={ourData} shape={<CustomDot />} />
        </ScatterChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-gray-400 border-t border-gray-100 pt-3">
        <div className="text-center">
          <p className="font-medium text-gray-600">Budget + Simple</p>
          <p>Bottom-left quadrant</p>
        </div>
        <div className="text-center">
          <p className="font-medium text-gray-600">Premium + Rich</p>
          <p>Top-right quadrant</p>
        </div>
      </div>
    </div>
  );
}
