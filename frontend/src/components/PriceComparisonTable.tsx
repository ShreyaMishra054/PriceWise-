import React from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  RotateCcw,
  Star,
  Truck,
} from 'lucide-react';
import { formatINR } from '../api/client';
import type { ComparisonResult } from '../types';

interface PriceComparisonTableProps {
  comparison: ComparisonResult;
}

export const PriceComparisonTable: React.FC<PriceComparisonTableProps> = ({ comparison }) => {
  const { listings, unavailableRetailers, partialResult, dataDisclaimer, savingsAmount } = comparison;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-pw-text">Multi-Platform Price Comparison</h2>
          <p className="text-xs text-pw-muted">
            Matched by exact Brand, SKU ({comparison.product.sku}), and Model
          </p>
        </div>
        {savingsAmount != null && Number(savingsAmount) > 0 && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-success-bg px-3.5 py-1.5 text-xs font-bold text-pw-success">
            <Award className="h-4 w-4" />
            Save up to {formatINR(savingsAmount)} comparing across retailers
          </div>
        )}
      </div>

      {partialResult && unavailableRetailers.length > 0 && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <div>
            <span className="font-semibold">Partial Retailer Results: </span>
            Temporarily unavailable retailers ({unavailableRetailers.join(', ')}) were skipped gracefully. All available listings are shown below.
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-pw-border bg-white shadow-card">
        <table className="w-full min-w-[720px] text-left border-collapse">
          <thead>
            <tr className="border-b border-pw-border bg-pw-surface text-xs font-bold uppercase tracking-wider text-pw-muted">
              <th className="px-5 py-4">Retailer</th>
              <th className="px-5 py-4">Price</th>
              <th className="px-5 py-4">Discount</th>
              <th className="px-5 py-4">Rating</th>
              <th className="px-5 py-4">Delivery &amp; Returns</th>
              <th className="px-5 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-pw-border text-sm">
            {listings.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-pw-muted">
                  No matching in-stock retailer listings found for the selected options.
                </td>
              </tr>
            ) : (
              listings.map((item) => (
                <tr
                  key={item.id}
                  className={`transition-colors ${
                    item.isLowestPrice ? 'bg-purple-50/50 hover:bg-purple-50' : 'hover:bg-pw-surface/60'
                  }`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pw-secondary text-xs font-extrabold text-pw-primary">
                        {item.retailerName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-pw-text">{item.retailerName}</span>
                          {item.isLowestPrice && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-pw-success px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                              <CheckCircle2 className="h-3 w-3" />
                              Lowest Price
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-pw-muted">
                          {item.size && <span>Size: {item.size}</span>}
                          {item.colour && <span>• {item.colour}</span>}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="font-extrabold text-base text-pw-text">
                      {formatINR(item.price)}
                    </div>
                    {item.originalPrice && Number(item.originalPrice) > Number(item.price) && (
                      <div className="text-xs text-pw-muted line-through">
                        {formatINR(item.originalPrice)}
                      </div>
                    )}
                    <div className="mt-0.5 text-[11px] font-medium text-pw-muted">
                      Final: <span className="font-semibold text-pw-text">{formatINR(item.finalPrice)}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    {item.discountPercentage && Number(item.discountPercentage) > 0 ? (
                      <span className="inline-flex rounded-full bg-pw-secondary px-2.5 py-1 text-xs font-bold text-pw-primary">
                        {Math.round(Number(item.discountPercentage))}% OFF
                      </span>
                    ) : (
                      <span className="text-xs text-pw-muted">—</span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    {item.rating != null ? (
                      <>
                        <div className="flex items-center gap-1 font-semibold text-pw-text">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span>{Number(item.rating).toFixed(1)}</span>
                        </div>
                        {item.reviewCount != null && (
                          <div className="text-[11px] text-pw-muted">
                            {item.reviewCount.toLocaleString('en-IN')} reviews
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="text-xs text-pw-muted">No rating</span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    {item.deliveryCharge != null ? (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-pw-text">
                        <Truck className="h-3.5 w-3.5 text-pw-primary" />
                        {Number(item.deliveryCharge) === 0 ? (
                          <span className="text-pw-success">Free Delivery</span>
                        ) : (
                          <span>+{formatINR(item.deliveryCharge)} shipping</span>
                        )}
                      </div>
                    ) : null}
                    {item.estimatedDelivery && (
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-pw-muted">
                        <Clock className="h-3 w-3" />
                        {item.estimatedDelivery}
                      </div>
                    )}
                    {item.returnPolicy && (
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-pw-muted">
                        <RotateCcw className="h-3 w-3" />
                        {item.returnPolicy}
                      </div>
                    )}
                    {item.deliveryCharge == null && !item.estimatedDelivery && !item.returnPolicy && (
                      <span className="text-xs text-pw-muted">—</span>
                    )}
                  </td>

                  <td className="px-5 py-4 text-right">
                    {item.purchaseUrl && /^https?:\/\//i.test(item.purchaseUrl) ? (
                      <a
                        href={item.purchaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={item.isLowestPrice ? 'pw-btn-primary py-2 px-4 text-xs' : 'pw-btn-secondary py-2 px-4 text-xs'}
                      >
                        Buy Now
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-pw-muted">Link unavailable</span>
                    )}
                    {item.lastUpdated && (
                      <div className="mt-1 text-[10px] text-pw-muted">
                        Updated {new Date(item.lastUpdated).toLocaleDateString('en-IN')}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-purple-100 bg-pw-surface px-4 py-2.5 text-xs text-pw-muted">
        <Info className="h-4 w-4 shrink-0 text-pw-primary" />
        <span>{dataDisclaimer}</span>
      </div>
    </div>
  );
};
