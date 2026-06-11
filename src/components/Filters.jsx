import React from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';

const CATEGORIES = [
  'All',
  'OTT',
  'Entertainment',
  'Music',
  'Productivity',
  'Utilities',
  'Health & Fitness',
  'Other'
];

export default function Filters({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  maxPrice,
  setMaxPrice,
  highestPossiblePrice, // Dynamic maximum price in data
  currency,
  onResetFilters
}) {
  return (
    <div className="glass-panel border border-slate-200/50 dark:border-slate-800/40 rounded-xl p-5 flex flex-col gap-4 shadow-sm backdrop-blur-sm animate-fade-in w-full">
      {/* Search and Sort row */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 dark:text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subscriptions by name..."
            className="w-full bg-slate-50 border border-slate-200/80 dark:bg-slate-900/60 dark:border-slate-800 text-slate-800 dark:text-slate-100 pl-10 pr-4 py-2.5 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
          />
        </div>

        {/* Sorting and Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider flex-shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Sort By</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-50 border border-slate-200/80 dark:bg-slate-900/60 dark:border-slate-800 text-slate-700 dark:text-slate-200 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
          >
            <option value="due-asc">Next Due Date (Soonest)</option>
            <option value="price-desc">Price (Highest First)</option>
            <option value="price-asc">Price (Lowest First)</option>
            <option value="name-asc">Name (A - Z)</option>
            <option value="name-desc">Name (Z - A)</option>
          </select>

          <button
            onClick={onResetFilters}
            title="Reset Filters"
            className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg hover:scale-105 active:scale-95 transition-all duration-200 border border-slate-200/20 dark:border-slate-700/20"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pills Slider & Price Slider Row */}
      <div className="flex flex-col lg:flex-row gap-5 items-stretch lg:items-center justify-between border-t border-slate-200/30 dark:border-slate-700/30 pt-4">
        {/* Category Selector */}
        <div className="flex-1 flex flex-col gap-2 overflow-hidden">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Categories
          </span>
          <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Slider */}
        {highestPossiblePrice > 0 && (
          <div className="flex flex-col gap-2 min-w-[200px] lg:min-w-[240px]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              <span>Max Price Limit</span>
              <span className="text-indigo-600 dark:text-indigo-400">
                {currency}{new Intl.NumberFormat('en-IN').format(maxPrice)}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {currency}0
              </span>
              <input
                type="range"
                min="0"
                max={highestPossiblePrice}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-500"
              />
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {currency}{new Intl.NumberFormat('en-IN').format(highestPossiblePrice)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
