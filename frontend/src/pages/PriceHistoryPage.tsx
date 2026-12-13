import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { LineChart, Scale } from 'lucide-react';
import { catalogApi, historyApi } from '../api/client';
import { PriceHistoryChart } from '../components/PriceHistoryChart';

export const PriceHistoryPage: React.FC = () => {
  const [selectedProductId, setSelectedProductId] = useState<number>(1);
  const [range, setRange] = useState<'7d' | '30d' | '90d' | '1y'>('90d');

  const { data: products = [] } = useQuery({
    queryKey: ['products-history-select'],
    queryFn: () => catalogApi.getProducts(),
  });

  const { data: history, isLoading } = useQuery({
    queryKey: ['history-explorer', selectedProductId, range],
    queryFn: () => historyApi.getPriceHistory(selectedProductId, range),
  });

  const selectedProduct = products.find((p) => p.id === selectedProductId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
            <LineChart className="h-3.5 w-3.5" />
            Historical Price Analytics
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-pw-text">
            Price History Explorer
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-pw-muted">
            Analyze 7-day, 30-day, 90-day, and 1-year price movements across Fashion &amp; Electronics
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            value={selectedProductId}
            onChange={(e) => setSelectedProductId(Number(e.target.value))}
            className="rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand} — {p.name}
              </option>
            ))}
          </select>

          <Link to={`/compare/${selectedProductId}`} className="pw-btn-primary shrink-0">
            <Scale className="h-4 w-4" />
            Compare Retailers
          </Link>
        </div>
      </div>

      {selectedProduct && (
        <div className="pw-card p-5 flex items-center gap-4">
          <img
            src={selectedProduct.imageUrl}
            alt={selectedProduct.name}
            className="h-16 w-20 rounded-xl object-cover bg-pw-surface"
          />
          <div>
            <p className="text-xs font-bold uppercase text-pw-primary">{selectedProduct.brand}</p>
            <h2 className="text-lg font-bold text-pw-text">{selectedProduct.name}</h2>
            <p className="text-xs text-pw-muted">{selectedProduct.categoryName} • SKU: {selectedProduct.sku}</p>
          </div>
        </div>
      )}

      {history && (
        <PriceHistoryChart
          history={history}
          range={range}
          onRangeChange={setRange}
          loading={isLoading}
        />
      )}
    </div>
  );
};
