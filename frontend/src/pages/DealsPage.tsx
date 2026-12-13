import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Award, ExternalLink, Scale, Sparkles, Tag } from 'lucide-react';
import { formatINR, recommendationApi } from '../api/client';
import { CategoryTabs } from '../components/CategoryTabs';
import type { MainCategory } from '../types';

export const DealsPage: React.FC = () => {
  const [selectedMain, setSelectedMain] = useState<MainCategory | 'ALL'>('ALL');

  const { data: deals = [], isLoading } = useQuery({
    queryKey: ['best-deals', selectedMain],
    queryFn: () =>
      recommendationApi.getBestDeals(selectedMain === 'ALL' ? undefined : selectedMain, 12),
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Rule-Based Value Scoring Engine
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-pw-text">Top Multi-Platform Deals</h1>
          <p className="mt-1.5 text-sm text-pw-muted max-w-2xl">
            Ranked by discount depth, customer rating, free delivery, and savings compared against higher-priced retailers.
          </p>
        </div>
        <CategoryTabs
          selectedMain={selectedMain}
          onSelectMain={setSelectedMain}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 rounded-2xl bg-pw-surface animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal) => (
            <div key={deal.product.id} className="pw-card overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] bg-pw-surface overflow-hidden">
                <img
                  src={deal.product.imageUrl}
                  alt={deal.product.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-pw-primary px-3 py-1 text-xs font-bold text-white shadow-sm">
                  <Tag className="h-3 w-3" />
                  {Math.round(Number(deal.bestListing.discountPercentage || 0))}% OFF
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-pw-primary border border-purple-200">
                  Score {deal.valueScore}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-pw-success-bg px-2.5 py-0.5 text-[11px] font-bold text-pw-success mb-2">
                    <Award className="h-3 w-3" />
                    {deal.recommendationReason}
                  </div>
                  <Link to={`/products/${deal.product.id}`}>
                    <h3 className="text-base font-bold text-pw-text hover:text-pw-primary line-clamp-2">
                      {deal.product.name}
                    </h3>
                  </Link>
                  <p className="text-xs text-pw-muted mt-0.5">
                    {deal.product.brand} • Best on {deal.bestListing.retailerName}
                  </p>
                </div>

                <div className="border-t border-pw-border pt-3.5 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xl font-extrabold text-pw-text">
                        {formatINR(deal.bestListing.finalPrice)}
                      </span>
                      {deal.bestListing.originalPrice && (
                        <span className="ml-2 text-xs text-pw-muted line-through">
                          {formatINR(deal.bestListing.originalPrice)}
                        </span>
                      )}
                    </div>
                    {Number(deal.savingsAmount) > 0 && (
                      <span className="text-xs font-bold text-pw-success">
                        Save {formatINR(deal.savingsAmount)}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Link to={`/compare/${deal.product.id}`} className="pw-btn-secondary flex-1 py-2 text-xs">
                      <Scale className="h-3.5 w-3.5" />
                      Compare
                    </Link>
                    <a
                      href={deal.bestListing.purchaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pw-btn-primary py-2 px-4 text-xs"
                    >
                      Buy Now
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
