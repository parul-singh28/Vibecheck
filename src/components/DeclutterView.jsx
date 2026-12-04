import React, { useState } from 'react';
import { Scissors, ShieldCheck, Plus } from 'lucide-react';
import { analyzeDeclutterItems } from '../services/aiStylistService';
import { DECLUTTER_BUCKETS } from '../constants/wardrobeConstants';
import { PillBadge } from './ui/StatusBadge';

export default function DeclutterView({
  wardrobe = [],
  onUpdateItem,
  onDeleteItem,
  onSelectItem,
  onOpenAddItem,
}) {
  const [activeBucket, setActiveBucket] = useState('remove');
  const [feedbackId, setFeedbackId] = useState(null);

  const buckets = analyzeDeclutterItems(wardrobe);
  const currentItems = buckets[activeBucket] || [];

  const handleMoveBucket = (item, newStatus) => {
    onUpdateItem({
      ...item,
      declutterStatus: newStatus,
      condition: newStatus === 'keep' ? 'Excellent' : item.condition,
    });
    setFeedbackId(item.id);
    setTimeout(() => setFeedbackId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
          Smart Declutter & Care Audit
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
          Objective wear-frequency and garment-condition insights—you always make the final decision.
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(DECLUTTER_BUCKETS).map((bucket) => {
          const count = (buckets[bucket.id] || []).length;
          const active = activeBucket === bucket.id;
          return (
            <button
              key={bucket.id}
              onClick={() => setActiveBucket(bucket.id)}
              className={`p-4 rounded-xl border text-left transition ${
                active
                  ? 'border-indigo-600 bg-indigo-500/5 dark:bg-indigo-500/10'
                  : 'border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-gray-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-gray-600 dark:text-zinc-300">
                  {bucket.label}
                </span>
                <span className="text-xs font-semibold tabular-nums text-gray-900 dark:text-zinc-100">
                  {count}
                </span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-1.5 line-clamp-2">
                {bucket.description}
              </p>
            </button>
          );
        })}
      </div>

      {wardrobe.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-[#18181B]/60 space-y-3">
          <Scissors className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mx-auto" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            No garments to audit
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-sm mx-auto">
            Add garments to start tracking wear counts, repair flags, and tailoring candidates.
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
      ) : currentItems.length === 0 ? (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-white dark:bg-[#18181B] space-y-2">
          <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <p className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            Nothing flagged in {DECLUTTER_BUCKETS[activeBucket].label}
          </p>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            All items in this audit category are currently clear.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentItems.map((item) => {
            const cpw = Math.round((item.price || 0) / Math.max(1, item.wearCount || 1));

            return (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <button
                      onClick={() => onSelectItem(item)}
                      className="w-16 h-20 rounded-lg overflow-hidden bg-[#F9FAFB] dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 shrink-0"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-gray-500 dark:text-zinc-400">
                        {item.brand} · {item.category.replace('_', ' ')}
                      </p>
                      <button
                        onClick={() => onSelectItem(item)}
                        className="text-xs font-semibold text-gray-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 truncate block text-left w-full mt-0.5"
                      >
                        {item.name}
                      </button>
                      <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-1 tabular-nums">
                        {item.wearCount || 0} wears · ₹{cpw}/wear
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {(item.evidence || []).map((ev, i) => (
                          <PillBadge key={i} variant="neutral">
                            {ev}
                          </PillBadge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#F9FAFB] dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-600 dark:text-zinc-300 leading-relaxed">
                    {item.declutterReason}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center gap-2">
                  {feedbackId === item.id ? (
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      Updated
                    </span>
                  ) : activeBucket === 'remove' ? (
                    <>
                      <button
                        onClick={() => handleMoveBucket(item, 'keep')}
                        className="flex-1 h-8 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800 transition"
                      >
                        Keep Piece
                      </button>
                      <button
                        onClick={() => onDeleteItem(item.id)}
                        className="flex-1 h-8 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition"
                      >
                        Remove Item
                      </button>
                    </>
                  ) : activeBucket === 'mend' || activeBucket === 'alter' ? (
                    <>
                      <button
                        onClick={() => handleMoveBucket(item, 'keep')}
                        className="flex-1 h-8 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition"
                      >
                        Mark Complete
                      </button>
                      <button
                        onClick={() => handleMoveBucket(item, 'remove')}
                        className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 text-xs font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 transition"
                      >
                        Flag Remove
                      </button>
                    </>
                  ) : (
                    <div className="flex items-center justify-between w-full text-xs">
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        Active Keeper
                      </span>
                      <button
                        onClick={() => handleMoveBucket(item, 'remove')}
                        className="text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200"
                      >
                        Re-audit
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
