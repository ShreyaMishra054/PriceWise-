import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { catalogApi, retailerApi } from '../api/client';
import { FilterSidebar, type FilterState } from '../components/FilterSidebar';
import { ProductGrid } from '../components/ProductGrid';
import { RetailerSelector } from '../components/RetailerSelector';
import { SearchBar } from '../components/SearchBar';
import type { MainCategory } from '../types';

export const SearchResultsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const initialMain = (searchParams.get('mainCategory') as MainCategory | null) || undefined;
  const initialSlug = searchParams.get('categorySlug') || undefined;
  const initialRetailer = searchParams.get('retailer');

  const [query, setQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState<'relevance' | 'price_asc' | 'price_desc' | 'popularity' | 'rating'>('relevance');
  const [filters, setFilters] = useState<FilterState>({
    mainCategory: initialMain,
    categorySlug: initialSlug,
    brand: undefined,
    minPrice: 0,
    maxPrice: 350000,
    minRating: 0,
    retailers: initialRetailer ? [initialRetailer] : [],
  });

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setFilters((prev) => ({
      ...prev,
      mainCategory: (searchParams.get('mainCategory') as MainCategory | null) || undefined,
      categorySlug: searchParams.get('categorySlug') || undefined,
      retailers: searchParams.get('retailer') ? [searchParams.get('retailer')!] : prev.retailers,
    }));
  }, [searchParams]);

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => catalogApi.getCategories(),
  });

  const { data: brands = [] } = useQuery({
    queryKey: ['brands', filters.mainCategory],
    queryFn: () => catalogApi.getBrands(filters.mainCategory),
  });

  const { data: retailers = [] } = useQuery({
    queryKey: ['retailers', filters.mainCategory],
    queryFn: () => retailerApi.getRetailers(filters.mainCategory),
  });

  const { data: summaries = {} } = useQuery({
    queryKey: ['listing-summary'],
    queryFn: retailerApi.getListingSummary,
  });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['search-products', query, filters.mainCategory, filters.categorySlug, filters.brand, filters.minRating],
    queryFn: () =>
      catalogApi.getProducts({
        q: query || undefined,
        mainCategory: filters.mainCategory,
        categorySlug: filters.categorySlug,
        brand: filters.brand,
        minRating: filters.minRating > 0 ? filters.minRating : undefined,
      }),
  });

  const filteredAndSorted = useMemo(() => {
    const filtered = products.filter((p) => {
      const sum = summaries[String(p.id)];
      if (sum) {
        const price = Number(sum.lowestPrice);
        if (price < filters.minPrice || price > filters.maxPrice) {
          return false;
        }
      }
      if (filters.retailers.length > 0) {
        const codes = sum?.retailerCodes || [];
        if (codes.length > 0) {
          if (!filters.retailers.some((r) => codes.includes(r))) {
            return false;
          }
        } else {
          const matchingRetailer = retailers.some(
            (r) =>
              filters.retailers.includes(r.code) &&
              (r.supportedCategory === 'BOTH' || r.supportedCategory === p.mainCategory)
          );
          if (!matchingRetailer) return false;
        }
      }
      return true;
    });

    const copy = [...filtered];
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
  }, [products, summaries, filters, sortBy, retailers]);

  const handleSearch = (newQ: string) => {
    setQuery(newQ);
    const nextParams = new URLSearchParams(searchParams);
    if (newQ) nextParams.set('q', newQ);
    else nextParams.delete('q');
    setSearchParams(nextParams);
  };

  const resetAll = () => {
    setQuery('');
    setFilters({
      mainCategory: undefined,
      categorySlug: undefined,
      brand: undefined,
      minPrice: 0,
      maxPrice: 350000,
      minRating: 0,
      retailers: [],
    });
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-3xl border border-purple-100 bg-pw-surface p-6 space-y-4">
        <SearchBar initialQuery={query} onSearch={handleSearch} size="md" />
        <RetailerSelector
          retailers={retailers}
          selectedRetailers={filters.retailers}
          onToggleRetailer={(code) =>
            setFilters((prev) => ({
              ...prev,
              retailers: prev.retailers.includes(code)
                ? prev.retailers.filter((c) => c !== code)
                : [...prev.retailers, code],
            }))
          }
          title="Filter by Retailer"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <FilterSidebar
            filters={filters}
            categories={categories}
            brands={brands}
            retailers={retailers}
            onChange={setFilters}
            onReset={resetAll}
          />
        </div>

        <div className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-pw-text">
                {query ? `Results for "${query}"` : 'All Products'}
              </h1>
              <p className="text-xs text-pw-muted">
                Showing {filteredAndSorted.length} matched products across Fashion &amp; Electronics
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-pw-muted">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-pw-border bg-white px-3 py-2 text-xs font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="price_asc">Lowest Price</option>
                <option value="price_desc">Highest Price</option>
                <option value="popularity">Popularity</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>

          <ProductGrid
            products={filteredAndSorted}
            summaries={summaries}
            loading={isLoading}
            onResetFilters={resetAll}
          />
        </div>
      </div>
    </div>
  );
};
