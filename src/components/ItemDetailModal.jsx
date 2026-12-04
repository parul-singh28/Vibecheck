import React, { useState, useEffect } from 'react';
import { X, Trash2, Edit3, Check, Star, Sparkles } from 'lucide-react';
import { AVAILABILITY_STATUS, WARDROBE_CATEGORIES, STYLES } from '../constants/wardrobeConstants';
import { getCompatibleWardrobeItems } from '../services/compatibilityEngine';
import { StatusBadge, PillBadge } from './ui/StatusBadge';

export default function ItemDetailModal({
  item,
  allWardrobe = [],
  onClose,
  onUpdateItem,
  onDeleteItem,
  onSelectCompatibleItem,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(item || {});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setDraft(item || {});
    setIsEditing(false);
    setConfirmDelete(false);
  }, [item]);

  if (!item) return null;

  const compatiblePairs = getCompatibleWardrobeItems(item, allWardrobe).slice(0, 4);
  const cpw = Math.round((item.price || 0) / Math.max(1, item.wearCount || 1));

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateItem(draft);
    setIsEditing(false);
  };

  const handleLogWear = () => {
    onUpdateItem({
      ...item,
      wearCount: (item.wearCount || 0) + 1,
      lastWorn: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] shadow-2xl overflow-hidden animate-modal-in my-6">
        <div className="px-6 py-3.5 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between bg-[#F9FAFB] dark:bg-zinc-900/60">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-mono text-gray-500 dark:text-zinc-400">
              {item.sku || item.id}
            </span>
            <StatusBadge status={item.status} />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="h-7 px-2.5 rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1.5"
            >
              <Edit3 className="w-3 h-3" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[80vh] overflow-y-auto">
          {/* Left */}
          <div className="md:col-span-5 p-6 bg-[#F9FAFB] dark:bg-zinc-900/40 border-b md:border-b-0 md:border-r border-gray-200 dark:border-zinc-800 space-y-4">
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-2 text-xs">
              <label className="font-medium text-gray-700 dark:text-zinc-300 block">
                Availability Status
              </label>
              <select
                value={item.status}
                onChange={(e) => onUpdateItem({ ...item, status: e.target.value })}
                className="w-full h-8 px-2.5 rounded-md border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
              >
                {Object.values(AVAILABILITY_STATUS).map((st) => (
                  <option key={st.id} value={st.id}>{st.label}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="tabular-nums">
                <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Wear History</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
                  {item.wearCount || 0} wears
                </span>
              </div>
              <button
                onClick={handleLogWear}
                className="h-8 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Log Wear</span>
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="md:col-span-7 p-6 space-y-6">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4 text-xs">
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Name</label>
                  <input
                    type="text"
                    value={draft.name || ''}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Category</label>
                    <select
                      value={draft.category || 'tops'}
                      onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                    >
                      {WARDROBE_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Brand</label>
                    <input
                      type="text"
                      value={draft.brand || ''}
                      onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Color</label>
                    <input
                      type="text"
                      value={draft.color || ''}
                      onChange={(e) => setDraft({ ...draft, color: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Material</label>
                    <input
                      type="text"
                      value={draft.material || ''}
                      onChange={(e) => setDraft({ ...draft, material: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Style</label>
                    <select
                      value={draft.style || 'Minimalist Chic'}
                      onChange={(e) => setDraft({ ...draft, style: e.target.value })}
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                    >
                      {STYLES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Price (₹)</label>
                    <input
                      type="number"
                      value={draft.price || 0}
                      onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
                      className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">Notes</label>
                  <input
                    type="text"
                    value={draft.declutterNotes || ''}
                    onChange={(e) => setDraft({ ...draft, declutterNotes: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="h-8 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {item.brand || 'Personal Closet'}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= (item.rating || 5)
                              ? 'fill-indigo-600 text-indigo-600 dark:fill-indigo-400 dark:text-indigo-400'
                              : 'text-gray-300 dark:text-zinc-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-zinc-50 mt-1">
                    {item.name}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
                    {item.subCategory} · Size {item.size || 'M'} · Purchased {item.purchaseDate || 'N/A'}
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 p-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/50 tabular-nums">
                  <div>
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Price</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
                      ₹{item.price || 0}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Cost / Wear</span>
                    <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      ₹{cpw}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Last Worn</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
                      {item.lastWorn || 'Never'}
                    </span>
                  </div>
                </div>

                {/* Attributes */}
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-lg border border-gray-200 dark:border-zinc-800">
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Color</span>
                    <div className="flex items-center gap-1.5 mt-0.5 font-medium text-gray-900 dark:text-zinc-100">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-gray-300 dark:border-zinc-600"
                        style={{ backgroundColor: item.colorHex || '#18181B' }}
                      />
                      <span>{item.color}</span>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg border border-gray-200 dark:border-zinc-800">
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Material</span>
                    <span className="font-medium text-gray-900 dark:text-zinc-100 mt-0.5 block">
                      {item.material}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-gray-200 dark:border-zinc-800">
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Pattern</span>
                    <span className="font-medium text-gray-900 dark:text-zinc-100 mt-0.5 block">
                      {item.pattern}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-gray-200 dark:border-zinc-800">
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Style</span>
                    <span className="font-medium text-gray-900 dark:text-zinc-100 mt-0.5 block">
                      {item.style}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {(item.occasion || []).map((occ) => (
                    <PillBadge key={occ} variant="neutral">{occ}</PillBadge>
                  ))}
                  {(item.season || []).map((sea) => (
                    <PillBadge key={sea} variant="accent">{sea}</PillBadge>
                  ))}
                </div>

                {item.declutterNotes && (
                  <div className="p-3 rounded-lg bg-[#F9FAFB] dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs text-gray-600 dark:text-zinc-300">
                    {item.declutterNotes}
                  </div>
                )}

                {/* Compatible Pairs */}
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-900 dark:text-zinc-100 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Compatible Closet Pieces</span>
                  </div>
                  {compatiblePairs.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {compatiblePairs.map(({ item: pair, score }) => (
                        <button
                          key={pair.id}
                          onClick={() => onSelectCompatibleItem(pair)}
                          className="group text-left p-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60 hover:border-gray-300 dark:hover:border-zinc-700 transition"
                        >
                          <div className="aspect-square rounded overflow-hidden bg-white dark:bg-zinc-950 mb-1">
                            <img src={pair.imageUrl} alt={pair.name} className="w-full h-full object-cover" />
                          </div>
                          <p className="text-[11px] font-medium text-gray-900 dark:text-zinc-100 truncate">
                            {pair.name}
                          </p>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 tabular-nums font-medium">
                            {score}% match
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 dark:text-zinc-400">
                      Add more available items to view compatibility pairings.
                    </p>
                  )}
                </div>

                {/* Delete bar */}
                <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                  {confirmDelete ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-rose-600 dark:text-rose-400 font-medium">Delete permanently?</span>
                      <button
                        onClick={() => onDeleteItem(item.id)}
                        className="h-7 px-2.5 rounded-md bg-rose-600 text-white font-medium"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setConfirmDelete(false)}
                        className="h-7 px-2.5 rounded-md border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-zinc-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-rose-600 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove from wardrobe</span>
                    </button>
                  )}

                  <button
                    onClick={onClose}
                    className="h-8 px-4 rounded-lg border border-gray-200 dark:border-zinc-700 text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800"
                  >
                    Done
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
