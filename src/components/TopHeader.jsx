import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  Search,
  Plus,
  Sparkles,
  Sun,
  Moon,
  ChevronRight,
  Loader2,
  Trash2,
  Database,
} from 'lucide-react';
import { NAV_ITEMS } from './Sidebar';

export default function TopHeader({
  activeTab,
  subBreadcrumb,
  onOpenMobileMenu,
  onOpenCommandPalette,
  onOpenAddItem,
  onOpenExpressWear,
  theme,
  onToggleTheme,
  onSimulateLoading,
  onNavigateProfile,
  onLoadSample,
  onClearWardrobe,
  wardrobeCount = 0,
  onOpenShowcase,
}) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-14 bg-white/85 dark:bg-[#09090B]/85 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile drawer button + Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] min-w-0">
          <span className="font-medium text-gray-500 dark:text-zinc-400 hidden sm:inline">
            Avataar
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-zinc-600 hidden sm:inline shrink-0" />
          <span className="font-semibold text-gray-900 dark:text-zinc-50 truncate">
            {activeNav.label}
          </span>
          {subBreadcrumb && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-zinc-600 shrink-0" />
              <span className="font-medium text-gray-500 dark:text-zinc-400 truncate">
                {subBreadcrumb}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Center / Right: Cmd+K trigger + Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Cmd+K Search Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center justify-between gap-3 h-8 px-2.5 sm:px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#18181B] hover:border-gray-300 dark:hover:border-zinc-700 text-gray-500 dark:text-zinc-400 text-xs transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 sm:w-56"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline truncate">Search wardrobe, commands...</span>
          </span>
          <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-medium rounded bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-zinc-400">
            ⌘K
          </kbd>
        </button>

        {/* Express Quick Action */}
        <button
          onClick={onOpenShowcase}
          className="hidden xl:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-300 text-xs font-medium transition"
        >
          <span>Showcase</span>
        </button>

        <button
          onClick={onOpenExpressWear}
          className="hidden md:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 text-xs font-medium transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>What to Wear?</span>
        </button>

        {/* Primary CTA */}
        <button
          onClick={onOpenAddItem}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add Item</span>
        </button>

        {/* Light / Dark Mode Switcher */}
        <button
          onClick={onToggleTheme}
          className="h-8 w-8 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-zinc-300 flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        {/* User Profile Controls */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            className="flex items-center gap-2 h-8 pl-1 pr-2 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
          >
            <div className="w-6 h-6 rounded-md bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[11px] font-semibold flex items-center justify-center">
              P
            </div>
            <span className="hidden sm:inline text-xs font-medium text-gray-700 dark:text-zinc-200">
              Parul
            </span>
          </button>

          {profileMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] p-1.5 z-50 animate-modal-in shadow-lg">
              <div className="px-2.5 py-2 border-b border-gray-100 dark:border-zinc-800 mb-1">
                <p className="text-xs font-semibold text-gray-900 dark:text-zinc-50">Parul</p>
                <p className="text-[11px] text-gray-500 dark:text-zinc-400">
                  Avataar Personal · {wardrobeCount} items
                </p>
              </div>

              <button
                onClick={() => {
                  onNavigateProfile();
                  setProfileMenuOpen(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
              >
                Style Profile & Analytics
              </button>

              <button
                onClick={() => {
                  onSimulateLoading();
                  setProfileMenuOpen(false);
                }}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition flex items-center gap-2"
              >
                <Loader2 className="w-3.5 h-3.5 text-gray-400" />
                <span>Preview Loading Skeletons</span>
              </button>

              <div className="my-1 border-t border-gray-100 dark:border-zinc-800" />

              {wardrobeCount === 0 ? (
                <button
                  onClick={() => {
                    onLoadSample();
                    setProfileMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 transition flex items-center gap-2"
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>Load Sample Wardrobe</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    onClearWardrobe();
                    setProfileMenuOpen(false);
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Test Empty Wardrobe State</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
