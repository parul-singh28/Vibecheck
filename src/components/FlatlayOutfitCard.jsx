import React from 'react';
import { RefreshCw } from 'lucide-react';

const CATEGORY_LABELS = {
  tops: 'Top',
  bottoms: 'Bottom',
  dresses: 'Dress',
  outerwear: 'Outerwear',
  shoes: 'Shoes',
  bags: 'Bag',
  jewellery: 'Jewellery',
  scarves_dupattas: 'Scarf',
  accessories: 'Accessory',
  other: 'Other',
};

export default function FlatlayOutfitCard({
  items = [],
  onSwapSlot,
  onSelectItem,
  title = "Today's edit",
  canSwapCheck,
  compact = false,
}) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between bg-[#F9FAFB] dark:bg-zinc-900/60">
        <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
          {title}
        </span>
        <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 tabular-nums">
          {items.length} pieces · Click Swap to refine
        </span>
      </div>

      <div className={`p-4 grid ${compact ? 'grid-cols-2 gap-3' : 'grid-cols-2 sm:grid-cols-4 gap-4'}`}>
        {items.map((item, idx) => {
          const slotLabel = CATEGORY_LABELS[item.category] || item.category;
          const swappable = canSwapCheck ? canSwapCheck(item) : true;

          return (
            <div
              key={`${item.id}-${idx}`}
              className="group relative flex flex-col justify-between p-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/50 hover:border-gray-300 dark:hover:border-zinc-700 transition"
            >
              {/* Top Slot Pill */}
              <div className="flex items-center justify-center mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-gray-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] text-gray-600 dark:text-zinc-300">
                  {slotLabel}
                </span>
              </div>

              {/* Garment Cutout / Studio Frame */}
              <button
                type="button"
                onClick={() => onSelectItem?.(item)}
                className="aspect-[4/5] w-full rounded-md overflow-hidden bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-800 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80';
                  }}
                />
              </button>

              {/* Item Name + Per-Slot Swap Button */}
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-gray-900 dark:text-zinc-100 truncate">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-gray-500 dark:text-zinc-400 truncate">
                    {item.brand}
                  </p>
                </div>

                {onSwapSlot && swappable && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSwapSlot(item);
                    }}
                    className="shrink-0 h-7 px-2 rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] hover:bg-gray-100 dark:hover:bg-zinc-800 text-[11px] font-medium text-gray-700 dark:text-zinc-200 inline-flex items-center gap-1 transition active:scale-[0.97]"
                    title={`Swap ${slotLabel}`}
                  >
                    <RefreshCw className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                    <span>Swap</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
