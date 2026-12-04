import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Plus,
  Sparkles,
  Sun,
  Moon,
  Loader2,
  Shirt,
} from 'lucide-react';
import { NAV_ITEMS } from './Sidebar';

export default function CommandPalette({
  isOpen,
  onClose,
  wardrobe = [],
  onSelectTab,
  onSelectItem,
  onOpenAddItem,
  onOpenExpressWear,
  theme,
  onToggleTheme,
  onSimulateLoading,
  onOpenShowcase,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();

  const matchingNav = useMemo(() => {
    return NAV_ITEMS.filter((item) => item.label.toLowerCase().includes(q));
  }, [q]);

  const matchingItems = useMemo(() => {
    if (!q) return wardrobe.slice(0, 5);
    return wardrobe
      .filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.brand || '').toLowerCase().includes(q) ||
          (item.color || '').toLowerCase().includes(q) ||
          (item.category || '').toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [wardrobe, q]);

  const quickActions = [
    {
      id: 'add',
      label: 'Add Garment to Wardrobe',
      shortcut: 'N',
      icon: Plus,
      action: () => {
        onOpenAddItem();
        onClose();
      },
    },
    {
      id: 'wear',
      label: 'What Should I Wear? (Quick Stylist)',
      shortcut: 'W',
      icon: Sparkles,
      action: () => {
        onOpenExpressWear();
        onClose();
      },
    },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      shortcut: 'T',
      icon: theme === 'dark' ? Sun : Moon,
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'skeleton',
      label: 'Preview Loading Skeleton State',
      shortcut: 'L',
      icon: Loader2,
      action: () => {
        onSimulateLoading();
        onClose();
      },
    },
    {
      id: 'showcase',
      label: 'Open Product Showcase Landing',
      shortcut: 'H',
      icon: Sparkles,
      action: () => {
        onOpenShowcase?.();
        onClose();
      },
    },
  ].filter((a) => a.label.toLowerCase().includes(q));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/50 backdrop-blur-[2px]">
      <div
        className="fixed inset-0"
        onClick={onClose}
      />

      <div className="relative w-full max-w-xl rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] shadow-2xl overflow-hidden animate-modal-in">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 h-12 border-b border-gray-200 dark:border-zinc-800">
          <Search className="w-4 h-4 text-gray-400 dark:text-zinc-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search wardrobe items..."
            className="flex-1 bg-transparent text-sm text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {/* Quick Actions */}
          {quickActions.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-medium text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
                Actions
              </div>
              <div className="space-y-0.5">
                {quickActions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={act.id}
                      onClick={act.action}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>{act.label}</span>
                      </span>
                      <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-zinc-400">
                        {act.shortcut}
                      </kbd>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation */}
          {matchingNav.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-medium text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
                Navigation
              </div>
              <div className="space-y-0.5">
                {matchingNav.map((nav) => {
                  const Icon = nav.icon;
                  return (
                    <button
                      key={nav.id}
                      onClick={() => {
                        onSelectTab(nav.id);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-3.5 h-3.5 text-gray-400 dark:text-zinc-500" />
                        <span>Go to {nav.label}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Wardrobe Items */}
          {matchingItems.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[11px] font-medium text-gray-400 dark:text-zinc-500 uppercase tracking-wider">
                Wardrobe Pieces
              </div>
              <div className="space-y-0.5">
                {matchingItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectItem(item);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-zinc-800 transition text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-7 h-7 rounded object-cover border border-gray-200 dark:border-zinc-700 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 dark:text-zinc-100 truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-zinc-400 truncate">
                          {item.brand} · {item.color}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-gray-400 dark:text-zinc-500 shrink-0 ml-2">
                      {item.sku || item.category}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingNav.length === 0 && matchingItems.length === 0 && quickActions.length === 0 && (
            <div className="py-10 text-center space-y-2">
              <Shirt className="w-6 h-6 text-gray-300 dark:text-zinc-600 mx-auto" />
              <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                No matching commands or garments for "{query}".
              </p>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 border-t border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60 flex items-center justify-between text-[11px] text-gray-400 dark:text-zinc-500">
          <span>Avataar Command Palette</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
