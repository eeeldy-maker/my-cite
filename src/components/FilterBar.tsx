import React from 'react';
import { Search, Grid, LayoutList, ArrowUpDown, TableProperties, X } from 'lucide-react';
import { CATEGORIES } from '../data/posters';
import { FilterState, ViewLayout } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (newFilters: FilterState) => void;
  layout: ViewLayout;
  onLayoutChange: (newLayout: ViewLayout) => void;
  totalFilteredCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFiltersChange,
  layout,
  onLayoutChange,
  totalFilteredCount,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, search: e.target.value });
  };

  const handleCategoryClick = (category: string) => {
    onFiltersChange({ ...filters, category });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, sortBy: e.target.value as FilterState['sortBy'] });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      category: 'All',
      sortBy: 'year-desc'
    });
  };

  const isFiltered = filters.search !== '' || filters.category !== 'All' || filters.sortBy !== 'year-desc';

  return (
    <div 
      id="poster-filter-deck"
      className="w-full flex flex-col gap-6 p-6 md:p-8 border-b border-black/5 dark:border-white/5 bg-white/70 dark:bg-black/40 backdrop-blur-md sticky top-0 z-20 transition-all duration-500"
    >
      {/* Search Input and Sort/Layout Switches */}
      <div className="w-full flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input Box */}
        <div className="relative flex-1 max-w-lg">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-black/40 dark:text-white/40">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={filters.search}
            onChange={handleSearchChange}
            id="gallery-search-input"
            placeholder="Search title, artist, country, or keyword..."
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] text-sm text-[#1C1C1E] dark:text-[#ECECED] placeholder:text-black/40 dark:placeholder:text-white/40 outline-none focus:border-[#FF2A00] dark:focus:border-[#FF2A00] focus:ring-1 focus:ring-[#FF2A00] transition-all duration-300"
          />
          {filters.search && (
            <button
              onClick={() => onFiltersChange({ ...filters, search: '' })}
              className="absolute inset-y-0 right-3 flex items-center text-black/40 dark:text-white/40 hover:text-[#FF2A00]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Curation, Sort, and Layout Action Toggles */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.01] dark:bg-white/[0.01]">
            <ArrowUpDown className="w-3.5 h-3.5 text-black/50 dark:text-white/50" />
            <select
              value={filters.sortBy}
              onChange={handleSortChange}
              id="gallery-sort-select"
              className="bg-transparent text-xs font-mono tracking-wide text-black/70 dark:text-white/70 outline-none pr-2 cursor-pointer"
            >
              <option value="year-desc">Chronology (Newest First)</option>
              <option value="year-asc">Chronology (Oldest First)</option>
              <option value="title-asc">Alphabetical (A - Z)</option>
              <option value="title-desc">Alphabetical (Z - A)</option>
            </select>
          </div>

          {/* Active Layout Switch Controls */}
          <div className="flex items-center gap-1 p-1 bg-black/[0.03] dark:bg-white/[0.03] rounded-xl border border-black/5 dark:border-white/5">
            <button
              onClick={() => onLayoutChange('grid')}
              id="layout-btn-grid"
              title="Modernist Fine Grid"
              className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${
                layout === 'grid'
                  ? 'bg-white dark:bg-[#1E1E20] text-black dark:text-white shadow-xs'
                  : 'text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onLayoutChange('cards')}
              id="layout-btn-cards"
              title="Bento Cards View"
              className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${
                layout === 'cards'
                  ? 'bg-white dark:bg-[#1E1E20] text-black dark:text-white shadow-xs'
                  : 'text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white'
              }`}
            >
              <TableProperties className="w-4 h-4" />
            </button>
            <button
              onClick={() => onLayoutChange('list')}
              id="layout-btn-list"
              title="Editorial Index List"
              className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${
                layout === 'list'
                  ? 'bg-white dark:bg-[#1E1E20] text-black dark:text-white shadow-xs'
                  : 'text-black/40 dark:text-white/40 hover:text-black dark:hover:text-white'
              }`}
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Badges Filters Row */}
      <div className="w-full flex flex-wrap items-center justify-between gap-4 border-t border-black/5 dark:border-white/5 pt-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full">
          {CATEGORIES.map((category) => {
            const isSelected = filters.category === category;
            return (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                id={`filter-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FF2A00] text-white shadow-xs scale-102 font-bold'
                    : 'bg-black/[0.02] dark:bg-white/[0.04] text-black/60 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Clear and Status readout indicator */}
        <div className="flex items-center gap-4 text-xs font-mono text-black/50 dark:text-white/50 whitespace-nowrap">
          <span>
            Displaying <strong className="text-black dark:text-white">{totalFilteredCount}</strong> works
          </span>
          {isFiltered && (
            <button
              onClick={clearFilters}
              id="clear-filters-btn"
              className="text-[#FF2A00] font-bold uppercase tracking-wider hover:underline flex items-center gap-1 transition-all"
            >
              [ Reset ]
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
