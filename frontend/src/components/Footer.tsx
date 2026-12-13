import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-pw-border bg-pw-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pw-primary text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-lg font-extrabold text-pw-text">
                Price<span className="text-pw-primary">Wise</span>
              </span>
            </Link>
            <p className="text-sm text-pw-muted leading-relaxed">
              Compare prices, ratings, delivery charges, and historical trends across Fashion &amp; Clothing and Electronics in one bright workspace.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-pw-text mb-3">Categories</h4>
            <ul className="space-y-2 text-sm text-pw-muted">
              <li><Link to="/search?mainCategory=FASHION" className="hover:text-pw-primary">Fashion &amp; Clothing</Link></li>
              <li><Link to="/search?mainCategory=ELECTRONICS" className="hover:text-pw-primary">Electronics</Link></li>
              <li><Link to="/search?categorySlug=hoodies" className="hover:text-pw-primary">Hoodies &amp; Streetwear</Link></li>
              <li><Link to="/search?categorySlug=smartphones" className="hover:text-pw-primary">Smartphones &amp; Laptops</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-pw-text mb-3">Platform Tools</h4>
            <ul className="space-y-2 text-sm text-pw-muted">
              <li><Link to="/compare" className="hover:text-pw-primary">Price Comparison</Link></li>
              <li><Link to="/price-history" className="hover:text-pw-primary">Price History Charts</Link></li>
              <li><Link to="/alerts" className="hover:text-pw-primary">Target Price Alerts</Link></li>
              <li><Link to="/deals" className="hover:text-pw-primary">Best-Value Deals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-pw-text mb-3">Data Transparency</h4>
            <div className="rounded-2xl border border-purple-200 bg-white p-4 text-xs text-pw-muted space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-pw-primary">
                <ShieldCheck className="h-4 w-4" />
                Sample Retailer Feeds
              </div>
              <p>
                Retailer prices, delivery times, and historical charts use clearly labelled mock/sample adapters ready for authorized affiliate APIs.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-pw-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-pw-muted">
          <p>&copy; {new Date().getFullYear()} PriceWise Comparison Platform. Fashion &amp; Electronics Only.</p>
          <p>Built with Spring Boot Microservices, MySQL 8, Redis, Kafka &amp; React</p>
        </div>
      </div>
    </footer>
  );
};
