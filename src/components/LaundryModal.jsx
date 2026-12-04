import React from 'react';
import { X, Layers, Check } from 'lucide-react';
import { StatusBadge } from './ui/StatusBadge';

export default function LaundryModal({
  isOpen,
  onClose,
  wardrobe = [],
  onUpdateItem,
  onSelectItem,
}) {
  if (!isOpen) return null;

  const unavailableItems = wardrobe.filter((i) => i.status !== 'available');

  const handleMarkAvailable = (item) => {
    onUpdateItem({ ...item, status: 'available' });
  };

  const handleMarkAllAvailable = () => {
    unavailableItems.forEach((item) => onUpdateItem({ ...item, status: 'available' }));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] shadow-2xl p-6 space-y-5 animate-modal-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
                Laundry & Unavailable Queue
              </h2>
              <p className="text-xs text-gray-500 dark:text-zinc-400 tabular-nums">
                {unavailableItems.length} pieces excluded from outfit generation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {unavailableItems.length > 0 ? (
          <div className="space-y-4">
            <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 dark:divide-zinc-800 border border-gray-200 dark:border-zinc-800 rounded-lg">
              {unavailableItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3 flex items-center justify-between gap-3 hover:bg-[#F9FAFB] dark:hover:bg-zinc-900/60"
                >
                  <button
                    onClick={() => onSelectItem(item)}
                    className="flex items-center gap-3 min-w-0 text-left"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-10 h-12 rounded object-cover border border-gray-200 dark:border-zinc-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-900 dark:text-zinc-100 truncate">
                        {item.name}
                      </p>
                      <div className="mt-1">
                        <StatusBadge status={item.status} />
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleMarkAvailable(item)}
                    className="h-7 px-2.5 rounded-md border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-[11px] font-medium text-gray-700 dark:text-zinc-200 shrink-0"
                  >
                    Mark Ready
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleMarkAllAvailable}
                className="h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium"
              >
                Mark All Available
              </button>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center rounded-lg border border-dashed border-gray-200 dark:border-zinc-800 space-y-2">
            <Check className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto" />
            <p className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
              All items are clean and available
            </p>
            <p className="text-[11px] text-gray-500 dark:text-zinc-400">
              Your entire wardrobe is eligible for daily styling.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
