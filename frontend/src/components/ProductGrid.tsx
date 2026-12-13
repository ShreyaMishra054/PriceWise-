import React, { useEffect, useState } from 'react';
import { ChevronDown, PackageSearch } from 'lucide-react';
import type { ListingSummary, Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  summaries?: Record<string, ListingSummary>;
  loading?: boolean;
  emptyMessage?: string;
  onResetFilters?: () => void;
  pageSize?: number;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  summaries = {},
  loading = false,
  emptyMessage = 'No matching products found in Fashion & Electronics.',
  onResetFilters,
  pageSize = 12,
}) => {
  const [visibleCount, setVisibleCount] = useState(pageSize);

  useEffect(() => {
    setVisibleCount(pageSize);
  }, [products, pageSize]);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="pw-card overflow-hidden animate-pulse">
            <div className="aspect-[4/3] bg-pw-secondary/50" />
            <div className="p-5 space-y-3">
              <div className="h-3 w-20 rounded bg-pw-secondary" />
              <div className="h-5 w-3/4 rounded bg-pw-secondary" />
              <div className="h-4 w-1/2 rounded bg-pw-surface" />
              <div className="h-9 w-full rounded-xl bg-pw-secondary/70 mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-purple-200 bg-pw-surface p-12 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-pw-secondary text-pw-primary mb-4">
          <PackageSearch className="h-7 w-7" />
        </div>
        <h3 className="text-lg font-bold text-pw-text">No Products Found</h3>
        <p className="mt-1.5 text-sm text-pw-muted max-w-md mx-auto">{emptyMessage}</p>
        {onResetFilters && (
          <button onClick={onResetFilters} className="pw-btn-secondary mt-5">
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <div className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            summary={summaries[String(product.id)]}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-pw-border bg-pw-surface px-5 py-3.5">
        <p className="text-xs font-semibold text-pw-muted">
          Showing <span className="text-pw-text font-bold">{visibleProducts.length}</span> of{' '}
          <span className="text-pw-text font-bold">{products.length}</span> products
        </p>

        {hasMore && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + pageSize)}
              className="pw-btn-primary py-2 px-4 text-xs"
            >
              Load More ({Math.min(pageSize, products.length - visibleCount)} more)
              <ChevronDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(products.length)}
              className="pw-btn-secondary py-2 px-4 text-xs"
            >
              Show All ({products.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
