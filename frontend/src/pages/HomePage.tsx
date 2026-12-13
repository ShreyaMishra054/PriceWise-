import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  CheckCircle2,
  Laptop,
  Shirt,
  Sparkles,
  TrendingDown,
} from 'lucide-react';
import { catalogApi, formatINR, retailerApi } from '../api/client';
import { CategoryTabs } from '../components/CategoryTabs';
import { ProductGrid } from '../components/ProductGrid';
import { RetailerSelector } from '../components/RetailerSelector';
import { SearchBar } from '../components/SearchBar';
import type { MainCategory } from '../types';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMain, setSelectedMain] = useState<MainCategory | 'ALL'>('ALL');
  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(undefined);
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'popularity' | 'rating'>('featured');

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => catalogApi.getCategories(),
  });

  const { data: retailers = [] } = useQuery({
    queryKey: ['retailers'],
    queryFn: () => retailerApi.getRetailers(),
  });

  const { data: summaries = {} } = useQuery({
    queryKey: ['listing-summary'],
    queryFn: retailerApi.getListingSummary,
  });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products-home', selectedMain, selectedSlug],
    queryFn: () =>
      catalogApi.getProducts({
        mainCategory: selectedMain === 'ALL' ? undefined : selectedMain,
        categorySlug: selectedSlug,
      }),
  });

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    if (sortBy === 'price_asc') {
      copy.sort(
        (a, b) =>
          (summaries[String(a.id)]?.lowestPrice ?? 9999999) -
          (summaries[String(b.id)]?.lowestPrice ?? 9999999)
      );
    } else if (sortBy === 'price_desc') {
      copy.sort(
        (a, b) =>
          (summaries[String(b.id)]?.lowestPrice ?? 0) -
          (summaries[String(a.id)]?.lowestPrice ?? 0)
      );
    } else if (sortBy === 'popularity') {
      copy.sort((a, b) => Number(b.reviewCount || 0) - Number(a.reviewCount || 0));
    } else if (sortBy === 'rating') {
      copy.sort((a, b) => Number(b.averageRating || 0) - Number(a.averageRating || 0));
    }
    return copy;
  }, [products, summaries, sortBy]);

  return (
    <div className="bg-white">
      {/* Bright Lavender-Tinted SaaS Hero Section */}
      <section className="relative overflow-hidden border-b border-pw-border bg-pw-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-1.5 text-xs font-bold text-pw-primary shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Fashion &amp; Clothing + Electronics Price Intelligence
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-pw-text sm:text-5xl lg:text-[3.25rem] leading-[1.12]">
                Compare Prices.{' '}
                <span className="text-pw-primary">Find the Best Deal.</span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-pw-muted leading-relaxed">
                Compare products, prices, ratings and offers across your favourite shopping platforms in one place.
              </p>

              <div className="pt-1">
                <SearchBar size="lg" showSuggestions />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/search?mainCategory=FASHION')}
                  className="pw-btn-primary px-5 py-3"
                >
                  <Shirt className="h-4 w-4" />
                  Fashion &amp; Clothing
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/search?mainCategory=ELECTRONICS')}
                  className="pw-btn-secondary px-5 py-3"
                >
                  <Laptop className="h-4 w-4" />
                  Electronics
                </button>
              </div>
            </div>

            {/* Bright Visual Showcase Cards */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <Link
                to="/compare/1"
                className="pw-card p-3.5 flex flex-col justify-between group"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-pw-surface">
                  <img
                    src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
                    alt="Men's Black Hoodie"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-pw-success px-2.5 py-0.5 text-[10px] font-bold text-white">
                    Lowest on Myntra
                  </span>
                </div>
                <div className="mt-3">
                  <span className="text-[10px] font-bold uppercase text-pw-primary">Fashion</span>
                  <h3 className="text-sm font-bold text-pw-text truncate">Men&apos;s Black Hoodie</h3>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-base font-extrabold text-pw-text">{formatINR(1249)}</span>
                    <span className="text-[11px] font-semibold text-pw-success">6 stores</span>
                  </div>
                </div>
              </Link>

              <Link
                to="/compare/13"
                className="pw-card p-3.5 flex flex-col justify-between group mt-6"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-pw-surface">
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
                    alt="MacBook Air 13-inch M4"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-pw-primary px-2.5 py-0.5 text-[10px] font-bold text-white">
                    8% OFF
                  </span>
                </div>
                <div className="mt-3">
                  <span className="text-[10px] font-bold uppercase text-pw-primary">Electronics</span>
                  <h3 className="text-sm font-bold text-pw-text truncate">MacBook Air M4</h3>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-base font-extrabold text-pw-text">{formatINR(109900)}</span>
                    <span className="text-[11px] font-semibold text-pw-success">Save ₹2,590</span>
                  </div>
                </div>
              </Link>

              <div className="col-span-2 rounded-2xl border border-purple-200 bg-white p-4 shadow-card flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pw-success-bg text-pw-success">
                    <TrendingDown className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-pw-text">Exact Variant &amp; SKU Matching</p>
                    <p className="text-[11px] text-pw-muted">
                      Compares identical brand, model &amp; specs across 12 platforms
                    </p>
                  </div>
                </div>
                <CheckCircle2 className="h-5 w-5 shrink-0 text-pw-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Shopping Platforms Strip */}
      <section className="border-b border-pw-border bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">
                Supported Shopping Platforms (Sample / Modular Adapters)
              </p>
              <Link
                to="/deals"
                className="inline-flex items-center gap-1 text-xs font-semibold text-pw-primary hover:underline"
              >
                Explore Best Deals
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <RetailerSelector
              retailers={retailers}
              onToggleRetailer={(code) => navigate(`/search?retailer=${encodeURIComponent(code)}`)}
            />
          </div>
        </div>
      </section>

      {/* Product Listing Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-pw-text">
              Compare Top Fashion &amp; Electronics
            </h2>
            <p className="mt-1 text-sm text-pw-muted">
              Select a category or sort by lowest price and customer rating
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label className="text-xs font-semibold text-pw-muted">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-xl border border-pw-border bg-pw-surface px-3.5 py-2 text-xs font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price_asc">Lowest Price</option>
              <option value="price_desc">Highest Price</option>
              <option value="popularity">Popularity</option>
              <option value="rating">Highest Rating</option>
            </select>
          </div>
        </div>

        <CategoryTabs
          selectedMain={selectedMain}
          selectedSlug={selectedSlug}
          categories={categories}
          onSelectMain={setSelectedMain}
          onSelectSlug={setSelectedSlug}
        />

        <ProductGrid
          products={sortedProducts}
          summaries={summaries}
          loading={isLoading}
          onResetFilters={() => {
            setSelectedMain('ALL');
            setSelectedSlug(undefined);
          }}
        />
      </section>
    </div>
  );
};
