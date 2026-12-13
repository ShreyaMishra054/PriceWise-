import React from 'react';
import { Filter, RotateCcw, Star } from 'lucide-react';
import { formatINR } from '../api/client';
import type { Category, MainCategory, Retailer } from '../types';

export interface FilterState {
  mainCategory?: MainCategory;
  categorySlug?: string;
  brand?: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  retailers: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  categories: Category[];
  brands: string[];
  retailers: Retailer[];
  onChange: (updated: FilterState) => void;
  onReset: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  categories,
  brands,
  retailers,
  onChange,
  onReset,
}) => {
  const visibleCategories = filters.mainCategory
    ? categories.filter((c) => c.mainCategory === filters.mainCategory)
    : categories;

  const toggleRetailer = (code: string) => {
    const exists = filters.retailers.includes(code);
    const next = exists
      ? filters.retailers.filter((r) => r !== code)
      : [...filters.retailers, code];
    onChange({ ...filters, retailers: next });
  };

  return (
    <aside className="rounded-2xl border border-pw-border bg-white p-5 shadow-card space-y-6 h-fit">
      <div className="flex items-center justify-between border-b border-pw-border pb-3.5">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-pw-primary" />
          <h3 className="text-sm font-bold text-pw-text">Filters</h3>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-pw-primary hover:underline"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Main Category */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">Main Category</p>
        <div className="grid grid-cols-1 gap-1.5">
          {[
            { label: 'All (Fashion & Electronics)', value: undefined },
            { label: 'Fashion & Clothing', value: 'FASHION' as MainCategory },
            { label: 'Electronics', value: 'ELECTRONICS' as MainCategory },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => onChange({ ...filters, mainCategory: opt.value, categorySlug: undefined })}
              className={`text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                filters.mainCategory === opt.value
                  ? 'bg-pw-secondary text-pw-primary'
                  : 'text-pw-text hover:bg-pw-surface'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subcategory */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">Subcategory</p>
        <select
          value={filters.categorySlug || ''}
          onChange={(e) => onChange({ ...filters, categorySlug: e.target.value || undefined })}
          className="w-full rounded-xl border border-pw-border bg-pw-surface px-3 py-2 text-xs font-medium text-pw-text focus:border-pw-primary focus:outline-none"
        >
          <option value="">All Subcategories</option>
          {visibleCategories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">Price Range</p>
          <span className="text-xs font-bold text-pw-primary">
            {formatINR(filters.minPrice)} – {formatINR(filters.maxPrice)}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-semibold text-pw-muted">Min (₹)</label>
            <input
              type="number"
              min={0}
              max={filters.maxPrice}
              step={500}
              value={filters.minPrice}
              onChange={(e) =>
                onChange({ ...filters, minPrice: Math.max(0, Number(e.target.value) || 0) })
              }
              className="mt-0.5 w-full rounded-xl border border-pw-border bg-pw-surface px-2.5 py-1.5 text-xs font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="text-[10px] font-semibold text-pw-muted">Max (₹)</label>
            <input
              type="number"
              min={filters.minPrice}
              max={350000}
              step={1000}
              value={filters.maxPrice}
              onChange={(e) =>
                onChange({ ...filters, maxPrice: Math.max(filters.minPrice, Number(e.target.value) || 350000) })
              }
              className="mt-0.5 w-full rounded-xl border border-pw-border bg-pw-surface px-2.5 py-1.5 text-xs font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
            />
          </div>
        </div>
        <input
          type="range"
          min={1000}
          max={350000}
          step={1000}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#7C3AED] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-pw-muted">
          <span>₹1,000</span>
          <span>₹3,50,000</span>
        </div>
      </div>

      {/* Brand */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">Brand</p>
        <select
          value={filters.brand || ''}
          onChange={(e) => onChange({ ...filters, brand: e.target.value || undefined })}
          className="w-full rounded-xl border border-pw-border bg-pw-surface px-3 py-2 text-xs font-medium text-pw-text focus:border-pw-primary focus:outline-none"
        >
          <option value="">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">Minimum Rating</p>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4, 4.5, 4.7].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => onChange({ ...filters, minRating: rating })}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                filters.minRating === rating
                  ? 'border-pw-primary bg-pw-secondary text-pw-primary'
                  : 'border-pw-border bg-white text-pw-text hover:bg-pw-surface'
              }`}
            >
              {rating === 0 ? (
                'All'
              ) : (
                <>
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {rating}+
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Retailer Filter */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">Retailers</p>
        <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
          {retailers.map((r) => (
            <label key={r.code} className="flex items-center gap-2 text-xs text-pw-text cursor-pointer py-0.5">
              <input
                type="checkbox"
                checked={filters.retailers.includes(r.code)}
                onChange={() => toggleRetailer(r.code)}
                className="h-3.5 w-3.5 rounded border-pw-border text-pw-primary focus:ring-pw-primary accent-[#7C3AED]"
              />
              <span className="font-medium">{r.retailerName}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};
