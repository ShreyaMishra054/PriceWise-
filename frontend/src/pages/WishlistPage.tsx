import React from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Heart, Scale, Trash2, TrendingDown } from 'lucide-react';
import { formatINR, retailerApi, wishlistApi } from '../api/client';

export const WishlistPage: React.FC = () => {
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: wishlistApi.list,
  });

  const { data: summaries = {} } = useQuery({
    queryKey: ['listing-summary'],
    queryFn: retailerApi.getListingSummary,
  });

  const removeMutation = useMutation({
    mutationFn: wishlistApi.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['wishlist'] }),
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
          <Heart className="h-3.5 w-3.5" />
          Saved Products &amp; Price Tracking
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-pw-text">Your Wishlist</h1>
        <p className="mt-1 text-sm text-pw-muted">
          Track lowest prices across retailers for your saved Fashion &amp; Electronics items.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 rounded-2xl bg-pw-surface animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-purple-200 bg-pw-surface p-12 text-center space-y-4">
          <Heart className="h-10 w-10 text-pw-primary mx-auto" />
          <h2 className="text-lg font-bold text-pw-text">Your wishlist is empty</h2>
          <p className="text-sm text-pw-muted max-w-md mx-auto">
            Browse products and tap the heart icon to save items and track their lowest prices.
          </p>
          <Link to="/search" className="pw-btn-primary">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const liveSummary = summaries[String(item.productId)];
            const currentLowest = liveSummary?.lowestPrice ?? item.currentLowestPrice;
            const dropped =
              item.trackedPrice != null &&
              currentLowest != null &&
              Number(currentLowest) < Number(item.trackedPrice);

            return (
              <div key={item.id} className="pw-card overflow-hidden flex flex-col">
                <Link to={`/products/${item.productId}`} className="aspect-[4/3] bg-pw-surface overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase text-pw-primary">{item.brand}</span>
                    <Link to={`/products/${item.productId}`}>
                      <h3 className="text-base font-bold text-pw-text hover:text-pw-primary mt-0.5">
                        {item.productName}
                      </h3>
                    </Link>
                  </div>

                  <div className="border-t border-pw-border pt-3.5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-pw-muted">Current Lowest</p>
                        <p className="text-xl font-extrabold text-pw-text">{formatINR(currentLowest)}</p>
                      </div>
                      {dropped && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-pw-success-bg px-2.5 py-1 text-xs font-bold text-pw-success">
                          <TrendingDown className="h-3.5 w-3.5" />
                          Price Dropped!
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Link to={`/compare/${item.productId}`} className="pw-btn-secondary flex-1 py-2 text-xs">
                        <Scale className="h-3.5 w-3.5" />
                        Compare
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeMutation.mutate(item.productId)}
                        className="rounded-xl border border-pw-border p-2 text-pw-muted hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
