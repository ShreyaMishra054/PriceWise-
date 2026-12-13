import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  ExternalLink,
  Scale,
  Star,
  Tag,
} from 'lucide-react';
import { comparisonApi, formatINR, historyApi, recommendationApi } from '../api/client';
import { PriceAlertModal } from '../components/PriceAlertModal';
import { PriceComparisonTable } from '../components/PriceComparisonTable';
import { PriceHistoryChart } from '../components/PriceHistoryChart';
import { SpecificationTable } from '../components/SpecificationTable';
import { WishlistButton } from '../components/WishlistButton';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id || 1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [range, setRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');
  const [alertOpen, setAlertOpen] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setImgError(false);
  }, [productId]);

  const { data: comparison, isLoading, isError } = useQuery({
    queryKey: ['comparison', productId],
    queryFn: () => comparisonApi.compareProduct(productId),
    enabled: !Number.isNaN(productId),
  });

  const { data: history, isLoading: historyLoading } = useQuery({
    queryKey: ['price-history', productId, range],
    queryFn: () => historyApi.getPriceHistory(productId, range),
    enabled: !Number.isNaN(productId),
  });

  const { data: recommendations = [] } = useQuery({
    queryKey: ['product-recs', productId],
    queryFn: () => recommendationApi.getForProduct(productId),
    enabled: !Number.isNaN(productId),
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-96 rounded-3xl bg-pw-surface animate-pulse" />
      </div>
    );
  }

  if (isError || !comparison) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-pw-text">Product not found</h1>
        <Link to="/search" className="pw-btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  const { product, lowestPriceListing, savingsAmount } = comparison;
  const images = product.galleryUrls && product.galleryUrls.length > 0 ? product.galleryUrls : [product.imageUrl];
  const activeUrl = images[selectedImage] || product.imageUrl || `/images/products/${product.sku}.svg`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      <Link
        to="/search"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-pw-muted hover:text-pw-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to search results
      </Link>

      {/* Top Product Hero Overview */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Image Gallery */}
        <div className="lg:col-span-5 space-y-3">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-pw-border bg-pw-surface shadow-card">
            {!imgError && activeUrl ? (
              <img
                src={activeUrl}
                alt={product.name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-pw-secondary/60 p-6 text-center">
                <Tag className="h-12 w-12 text-pw-primary mb-2" />
                <span className="text-sm font-bold text-pw-text">{product.brand}</span>
                <span className="text-xs text-pw-muted">{product.name}</span>
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-3">
              {images.map((url, idx) => (
                <button
                  key={url + idx}
                  type="button"
                  onClick={() => {
                    setSelectedImage(idx);
                    setImgError(false);
                  }}
                  className={`h-20 w-24 overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImage === idx ? 'border-pw-primary shadow-sm' : 'border-pw-border opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Summary & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
                {product.brand}
              </span>
              <span className="rounded-full border border-pw-border bg-pw-surface px-3 py-1 text-xs font-semibold text-pw-muted">
                {product.mainCategory === 'FASHION' ? 'Fashion & Clothing' : 'Electronics'} • {product.categoryName}
              </span>
              <span className="text-xs font-medium text-pw-muted">SKU: {product.sku}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-pw-text">{product.name}</h1>

            <div className="flex items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-1 rounded-full bg-pw-surface px-3 py-1 text-xs font-bold text-pw-text border border-pw-border">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {Number(product.averageRating || 4.5).toFixed(1)}
              </div>
              <span className="text-xs font-medium text-pw-muted">
                {product.reviewCount?.toLocaleString('en-IN') || 0} verified ratings across platforms
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-pw-muted leading-relaxed">{product.description}</p>

          {/* Best Price Banner */}
          {lowestPriceListing && (
            <div className="rounded-2xl border border-purple-200 bg-pw-surface p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-pw-success">
                    <CheckCircle2 className="h-4 w-4" />
                    Lowest Price Available on {lowestPriceListing.retailerName}
                  </span>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-pw-text">
                      {formatINR(lowestPriceListing.finalPrice)}
                    </span>
                    {lowestPriceListing.originalPrice && (
                      <span className="text-sm text-pw-muted line-through">
                        {formatINR(lowestPriceListing.originalPrice)}
                      </span>
                    )}
                    {lowestPriceListing.discountPercentage && Number(lowestPriceListing.discountPercentage) > 0 && (
                      <span className="rounded-full bg-pw-primary px-2.5 py-0.5 text-xs font-bold text-white">
                        {Math.round(Number(lowestPriceListing.discountPercentage))}% OFF
                      </span>
                    )}
                  </div>
                </div>

                <a
                  href={lowestPriceListing.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pw-btn-primary px-6 py-3"
                >
                  Buy on {lowestPriceListing.retailerName}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              {savingsAmount != null && Number(savingsAmount) > 0 && (
                <p className="text-xs font-semibold text-pw-success">
                  You save {formatINR(savingsAmount)} compared to the highest-priced platform.
                </p>
              )}
            </div>
          )}

          {/* Available Variants */}
          <div className="grid gap-4 sm:grid-cols-2">
            {product.availableSizes && product.availableSizes.length > 0 && (
              <div className="rounded-2xl border border-pw-border p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-pw-muted mb-2">
                  Available Sizes / Capacities
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.availableSizes.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg border border-pw-border bg-pw-surface px-2.5 py-1 text-xs font-semibold text-pw-text"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {product.availableColours && product.availableColours.length > 0 && (
              <div className="rounded-2xl border border-pw-border p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-pw-muted mb-2">
                  Available Colours
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {product.availableColours.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-pw-border bg-pw-surface px-2.5 py-1 text-xs font-semibold text-pw-text"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <WishlistButton
              product={product}
              currentLowestPrice={lowestPriceListing?.finalPrice}
              variant="pill"
            />
            <button
              type="button"
              onClick={() => setAlertOpen(true)}
              className="pw-btn-secondary"
            >
              <Bell className="h-4 w-4" />
              Set Price Alert
            </button>
            <Link to={`/compare/${product.id}`} className="pw-btn-secondary">
              <Scale className="h-4 w-4" />
              Full Comparison View
            </Link>
          </div>
        </div>
      </div>

      {/* Retailer Comparison */}
      <PriceComparisonTable comparison={comparison} />

      {/* Specifications + Price History */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SpecificationTable product={product} />
        </div>
        <div className="lg:col-span-7">
          {history && (
            <PriceHistoryChart
              history={history}
              range={range}
              onRangeChange={setRange}
              loading={historyLoading}
            />
          )}
        </div>
      </div>

      {/* Similar Recommendations */}
      {recommendations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-pw-text">Recommended Alternatives</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((rec) => (
              <Link
                key={rec.product.id}
                to={`/products/${rec.product.id}`}
                className="pw-card p-4 flex flex-col justify-between"
              >
                <div>
                  <img
                    src={rec.product.imageUrl}
                    alt={rec.product.name}
                    className="aspect-[4/3] w-full rounded-xl object-cover bg-pw-surface mb-3"
                  />
                  <span className="inline-block rounded-full bg-pw-secondary px-2.5 py-0.5 text-[10px] font-bold text-pw-primary mb-1">
                    {rec.recommendationReason}
                  </span>
                  <h3 className="text-sm font-bold text-pw-text line-clamp-2">{rec.product.name}</h3>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-base font-extrabold text-pw-text">
                    {formatINR(rec.bestListing.finalPrice)}
                  </span>
                  <span className="font-semibold text-pw-success">{rec.bestListing.retailerName}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <PriceAlertModal
        open={alertOpen}
        onClose={() => setAlertOpen(false)}
        productId={product.id}
        productName={product.name}
        currentPrice={lowestPriceListing?.finalPrice}
      />
    </div>
  );
};
