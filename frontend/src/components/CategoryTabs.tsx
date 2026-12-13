import React from 'react';
import { Laptop, Shirt, Sparkles } from 'lucide-react';
import type { Category, MainCategory } from '../types';

interface CategoryTabsProps {
  selectedMain?: MainCategory | 'ALL';
  selectedSlug?: string;
  categories?: Category[];
  onSelectMain: (main: MainCategory | 'ALL') => void;
  onSelectSlug?: (slug?: string) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  selectedMain = 'ALL',
  selectedSlug,
  categories = [],
  onSelectMain,
  onSelectSlug,
}) => {
  const filteredSubcategories =
    selectedMain === 'ALL'
      ? categories
      : categories.filter((c) => c.mainCategory === selectedMain);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            onSelectMain('ALL');
            onSelectSlug?.(undefined);
          }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            selectedMain === 'ALL'
              ? 'bg-pw-primary text-white shadow-sm'
              : 'bg-pw-surface text-pw-text border border-pw-border hover:border-pw-primary hover:text-pw-primary'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          All Categories
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectMain('FASHION');
            onSelectSlug?.(undefined);
          }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            selectedMain === 'FASHION'
              ? 'bg-pw-primary text-white shadow-sm'
              : 'bg-pw-surface text-pw-text border border-pw-border hover:border-pw-primary hover:text-pw-primary'
          }`}
        >
          <Shirt className="h-4 w-4" />
          Fashion &amp; Clothing
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectMain('ELECTRONICS');
            onSelectSlug?.(undefined);
          }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            selectedMain === 'ELECTRONICS'
              ? 'bg-pw-primary text-white shadow-sm'
              : 'bg-pw-surface text-pw-text border border-pw-border hover:border-pw-primary hover:text-pw-primary'
          }`}
        >
          <Laptop className="h-4 w-4" />
          Electronics
        </button>
      </div>

      {filteredSubcategories.length > 0 && onSelectSlug && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectSlug(undefined)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              !selectedSlug
                ? 'bg-pw-secondary text-pw-primary border border-purple-300'
                : 'bg-white text-pw-muted border border-pw-border hover:border-pw-primary hover:text-pw-primary'
            }`}
          >
            All Subcategories
          </button>
          {filteredSubcategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectSlug(cat.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedSlug === cat.slug
                  ? 'bg-pw-secondary text-pw-primary border border-purple-300'
                  : 'bg-white text-pw-text border border-pw-border hover:border-pw-primary hover:text-pw-primary'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
