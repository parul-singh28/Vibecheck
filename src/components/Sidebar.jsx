import React from 'react';
import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  CalendarDays,
  Target,
  Scissors,
  UserCheck,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Layers,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home', label: 'Overview', icon: LayoutDashboard, group: 'Workspace' },
  { id: 'wardrobe', label: 'Wardrobe', icon: Shirt, group: 'Workspace' },
  { id: 'style_me', label: 'Style Me', icon: Sparkles, group: 'Intelligence' },
  { id: 'planner', label: 'Planner', icon: CalendarDays, group: 'Intelligence' },
  { id: 'gaps', label: 'Wardrobe Gaps', icon: Target, group: 'Optimization' },
  { id: 'declutter', label: 'Declutter', icon: Scissors, group: 'Optimization' },
  { id: 'profile', label: 'Style Profile', icon: UserCheck, group: 'Settings' },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  wardrobeCount = 0,
  laundryCount = 0,
  attentionCount = 0,
  onOpenLaundry,
  onOpenShowcase,
}) {
  const handleSelect = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  const getBadgeCount = (id) => {
    if (id === 'wardrobe') return wardrobeCount;
    if (id === 'declutter' && attentionCount > 0) return attentionCount;
    return null;
  };

  const renderSidebarContent = (isMobile = false) => {
    const isCompact = !isMobile && collapsed;

    return (
      <div className="flex flex-col h-full bg-[#F9FAFB] dark:bg-[#111114] border-r border-gray-200 dark:border-zinc-800 select-none">
        {/* Brand Header */}
        <div className={`h-14 flex items-center ${isCompact ? 'justify-center px-2' : 'justify-between px-4'} border-b border-gray-200 dark:border-zinc-800 shrink-0`}>
          <button
            onClick={() => (onOpenShowcase ? onOpenShowcase() : handleSelect('home'))}
            className="flex items-center gap-2.5 text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-semibold text-xs tracking-tight shrink-0">
              A
            </div>
            {!isCompact && (
              <div className="leading-tight">
                <span className="text-sm font-semibold tracking-tight text-gray-900 dark:text-zinc-50 block">
                  Avataar
                </span>
                <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block">
                  Wardrobe OS
                </span>
              </div>
            )}
          </button>

          {isMobile ? (
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-200/60 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition"
              aria-label="Close navigation"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            !isCompact && (
              <button
                onClick={() => setCollapsed(true)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/60 dark:text-zinc-500 dark:hover:text-zinc-200 dark:hover:bg-zinc-800 transition"
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {!isCompact && (
            <div className="px-2.5 pt-1 pb-2 text-[11px] font-medium uppercase tracking-wider text-gray-400 dark:text-zinc-500">
              Navigation
            </div>
          )}

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const badge = getBadgeCount(item.id);

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                title={isCompact ? item.label : undefined}
                className={`w-full flex items-center ${
                  isCompact ? 'justify-center px-2' : 'justify-between px-2.5'
                } py-2 rounded-lg text-[13px] font-medium transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
                  isActive
                    ? 'bg-white dark:bg-[#18181B] text-gray-900 dark:text-zinc-50 border border-gray-200 dark:border-zinc-800'
                    : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 hover:bg-gray-200/50 dark:hover:bg-zinc-800/60 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-zinc-500'
                    }`}
                  />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                </div>

                {!isCompact && badge !== null && (
                  <span
                    className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-md font-medium ${
                      isActive
                        ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                        : 'bg-gray-200/70 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-zinc-800 space-y-2">
          <button
            onClick={() => {
              onOpenLaundry();
              setMobileOpen(false);
            }}
            title={isCompact ? `Laundry (${laundryCount})` : undefined}
            className={`w-full flex items-center ${
              isCompact ? 'justify-center px-2' : 'justify-between px-2.5'
            } py-2 rounded-lg text-[13px] font-medium text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 hover:bg-gray-200/50 dark:hover:bg-zinc-800/60 transition`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Layers className="w-4 h-4 shrink-0 text-gray-400 dark:text-zinc-500" />
              {!isCompact && <span className="truncate">Laundry & Care</span>}
            </div>
            {!isCompact && (
              <span
                className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-full font-medium ${
                  laundryCount > 0
                    ? 'bg-sky-500/10 text-sky-700 dark:text-sky-400'
                    : 'bg-gray-200/70 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400'
                }`}
              >
                {laundryCount}
              </span>
            )}
          </button>

          {!isMobile && isCompact && (
            <button
              onClick={() => setCollapsed(false)}
              className="w-full flex items-center justify-center py-2 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200/50 dark:text-zinc-500 dark:hover:text-zinc-200 dark:hover:bg-zinc-800/60 transition"
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}

          {!isCompact && (
            <div className="px-2.5 py-2 rounded-lg bg-white dark:bg-[#18181B] border border-gray-200 dark:border-zinc-800">
              <div className="flex items-center justify-between text-[11px] font-medium text-gray-500 dark:text-zinc-400">
                <span>Digitized Closet</span>
                <span className="tabular-nums text-gray-900 dark:text-zinc-200">{wardrobeCount} items</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(4, Math.round((wardrobeCount / 50) * 100)))}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        <div className="sticky top-0 h-screen">
          {renderSidebarContent(false)}
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-64 max-w-[80vw] h-full z-10 animate-modal-in">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
