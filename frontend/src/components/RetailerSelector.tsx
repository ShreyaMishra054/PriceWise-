import React from 'react';
import { Store } from 'lucide-react';
import type { Retailer } from '../types';

interface RetailerSelectorProps {
  retailers: Retailer[];
  selectedRetailers?: string[];
  onToggleRetailer?: (code: string) => void;
  title?: string;
}

const RETAILER_BADGE_STYLES: Record<string, string> = {
  AMAZON_FASHION: 'border-amber-200 bg-amber-50 text-amber-800',
  AMAZON: 'border-amber-200 bg-amber-50 text-amber-800',
  MYNTRA: 'border-pink-200 bg-pink-50 text-pink-700',
  AJIO: 'border-slate-200 bg-slate-50 text-slate-700',
  FLIPKART: 'border-blue-200 bg-blue-50 text-blue-700',
  MEESHO: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700',
  TATA_CLIQ: 'border-rose-200 bg-rose-50 text-rose-700',
  HM: 'border-red-200 bg-red-50 text-red-700',
  SHOPPERS_STOP: 'border-purple-200 bg-purple-50 text-purple-700',
  CROMA: 'border-teal-200 bg-teal-50 text-teal-700',
  RELIANCE_DIGITAL: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  VIJAY_SALES: 'border-orange-200 bg-orange-50 text-orange-700',
};

export const RetailerSelector: React.FC<RetailerSelectorProps> = ({
  retailers,
  selectedRetailers = [],
  onToggleRetailer,
  title,
}) => {
  return (
    <div className="space-y-2.5">
      {title && <p className="text-xs font-semibold uppercase tracking-wider text-pw-muted">{title}</p>}
      <div className="flex flex-wrap items-center gap-2.5">
        {retailers.map((r) => {
          const isSelected = selectedRetailers.includes(r.code);
          const badgeStyle = RETAILER_BADGE_STYLES[r.code] || 'border-pw-border bg-pw-surface text-pw-text';
          const unavailable = r.integrationStatus === 'MAINTENANCE' || r.integrationStatus === 'UNAVAILABLE';
          return (
            <button
              key={r.code}
              type="button"
              onClick={() => onToggleRetailer?.(r.code)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                onToggleRetailer ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default'
              } ${
                isSelected
                  ? 'border-pw-primary bg-pw-secondary text-pw-primary ring-2 ring-purple-200'
                  : badgeStyle
              } ${unavailable ? 'opacity-60 line-through' : ''}`}
              title={`${r.retailerName} (${r.dataSourceLabel})`}
            >
              <Store className="h-3.5 w-3.5" />
              <span>{r.retailerName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
