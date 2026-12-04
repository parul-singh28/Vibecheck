import React, { useState, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  Plus,
  LayoutGrid,
  List,
  X,
  Shirt,
  ArrowUpDown,
  Database,
} from 'lucide-react';
import {
  WARDROBE_CATEGORIES,
  SEASONS,
  OCCASIONS,
  STYLES,
  PALETTE_COLORS,
} from '../constants/wardrobeConstants';
import { StatusBadge } from './ui/StatusBadge';
import { WardrobeGridSkeleton } from './ui/Skeleton';

export default function WardrobeView({
  wardrobe = [],
  onSelectItem,
  onOpenAddItem,
  onToggleStatus,
  onLoadSample,
  isLoading = false,
  selectedCategory,
  setSelectedCategory,
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [selectedOccasion, setSelectedOccasion] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [selectedUsage, setSelectedUsage] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { all: wardrobe.length };
    WARDROBE_CATEGORIES.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = wardrobe.filter((i) => i.category === cat.id).length;
      }
    });
    return counts;
  }, [wardrobe]);

  const filteredItems = useMemo(() => {
    return wardrobe
      .filter((item) => {
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            item.name.toLowerCase().includes(q) ||
            (item.brand || '').toLowerCase().includes(q) ||
            (item.color || '').toLowerCase().includes(q) ||
            (item.material || '').toLowerCase().includes(q) ||
            (item.sku || '').toLowerCase().includes(q);
          if (!match) return false;
        }
        if (selectedColor) {
          const c = (item.color || '').toLowerCase();
          const target = selectedColor.name.toLowerCase().split('/')[0].trim();
          if (!c.includes(target)) return false;
        }
        if (selectedSeason !== 'all') {
          if (!item.season?.includes(selectedSeason) && !item.season?.includes('All-Season')) {
            return false;
          }
        }
        if (selectedOccasion !== 'all') {
          if (!item.occasion?.some((o) => o.toLowerCase().includes(selectedOccasion.toLowerCase()))) {
            return false;
          }
        }
        if (selectedStyle !== 'all') {
          if (!item.style?.toLowerCase().includes(selectedStyle.toLowerCase())) return false;
        }
        if (selectedUsage === 'available' && item.status !== 'available') return false;
        if (selectedUsage === 'in_laundry' && item.status !== 'in_laundry') return false;
        if (selectedUsage === 'frequently_used' && (item.wearCount || 0) < 15) return false;
        if (selectedUsage === 'never_used' && (item.wearCount || 0) > 0) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'recent') return new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0);
        if (sortBy === 'most_worn') return (b.wearCount || 0) - (a.wearCount || 0);
        if (sortBy === 'least_worn') return (a.wearCount || 0) - (b.wearCount || 0);
        if (sortBy === 'price_desc') return (b.price || 0) - (a.price || 0);
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        return 0;
      });
  }, [
    wardrobe,
    selectedCategory,
    searchQuery,
    selectedColor,
    selectedSeason,
    selectedOccasion,
    selectedStyle,
    selectedUsage,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedColor ||
    selectedSeason !== 'all' ||
    selectedOccasion !== 'all' ||
    selectedStyle !== 'all' ||
    selectedUsage !== 'all' ||
    searchQuery.trim() !== '';

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedColor(null);
    setSelectedSeason('all');
    setSelectedOccasion('all');
    setSelectedStyle('all');
    setSelectedUsage('all');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
            Wardrobe Directory
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5 tabular-nums">
            Showing {filteredItems.length} of {wardrobe.length} digitized pieces across 10 categories.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#18181B] p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md text-xs transition ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-50 border border-gray-200 dark:border-zinc-700'
                  : 'text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-200'
              }`}
              title="Visual grid view"
              aria-label="Grid view"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md text-xs transition ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-50 border border-gray-200 dark:border-zinc-700'
                  : 'text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-200'
              }`}
              title="Compact table view"
              aria-label="Table view"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onOpenAddItem}
            className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition active:scale-[0.99]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {WARDROBE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-[#18181B] text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800'
              }`}
            >
              <span>{cat.shortLabel}</span>
              <span
                className={`text-[11px] tabular-nums ${
                  isSelected ? 'text-indigo-100' : 'text-gray-400 dark:text-zinc-500'
                }`}
              >
                {categoryCounts[cat.id] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Filter Controls */}
      <div className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by garment, brand, material, SKU, or color..."
              className="w-full h-9 pl-9 pr-8 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`h-9 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition ${
                filtersOpen || hasActiveFilters
                  ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                  : 'border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-medium text-gray-700 dark:text-zinc-200 focus:outline-none cursor-pointer"
              >
                <option value="recent">Recently Added</option>
                <option value="most_worn">Most Worn</option>
                <option value="least_worn">Least Worn</option>
                <option value="rating">Highest Rated</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {filtersOpen && (
          <div className="pt-4 border-t border-gray-200 dark:border-zinc-800 space-y-4">
            {/* Color Swatches */}
            <div>
              <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-2">
                Color
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSelectedColor(null)}
                  className={`h-7 px-2.5 rounded-full text-[11px] font-medium border transition ${
                    selectedColor === null
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800'
                  }`}
                >
                  All
                </button>
                {PALETTE_COLORS.map((col) => {
                  const active = selectedColor?.name === col.name;
                  return (
                    <button
                      key={col.name}
                      onClick={() => setSelectedColor(active ? null : col)}
                      className={`h-7 px-2.5 rounded-full text-[11px] font-medium border inline-flex items-center gap-1.5 transition ${
                        active
                          ? 'border-indigo-600 ring-1 ring-indigo-500/40 bg-indigo-500/5 text-gray-900 dark:text-zinc-100'
                          : 'border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-300 hover:border-gray-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-gray-300 dark:border-zinc-600"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name.split('/')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-1">
                  Season
                </label>
                <select
                  value={selectedSeason}
                  onChange={(e) => setSelectedSeason(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none"
                >
                  <option value="all">All Seasons</option>
                  {SEASONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-1">
                  Occasion
                </label>
                <select
                  value={selectedOccasion}
                  onChange={(e) => setSelectedOccasion(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none"
                >
                  <option value="all">All Occasions</option>
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-1">
                  Style
                </label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none"
                >
                  <option value="all">All Styles</option>
                  {STYLES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-1">
                  Usage & Availability
                </label>
                <select
                  value={selectedUsage}
                  onChange={(e) => setSelectedUsage(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none"
                >
                  <option value="all">All Items</option>
                  <option value="available">Available Now</option>
                  <option value="in_laundry">In Laundry</option>
                  <option value="frequently_used">Frequently Used (15+)</option>
                  <option value="never_used">Never Used (0 wears)</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex justify-end">
                <button
                  onClick={clearFilters}
                  className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Content: Skeleton / Empty / Grid / Table */}
      {isLoading ? (
        <WardrobeGridSkeleton />
      ) : wardrobe.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-[#18181B]/60 space-y-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/20">
            <Shirt className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            No items in your wardrobe yet
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-sm mx-auto">
            Digitize your first garment or load the curated sample collection to explore compatibility and styling intelligence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button
              onClick={onOpenAddItem}
              className="h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Garment</span>
            </button>
            {onLoadSample && (
              <button
                onClick={onLoadSample}
                className="h-8 px-3.5 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-gray-700 dark:text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Database className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Load Sample Data</span>
              </button>
            )}
          </div>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] space-y-3">
          <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            No matching wardrobe pieces
          </p>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-sm mx-auto">
            Try clearing your active search query or filter selections.
          </p>
          <button
            onClick={clearFilters}
            className="h-8 px-3.5 rounded-lg border border-gray-200 dark:border-zinc-700 text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800 transition"
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredItems.map((item) => {
            const cpw = Math.round((item.price || 0) / Math.max(1, item.wearCount || 1));
            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="group p-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-gray-300 dark:hover:border-zinc-700 transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/5] rounded-lg overflow-hidden bg-[#F9FAFB] dark:bg-zinc-900 mb-3 relative border border-gray-100 dark:border-zinc-800">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80';
                      }}
                    />
                    <div className="absolute top-2 left-2">
                      <StatusBadge status={item.status} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-zinc-400">
                    <span className="truncate font-medium">{item.brand || 'Unbranded'}</span>
                    <span className="tabular-nums font-medium text-gray-700 dark:text-zinc-300">
                      ₹{item.price || 0}
                    </span>
                  </div>
                  <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100 truncate mt-0.5">
                    {item.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-gray-100 dark:border-zinc-800 text-[11px] text-gray-500 dark:text-zinc-400 tabular-nums">
                  <span>{item.wearCount || 0} wears · ₹{cpw}/w</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleStatus(item.id, item.status === 'available' ? 'in_laundry' : 'available');
                    }}
                    className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {item.status === 'available' ? 'To wash' : 'Ready'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60 text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                  <th className="py-2.5 px-4">Garment</th>
                  <th className="py-2.5 px-4">Category</th>
                  <th className="py-2.5 px-4">Color</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">Wears</th>
                  <th className="py-2.5 px-4 text-right">CPW</th>
                  <th className="py-2.5 px-4 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-xs">
                {filteredItems.map((item) => {
                  const cpw = Math.round((item.price || 0) / Math.max(1, item.wearCount || 1));
                  return (
                    <tr
                      key={item.id}
                      onClick={() => onSelectItem(item)}
                      className="hover:bg-[#F9FAFB] dark:hover:bg-zinc-900/60 cursor-pointer transition"
                    >
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-8 h-8 rounded object-cover border border-gray-200 dark:border-zinc-700 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-gray-900 dark:text-zinc-100 truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-gray-500 dark:text-zinc-400">
                              {item.brand} · {item.material}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 capitalize text-gray-600 dark:text-zinc-300">
                        {item.category.replace('_', ' ')}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="inline-flex items-center gap-1.5 text-gray-600 dark:text-zinc-300">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-gray-300 dark:border-zinc-600"
                            style={{ backgroundColor: item.colorHex || '#18181B' }}
                          />
                          <span>{item.color}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="py-2.5 px-4 text-right tabular-nums text-gray-700 dark:text-zinc-200 font-medium">
                        {item.wearCount || 0}
                      </td>
                      <td className="py-2.5 px-4 text-right tabular-nums text-gray-500 dark:text-zinc-400">
                        ₹{cpw}
                      </td>
                      <td className="py-2.5 px-4 text-right tabular-nums font-medium text-gray-900 dark:text-zinc-100">
                        ₹{item.price || 0}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
