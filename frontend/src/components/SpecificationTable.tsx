import React from 'react';
import { ClipboardList } from 'lucide-react';
import type { Product } from '../types';

interface SpecificationTableProps {
  product: Product;
}

const FASHION_KEYS = ['Brand', 'Fabric', 'Size', 'Colour', 'Fit', 'Material', 'Care'];
const ELECTRONICS_KEYS = [
  'Brand',
  'Processor',
  'RAM',
  'Storage',
  'Display',
  'Battery',
  'Warranty',
  'Camera',
  'Drivers',
  'Sensor',
  'Ports',
  'Weight',
  'Resistance',
  'Water Resistance',
  'Connectivity',
  'Compatibility',
  'Protection',
  'Scroll Wheel',
];

export const SpecificationTable: React.FC<SpecificationTableProps> = ({ product }) => {
  const specs = product.specifications || {};
  const allowedKeys = product.mainCategory === 'FASHION' ? FASHION_KEYS : ELECTRONICS_KEYS;

  const entries = allowedKeys
    .filter((key) => specs[key] !== undefined && specs[key] !== '')
    .map((key) => [key, specs[key]] as [string, string]);

  // Fallback for any category-specific keys present in specs that aren't in the opposite category
  const oppositeKeys = product.mainCategory === 'FASHION' ? ELECTRONICS_KEYS : FASHION_KEYS;
  Object.entries(specs).forEach(([k, v]) => {
    if (
      v &&
      !entries.some(([ek]) => ek === k) &&
      !oppositeKeys.includes(k)
    ) {
      entries.push([k, v]);
    }
  });

  if (product.materialInfo && !entries.some(([k]) => k === 'Material')) {
    entries.push(['Material', product.materialInfo]);
  }

  return (
    <div className="rounded-2xl border border-pw-border bg-white shadow-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-pw-border bg-pw-surface px-5 py-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-pw-primary" />
          <h3 className="text-base font-bold text-pw-text">
            {product.mainCategory === 'FASHION' ? 'Apparel & Clothing Specifications' : 'Technical Specifications'}
          </h3>
        </div>
        <span className="rounded-full bg-pw-secondary px-3 py-1 text-xs font-semibold text-pw-primary">
          {product.categoryName}
        </span>
      </div>

      <div className="divide-y divide-pw-border">
        {entries.map(([key, value], index) => (
          <div
            key={key}
            className={`grid grid-cols-1 sm:grid-cols-3 gap-2 px-5 py-3.5 text-sm ${
              index % 2 === 0 ? 'bg-white' : 'bg-pw-surface/50'
            }`}
          >
            <div className="font-semibold text-pw-muted">{key}</div>
            <div className="sm:col-span-2 font-medium text-pw-text">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
