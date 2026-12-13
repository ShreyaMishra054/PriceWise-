import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, Star, Tag } from 'lucide-react';
import { formatINR } from '../api/client';
import type { ListingSummary, Product } from '../types';
import { WishlistButton } from './WishlistButton';

interface ProductCardProps {
  product: Product;
  summary?: ListingSummary;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, summary }) => {
  const [imgSrc, setImgSrc] = useState<string>(product.imageUrl || `/images/products/${product.sku}.svg`);
  const [imgError, setImgError] = useState(false);

  const handleImgError = () => {
    const localFallback = `/images/products/${product.sku}.svg`;
    if (imgSrc !== localFallback) {
      setImgSrc(localFallback);
    } else {
      setImgError(true);
    }
  };

  const lowestPrice = summary?.lowestPrice;
  const originalPrice = summary?.originalPrice;
  const discountPct = summary?.maxDiscountPercentage ? Math.round(Number(summary.maxDiscountPercentage)) : 0;

  return (
    <div className="pw-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-pw-surface">
        <Link to={`/products/${product.id}`} className="block h-full w-full">
          {!imgError && imgSrc ? (
            <img
              src={imgSrc}
              alt={product.name}
              onError={handleImgError}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-pw-secondary/60 p-4 text-center">
              <Tag className="h-8 w-8 text-pw-primary mb-2" />
              <span className="text-xs font-semibold text-pw-text">{product.brand}</span>
              <span className="text-[11px] text-pw-muted">{product.categoryName}</span>
            </div>
          )}
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="inline-flex items-center rounded-full bg-pw-primary px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              {discountPct}% OFF
            </span>
          )}
          <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-pw-text border border-pw-border shadow-sm">
            {product.mainCategory === 'FASHION' ? 'Fashion' : 'Electronics'}
          </span>
        </div>

        <div className="absolute right-3 top-3">
          <WishlistButton product={product} currentLowestPrice={lowestPrice} />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-pw-primary">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 rounded-full bg-pw-surface px-2 py-0.5 text-xs font-semibold text-pw-text">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{Number(product.averageRating || 4.5).toFixed(1)}</span>
              <span className="text-pw-muted font-normal">({product.reviewCount?.toLocaleString('en-IN') || 0})</span>
            </div>
          </div>

          <Link to={`/products/${product.id}`}>
            <h3 className="text-base font-bold text-pw-text line-clamp-2 group-hover:text-pw-primary transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 text-xs text-pw-muted line-clamp-1">{product.categoryName}</p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-pw-border/80 space-y-3">
          <div>
            {summary ? (
              <>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-pw-text">
                    {formatINR(lowestPrice)}
                  </span>
                  {originalPrice && Number(originalPrice) > Number(lowestPrice) && (
                    <span className="text-xs text-pw-muted line-through">
                      {formatINR(originalPrice)}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-pw-success-bg px-2 py-0.5 font-semibold text-pw-success">
                    Lowest on {summary.lowestRetailerName}
                  </span>
                  <span className="text-pw-muted font-medium">
                    {summary.retailerCount} stores
                  </span>
                </div>
              </>
            ) : (
              <div className="text-xs font-medium text-pw-muted">
                Compare across retailers
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/compare/${product.id}`}
              className="pw-btn-secondary flex-1 py-2 text-xs"
            >
              <Scale className="h-3.5 w-3.5" />
              Compare Prices
            </Link>
            <Link
              to={`/products/${product.id}`}
              className="rounded-xl border border-pw-border bg-white px-3 py-2 text-xs font-semibold text-pw-text hover:border-pw-primary hover:text-pw-primary transition-colors"
            >
              Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
