import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

interface SearchBarProps {
  initialQuery?: string;
  onSearch?: (query: string) => void;
  placeholder?: string;
  size?: 'lg' | 'md';
  showSuggestions?: boolean;
}

const QUICK_SUGGESTIONS = [
  'Laptop',
  'Tablet',
  "Men's Black Hoodie",
  'Galaxy S25 Ultra',
  'MacBook Air',
  'Nike Sneakers',
];

export const SearchBar: React.FC<SearchBarProps> = ({
  initialQuery = '',
  onSearch,
  placeholder = "Search products, e.g. Men's Black Hoodie, MacBook Air M4, Nike Sneakers...",
  size = 'lg',
  showSuggestions = false,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const submitQuery = (q: string) => {
    const trimmed = q.trim();
    if (onSearch) {
      onSearch(trimmed);
    } else {
      navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(query);
  };

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex items-center gap-2 rounded-2xl border border-purple-200 bg-white p-1.5 shadow-card focus-within:border-pw-primary focus-within:ring-4 focus-within:ring-purple-100 transition-all ${
          size === 'lg' ? 'sm:p-2' : ''
        }`}
      >
        <div className="flex flex-1 items-center gap-3 pl-3">
          <Search className="h-5 w-5 shrink-0 text-pw-primary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={`w-full bg-transparent text-pw-text placeholder:text-pw-muted focus:outline-none ${
              size === 'lg' ? 'text-sm sm:text-base py-2' : 'text-sm py-1.5'
            }`}
          />
        </div>
        <button
          type="submit"
          className={`pw-btn-primary shrink-0 ${size === 'lg' ? 'px-6 py-3 text-sm sm:text-base' : 'px-4 py-2'}`}
        >
          Search
        </button>
      </form>

      {showSuggestions && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-pw-muted">Popular searches:</span>
          {QUICK_SUGGESTIONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setQuery(item);
                submitQuery(item);
              }}
              className="rounded-full border border-purple-200 bg-white px-3 py-1 text-xs font-medium text-pw-text hover:border-pw-primary hover:bg-pw-secondary hover:text-pw-primary transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
