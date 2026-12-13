import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Info, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { formatINR } from '../api/client';
import type { PriceHistorySummary } from '../types';

interface PriceHistoryChartProps {
  history: PriceHistorySummary;
  range: '7d' | '30d' | '90d' | '1y';
  onRangeChange: (range: '7d' | '30d' | '90d' | '1y') => void;
  loading?: boolean;
}

const RANGES: Array<{ value: '7d' | '30d' | '90d' | '1y'; label: string }> = [
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '90d', label: '90 Days' },
  { value: '1y', label: '1 Year' },
];

export const PriceHistoryChart: React.FC<PriceHistoryChartProps> = ({
  history,
  range,
  onRangeChange,
  loading = false,
}) => {
  const chartData = (history?.points || []).map((pt) => ({
    date: new Date(pt.recordedAt).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
    }),
    price: Number(pt.price),
    retailer: pt.retailerName,
  }));

  const TrendIcon =
    history?.trend === 'FALLING'
      ? TrendingDown
      : history?.trend === 'RISING'
      ? TrendingUp
      : Minus;

  const trendColor =
    history?.trend === 'FALLING'
      ? 'bg-pw-success-bg text-pw-success'
      : history?.trend === 'RISING'
      ? 'bg-rose-50 text-rose-600'
      : 'bg-pw-secondary text-pw-primary';

  return (
    <div className="rounded-2xl border border-pw-border bg-white p-5 sm:p-6 shadow-card space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-lg font-bold text-pw-text">Price History</h3>
            {history?.trend && (
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${trendColor}`}>
                <TrendIcon className="h-3.5 w-3.5" />
                {history.trend}
                {history.priceChangePercent != null && ` (${Number(history.priceChangePercent) > 0 ? '+' : ''}${history.priceChangePercent}%)`}
              </span>
            )}
          </div>
          <p className="text-xs text-pw-muted mt-0.5">
            Track lowest observed prices over time to decide the best moment to buy
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-pw-surface p-1 border border-pw-border">
          {RANGES.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => onRangeChange(r.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                range === r.value
                  ? 'bg-pw-primary text-white shadow-sm'
                  : 'text-pw-text hover:text-pw-primary'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Current Price', value: formatINR(history?.currentPrice), highlight: true },
          { label: 'Lowest Historical', value: formatINR(history?.lowestPrice), green: true },
          { label: 'Highest Historical', value: formatINR(history?.highestPrice) },
          { label: 'Average Price', value: formatINR(history?.averagePrice) },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-pw-border bg-pw-surface p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-pw-muted">{stat.label}</p>
            <p
              className={`mt-1 text-lg font-extrabold ${
                stat.green ? 'text-pw-success' : stat.highlight ? 'text-pw-primary' : 'text-pw-text'
              }`}
            >
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="h-72 w-full">
        {loading ? (
          <div className="flex h-full items-center justify-center rounded-xl bg-pw-surface text-sm text-pw-muted">
            Loading historical price observations...
          </div>
        ) : chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center rounded-xl bg-pw-surface text-sm text-pw-muted">
            No price history points recorded in this window.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 16, left: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="pwPriceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: '#64668B' }}
                axisLine={{ stroke: '#E5E7EB' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `₹${Number(v).toLocaleString('en-IN')}`}
                tick={{ fontSize: 12, fill: '#64668B' }}
                axisLine={false}
                tickLine={false}
                width={75}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#EDE9FE',
                  borderRadius: '12px',
                  boxShadow: '0 8px 24px rgba(124, 58, 237, 0.12)',
                  color: '#25264A',
                }}
                formatter={(value: number) => [formatINR(value), 'Observed Price']}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#7C3AED"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#pwPriceFill)"
                activeDot={{ r: 6, fill: '#7C3AED', stroke: '#FFFFFF', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-purple-100 bg-pw-surface px-4 py-2.5 text-xs text-pw-muted">
        <Info className="h-4 w-4 shrink-0 text-pw-primary mt-0.5" />
        <span>
          {history?.disclaimer ||
            'Demonstration / Sample Price History: Marked points illustrate trend tracking and are not live retailer logs.'}
        </span>
      </div>
    </div>
  );
};
