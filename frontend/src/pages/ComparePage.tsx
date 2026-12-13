import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Bell, Scale } from 'lucide-react';
import { catalogApi, comparisonApi } from '../api/client';
import { PriceAlertModal } from '../components/PriceAlertModal';
import { PriceComparisonTable } from '../components/PriceComparisonTable';
import { SpecificationTable } from '../components/SpecificationTable';

export const ComparePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productId = Number(id || 1);
  const [alertOpen, setAlertOpen] = useState(false);

  const { data: allProducts = [] } = useQuery({
    queryKey: ['all-products-select'],
    queryFn: () => catalogApi.getProducts(),
  });

  const { data: comparison, isLoading } = useQuery({
    queryKey: ['comparison-page', productId],
    queryFn: () => comparisonApi.compareProduct(productId),
    enabled: !Number.isNaN(productId),
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
            <Scale className="h-3.5 w-3.5" />
            Exact Product &amp; Variant Comparison
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-pw-text">
            {comparison?.product.name || 'Compare Product Prices'}
          </h1>
          <p className="text-xs sm:text-sm text-pw-muted">
            Side-by-side retailer pricing, shipping, discounts, and category-specific specifications
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            value={productId}
            onChange={(e) => navigate(`/compare/${e.target.value}`)}
            className="rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-sm font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
          >
            {allProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand} — {p.name}
              </option>
            ))}
          </select>

          {comparison && (
            <button
              type="button"
              onClick={() => setAlertOpen(true)}
              className="pw-btn-primary shrink-0"
            >
              <Bell className="h-4 w-4" />
              Set Price Alert
            </button>
          )}
        </div>
      </div>

      {isLoading || !comparison ? (
        <div className="h-96 rounded-3xl bg-pw-surface animate-pulse" />
      ) : (
        <>
          <div className="pw-card p-5 flex flex-col sm:flex-row items-center gap-6">
            <img
              src={comparison.product.imageUrl}
              alt={comparison.product.name}
              className="h-28 w-36 rounded-2xl object-cover bg-pw-surface shrink-0"
            />
            <div className="flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase text-pw-primary">
                  {comparison.product.brand}
                </span>
                <span className="text-xs text-pw-muted">• {comparison.product.categoryName}</span>
                <span className="text-xs text-pw-muted">• Model: {comparison.product.modelNumber}</span>
              </div>
              <p className="text-sm text-pw-muted line-clamp-2">{comparison.product.description}</p>
            </div>
            <Link to={`/products/${comparison.product.id}`} className="pw-btn-secondary shrink-0">
              View Full Product Page
            </Link>
          </div>

          <PriceComparisonTable comparison={comparison} />

          <SpecificationTable product={comparison.product} />

          <PriceAlertModal
            open={alertOpen}
            onClose={() => setAlertOpen(false)}
            productId={comparison.product.id}
            productName={comparison.product.name}
            currentPrice={comparison.lowestFinalPrice}
          />
        </>
      )}
    </div>
  );
};
