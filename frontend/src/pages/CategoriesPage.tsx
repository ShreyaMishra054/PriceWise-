import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Laptop, Shirt } from 'lucide-react';
import { catalogApi } from '../api/client';

export const CategoriesPage: React.FC = () => {
  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => catalogApi.getCategories(),
  });

  const fashion = categories.filter((c) => c.mainCategory === 'FASHION');
  const electronics = categories.filter((c) => c.mainCategory === 'ELECTRONICS');

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-8 sm:p-10">
        <span className="inline-flex rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
          Focused Shopping Verticals
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-pw-text">Browse Categories</h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-pw-muted">
          PriceWise specializes exclusively in Fashion &amp; Clothing and Electronics so every product specification and retailer variant is matched accurately.
        </p>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-pw-surface animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pw-secondary text-pw-primary">
                  <Shirt className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-pw-text">Fashion &amp; Clothing</h2>
                  <p className="text-xs text-pw-muted">
                    Compare across Amazon Fashion, Myntra, AJIO, Flipkart, Meesho, Tata CLiQ, H&amp;M &amp; Shoppers Stop
                  </p>
                </div>
              </div>
              <Link to="/search?mainCategory=FASHION" className="pw-btn-secondary text-xs">
                View All Fashion
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {fashion.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/search?mainCategory=FASHION&categorySlug=${cat.slug}`}
                  className="pw-card p-5 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="text-base font-bold text-pw-text group-hover:text-pw-primary transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs text-pw-muted line-clamp-2">{cat.description}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-pw-primary">
                    Explore {cat.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pw-secondary text-pw-primary">
                  <Laptop className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-pw-text">Electronics</h2>
                  <p className="text-xs text-pw-muted">
                    Compare across Amazon, Flipkart, Croma, Reliance Digital, Vijay Sales &amp; Tata CLiQ
                  </p>
                </div>
              </div>
              <Link to="/search?mainCategory=ELECTRONICS" className="pw-btn-secondary text-xs">
                View All Electronics
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {electronics.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/search?mainCategory=ELECTRONICS&categorySlug=${cat.slug}`}
                  className="pw-card p-5 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="text-base font-bold text-pw-text group-hover:text-pw-primary transition-colors">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs text-pw-muted line-clamp-2">{cat.description}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-pw-primary">
                    Explore {cat.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};
