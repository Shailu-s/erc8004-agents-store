'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { AgentCategory, CATEGORY_META } from '@/types/agent';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onCategoryChange?: (category: AgentCategory | 'all') => void;
  onFreeToggle?: (free: boolean) => void;
  selectedCategory?: AgentCategory | 'all';
  showFreeOnly?: boolean;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onCategoryChange,
  onFreeToggle,
  selectedCategory: externalCategory,
  showFreeOnly: externalFreeOnly,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AgentCategory | 'all'>(externalCategory || 'all');
  const [showFreeOnly, setShowFreeOnly] = useState(externalFreeOnly || false);
  const [showFilters, setShowFilters] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync external props
  useEffect(() => {
    if (externalCategory !== undefined) setSelectedCategory(externalCategory);
  }, [externalCategory]);

  useEffect(() => {
    if (externalFreeOnly !== undefined) setShowFreeOnly(externalFreeOnly);
  }, [externalFreeOnly]);

  // Live search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchQuery);
    }, 200);
    return () => clearTimeout(timer);
  }, [searchQuery, onSearch]);

  const categories = [
    { value: 'all' as const, label: 'All' },
    ...Object.entries(CATEGORY_META).map(([key, meta]) => ({
      value: key as AgentCategory,
      label: meta.label,
    })),
  ];

  const handleCategoryChange = (category: AgentCategory | 'all') => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  const handleFreeToggle = () => {
    const newValue = !showFreeOnly;
    setShowFreeOnly(newValue);
    onFreeToggle?.(newValue);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setShowFreeOnly(false);
    onSearch('');
    onCategoryChange?.('all');
    onFreeToggle?.(false);
  };

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || showFreeOnly;
  const activeCount = [searchQuery, selectedCategory !== 'all', showFreeOnly].filter(Boolean).length;

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search AI agents by name, category, or feature..."
          className="w-full pl-12 pr-24 py-3.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 transition-all shadow-sm"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg transition-colors ${
              showFilters || hasActiveFilters
                ? 'bg-teal-50 text-teal-600'
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            {activeCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 animate-slideDown shadow-sm">
          {/* Categories */}
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCategory === cat.value
                      ? 'bg-teal-500 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Free Toggle + Clear */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleFreeToggle}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                showFreeOnly
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <div className={`w-8 h-4 rounded-full transition-colors relative ${showFreeOnly ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${showFreeOnly ? 'left-4.5 translate-x-0' : 'left-0.5'}`}
                  style={{ left: showFreeOnly ? '18px' : '2px' }}
                />
              </div>
              Free Only
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-xs text-slate-500 hover:text-teal-600 font-medium transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
