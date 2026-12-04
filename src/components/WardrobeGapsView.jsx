import React, { useState } from 'react';
import { Target, Plus, ShieldCheck } from 'lucide-react';
import { analyzeWardrobeGaps } from '../services/aiStylistService';
import { PillBadge } from './ui/StatusBadge';

export default function WardrobeGapsView({
  wardrobe = [],
  gapStatuses = {},
  onSetGapStatus,
  onOpenAddItemWithPrefill,
  onSelectItem,
  onOpenAddItem,
}) {
  const gaps = analyzeWardrobeGaps(wardrobe);
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatus = (id, def) => gapStatuses[id] || def;

  const handleStatusChange = (gap, newStatus) => {
    onSetGapStatus(gap.id, newStatus);
    if (newStatus === 'purchased' && onOpenAddItemWithPrefill) {
      onOpenAddItemWithPrefill({
        name: gap.name,
        category: gap.category,
        subCategory: gap.name.split(' ').pop(),
        material: gap.recommendedFabric,
      });
    }
  };

  const filteredGaps = gaps.filter((gap) => {
    if (filterStatus === 'all') return true;
    return getStatus(gap.id, gap.defaultStatus) === filterStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
          Wardrobe Gap Analysis
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
          Versatile anchor pieces that unlock the highest number of new combinations from existing garments.
        </p>
      </div>

      {/* Philosophy Banner */}
      <div className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#18181B] flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed">
          <span className="font-semibold text-gray-900 dark:text-zinc-100">Anti-overconsumption rule:</span>{' '}
          Avataar only recommends foundational gaps that pair with at least 4 items you already own and unlock 12+ new outfit combinations.
        </p>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { id: 'all', label: 'All Gaps' },
          { id: 'need_soon', label: 'Need Soon' },
          { id: 'maybe_later', label: 'Maybe Later' },
          { id: 'purchased', label: 'Already Purchased' },
          { id: 'not_interested', label: 'Dismissed' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterStatus(f.id)}
            className={`h-8 px-3 rounded-lg text-xs font-medium border transition ${
              filterStatus === f.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-[#18181B] text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {wardrobe.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-[#18181B]/60 space-y-3">
          <Target className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mx-auto" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            Add garments to run gap analysis
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-md mx-auto">
            Avataar calculates missing foundational anchors strictly relative to what is already inside your closet.
          </p>
          {onOpenAddItem && (
            <button
              onClick={onOpenAddItem}
              className="h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Garment</span>
            </button>
          )}
        </div>
      ) : filteredGaps.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] space-y-2">
          <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            No gaps under this filter
          </p>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Select &ldquo;All Gaps&rdquo; to view all strategic recommendations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredGaps.map((gap) => {
            const currentStatus = getStatus(gap.id, gap.defaultStatus);
            const matchedItems = wardrobe.filter((w) => gap.matchingExistingIds.includes(w.id));

            return (
              <div
                key={gap.id}
                className="p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <PillBadge variant="accent">{gap.tag}</PillBadge>
                    <PillBadge variant="success">+{gap.potentialOutfits} New Outfits</PillBadge>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-zinc-50">
                      {gap.name}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                      {gap.whyYouNeedIt}
                    </p>
                  </div>

                  <div className="px-3 py-2 rounded-lg bg-[#F9FAFB] dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-600 dark:text-zinc-300">
                    <span className="font-medium text-gray-900 dark:text-zinc-100">Suggested fabric: </span>
                    {gap.recommendedFabric}
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-medium text-gray-700 dark:text-zinc-300">
                        Matches existing items
                      </span>
                      <span className="text-gray-500 dark:text-zinc-400 tabular-nums">
                        {matchedItems.length} pieces
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {matchedItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => onSelectItem(item)}
                          className="group text-left p-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60 hover:border-gray-300 dark:hover:border-zinc-700 transition"
                          title={item.name}
                        >
                          <div className="aspect-[4/5] rounded overflow-hidden bg-white dark:bg-zinc-950 mb-1">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                            />
                          </div>
                          <p className="text-[10px] font-medium text-gray-800 dark:text-zinc-200 truncate">
                            {item.name}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
                  <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-2">
                    Decision status
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {[
                      { id: 'need_soon', label: 'Need Soon' },
                      { id: 'maybe_later', label: 'Maybe Later' },
                      { id: 'purchased', label: 'Purchased' },
                      { id: 'not_interested', label: 'Dismiss' },
                    ].map((btn) => {
                      const active = currentStatus === btn.id;
                      return (
                        <button
                          key={btn.id}
                          onClick={() => handleStatusChange(gap, btn.id)}
                          className={`h-8 px-2 rounded-lg text-[11px] font-medium border transition ${
                            active
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          {btn.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
