import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import CommandPalette from './components/CommandPalette';
import ShowcaseLanding from './components/ShowcaseLanding';
import DashboardHome from './components/DashboardHome';
import WardrobeView from './components/WardrobeView';
import StyleMeView from './components/StyleMeView';
import CalendarPlannerView from './components/CalendarPlannerView';
import WardrobeGapsView from './components/WardrobeGapsView';
import DeclutterView from './components/DeclutterView';
import StyleProfileView from './components/StyleProfileView';
import AddItemModal from './components/AddItemModal';
import ItemDetailModal from './components/ItemDetailModal';
import ExpressWearModal from './components/ExpressWearModal';
import LaundryModal from './components/LaundryModal';
import { DashboardSkeleton, WardrobeGridSkeleton } from './components/ui/Skeleton';

import { StorageService } from './services/storageService';
import { generateOutfitOfTheDay, swapOutfitSlot } from './services/aiStylistService';
import { WARDROBE_CATEGORIES } from './constants/wardrobeConstants';

export default function App() {
  const [surface, setSurface] = useState('showcase'); // 'showcase' | 'workspace'
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => StorageService.getTheme());
  const [isLoading, setIsLoading] = useState(false);

  const [wardrobe, setWardrobe] = useState(() => StorageService.getWardrobe());
  const [savedOutfits, setSavedOutfits] = useState(() => StorageService.getSavedOutfits());
  const [calendarPlans, setCalendarPlans] = useState(() => StorageService.getCalendarPlans());
  const [styleProfile, setStyleProfile] = useState(() => StorageService.getStyleProfile());
  const [gapStatuses, setGapStatuses] = useState(() => StorageService.getGapStatuses());
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [ootd, setOotd] = useState(() => generateOutfitOfTheDay(StorageService.getWardrobe()));

  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [prefilledAddItem, setPrefilledAddItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isExpressOpen, setIsExpressOpen] = useState(false);
  const [isLaundryOpen, setIsLaundryOpen] = useState(false);

  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    StorageService.saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const enterWorkspaceTab = (tab = 'home') => {
    setSurface('workspace');
    setActiveTab(tab);
  };

  const handleSimulateLoading = () => {
    setSurface('workspace');
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 900);
  };

  const handleAddItem = (newItem) => {
    const updated = StorageService.addItem(newItem);
    setWardrobe(updated);
    if (!ootd) setOotd(generateOutfitOfTheDay(updated));
    showToast(`Added "${newItem.name}" to wardrobe`);
  };

  const handleUpdateItem = (updatedItem) => {
    const updated = StorageService.updateItem(updatedItem);
    setWardrobe(updated);
    if (selectedItem?.id === updatedItem.id) setSelectedItem(updatedItem);
    showToast(`Updated "${updatedItem.name}"`);
  };

  const handleDeleteItem = (itemId) => {
    const updated = StorageService.deleteItem(itemId);
    setWardrobe(updated);
    setSelectedItem(null);
    showToast('Removed garment from wardrobe');
  };

  const handleToggleStatus = (itemId, newStatus) => {
    const updated = StorageService.toggleLaundryStatus(itemId, newStatus);
    setWardrobe(updated);
    showToast(`Status updated to ${newStatus.replace('_', ' ')}`);
  };

  const handleLogWear = (itemIds) => {
    const updated = StorageService.logItemWorn(itemIds);
    setWardrobe(updated);
    showToast('Wear logged & cost-per-wear updated');
  };

  const handleRefreshOotd = (ctx = {}) => {
    setOotd(generateOutfitOfTheDay(wardrobe, ctx));
  };

  const handleSwapOotdSlot = (itemToSwap) => {
    if (!ootd?.items) return;
    const swapped = swapOutfitSlot(wardrobe, ootd.items, itemToSwap);
    setOotd({ ...ootd, items: swapped });
    showToast(`Swapped ${itemToSwap.category.replace('_', ' ')}`);
  };

  const handleSaveOutfit = (outfit) => {
    const formatted = {
      id: `saved-${Date.now()}`,
      name: outfit.title || outfit.name || 'Saved Look',
      dateSaved: new Date().toISOString().split('T')[0],
      rating: 5,
      itemIds: (outfit.items || []).map((i) => i.id),
      occasion: outfit.occasion || 'Versatile',
      notes: outfit.rationale || '',
    };
    setSavedOutfits(StorageService.saveOutfit(formatted));
    StorageService.recordOutfitFeedback(outfit, true, 'Saved');
    showToast('Outfit saved');
  };

  const handleRateOutfit = (outfit, stars) => {
    StorageService.recordOutfitFeedback(outfit, stars >= 4, `${stars} Stars`);
    showToast(`Rated ${stars}/5 stars`);
  };

  const handleScheduleOutfit = (outfit) => {
    const plan = {
      id: `plan-${Date.now()}`,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      occasion: 'Scheduled Outfit',
      itemIds: (outfit.items || []).map((i) => i.id),
      notes: outfit.rationale || '',
      isWorn: false,
    };
    setCalendarPlans(StorageService.saveCalendarPlan(plan));
    enterWorkspaceTab('planner');
    showToast('Scheduled for tomorrow');
  };

  const handleAddPlan = (plan) => {
    setCalendarPlans(StorageService.saveCalendarPlan(plan));
    showToast('Outfit scheduled');
  };

  const handleMarkPlanWorn = (planId) => {
    setCalendarPlans(StorageService.markPlanAsWorn(planId));
    setWardrobe(StorageService.getWardrobe());
    showToast('Marked as worn');
  };

  const handleDeletePlan = (planId) => {
    setCalendarPlans(StorageService.deleteCalendarPlan(planId));
    showToast('Schedule entry removed');
  };

  const handleSetGapStatus = (gapId, status) => {
    setGapStatuses(StorageService.setGapStatus(gapId, status));
    showToast('Gap status updated');
  };

  const handleLoadSample = () => {
    const sample = StorageService.loadSampleWardrobe();
    setWardrobe(sample);
    setSavedOutfits(StorageService.getSavedOutfits());
    setCalendarPlans(StorageService.getCalendarPlans());
    setOotd(generateOutfitOfTheDay(sample));
    showToast('Loaded sample wardrobe');
  };

  const handleClearWardrobe = () => {
    const empty = StorageService.clearWardrobe();
    setWardrobe(empty);
    setSavedOutfits([]);
    setCalendarPlans([]);
    setOotd(null);
    showToast('Wardrobe cleared');
  };

  const handleImportReload = () => {
    const loaded = StorageService.getWardrobe();
    setWardrobe(loaded);
    setSavedOutfits(StorageService.getSavedOutfits());
    setCalendarPlans(StorageService.getCalendarPlans());
    setStyleProfile(StorageService.getStyleProfile());
    setGapStatuses(StorageService.getGapStatuses());
    setOotd(generateOutfitOfTheDay(loaded));
    showToast('Backup restored');
  };

  const laundryCount = wardrobe.filter((i) => i.status !== 'available').length;
  const attentionCount = wardrobe.filter((i) => i.declutterStatus !== 'keep').length;

  const subBreadcrumb =
    activeTab === 'wardrobe' && selectedCategory !== 'all'
      ? WARDROBE_CATEGORIES.find((c) => c.id === selectedCategory)?.label
      : null;

  return (
    <>
      {surface === 'showcase' ? (
        <ShowcaseLanding
          wardrobe={wardrobe}
          onEnterStudio={() => enterWorkspaceTab('home')}
          onSelectTab={(tab) => enterWorkspaceTab(tab)}
          onSelectItem={setSelectedItem}
          onOpenAddItem={() => {
            setPrefilledAddItem(null);
            setIsAddItemOpen(true);
          }}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
      ) : (
        <div className="min-h-screen flex bg-white dark:bg-[#09090B] text-gray-900 dark:text-zinc-50">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            collapsed={sidebarCollapsed}
            setCollapsed={setSidebarCollapsed}
            mobileOpen={mobileMenuOpen}
            setMobileOpen={setMobileMenuOpen}
            wardrobeCount={wardrobe.length}
            laundryCount={laundryCount}
            attentionCount={attentionCount}
            onOpenLaundry={() => setIsLaundryOpen(true)}
            onOpenShowcase={() => setSurface('showcase')}
          />

          <div className="flex-1 min-w-0 flex flex-col">
            <TopHeader
              activeTab={activeTab}
              subBreadcrumb={subBreadcrumb}
              onOpenMobileMenu={() => setMobileMenuOpen(true)}
              onOpenCommandPalette={() => setIsCommandOpen(true)}
              onOpenAddItem={() => {
                setPrefilledAddItem(null);
                setIsAddItemOpen(true);
              }}
              onOpenExpressWear={() => setIsExpressOpen(true)}
              theme={theme}
              onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              onSimulateLoading={handleSimulateLoading}
              onNavigateProfile={() => setActiveTab('profile')}
              onLoadSample={handleLoadSample}
              onClearWardrobe={handleClearWardrobe}
              wardrobeCount={wardrobe.length}
              onOpenShowcase={() => setSurface('showcase')}
            />

            <main className="flex-1 w-full max-w-[1400px] mx-auto p-4 sm:p-6">
              {isLoading ? (
                activeTab === 'wardrobe' ? <WardrobeGridSkeleton /> : <DashboardSkeleton />
              ) : (
                <>
                  {activeTab === 'home' && (
                    <DashboardHome
                      wardrobe={wardrobe}
                      ootd={ootd}
                      onRefreshOotd={handleRefreshOotd}
                      onSwapOotdSlot={handleSwapOotdSlot}
                      onSaveOutfit={handleSaveOutfit}
                      onRateOutfit={handleRateOutfit}
                      onScheduleOutfit={handleScheduleOutfit}
                      onLogWear={handleLogWear}
                      setActiveTab={setActiveTab}
                      onOpenAddItem={() => {
                        setPrefilledAddItem(null);
                        setIsAddItemOpen(true);
                      }}
                      onOpenExpressWear={() => setIsExpressOpen(true)}
                      onSelectItem={setSelectedItem}
                      savedOutfits={savedOutfits}
                      onLoadSample={handleLoadSample}
                    />
                  )}

                  {activeTab === 'wardrobe' && (
                    <WardrobeView
                      wardrobe={wardrobe}
                      onSelectItem={setSelectedItem}
                      onOpenAddItem={() => {
                        setPrefilledAddItem(null);
                        setIsAddItemOpen(true);
                      }}
                      onToggleStatus={handleToggleStatus}
                      onLoadSample={handleLoadSample}
                      isLoading={isLoading}
                      selectedCategory={selectedCategory}
                      setSelectedCategory={setSelectedCategory}
                    />
                  )}

                  {activeTab === 'style_me' && (
                    <StyleMeView
                      wardrobe={wardrobe}
                      onSaveOutfit={handleSaveOutfit}
                      onScheduleOutfit={handleScheduleOutfit}
                      onLogWear={handleLogWear}
                      onSelectItem={setSelectedItem}
                      onOpenAddItem={() => {
                        setPrefilledAddItem(null);
                        setIsAddItemOpen(true);
                      }}
                    />
                  )}

                  {activeTab === 'planner' && (
                    <CalendarPlannerView
                      wardrobe={wardrobe}
                      calendarPlans={calendarPlans}
                      savedOutfits={savedOutfits}
                      onAddPlan={handleAddPlan}
                      onMarkWorn={handleMarkPlanWorn}
                      onDeletePlan={handleDeletePlan}
                      onSelectItem={setSelectedItem}
                    />
                  )}

                  {activeTab === 'gaps' && (
                    <WardrobeGapsView
                      wardrobe={wardrobe}
                      gapStatuses={gapStatuses}
                      onSetGapStatus={handleSetGapStatus}
                      onOpenAddItemWithPrefill={(data) => {
                        setPrefilledAddItem(data);
                        setIsAddItemOpen(true);
                      }}
                      onSelectItem={setSelectedItem}
                      onOpenAddItem={() => {
                        setPrefilledAddItem(null);
                        setIsAddItemOpen(true);
                      }}
                    />
                  )}

                  {activeTab === 'declutter' && (
                    <DeclutterView
                      wardrobe={wardrobe}
                      onUpdateItem={handleUpdateItem}
                      onDeleteItem={handleDeleteItem}
                      onSelectItem={setSelectedItem}
                      onOpenAddItem={() => {
                        setPrefilledAddItem(null);
                        setIsAddItemOpen(true);
                      }}
                    />
                  )}

                  {activeTab === 'profile' && (
                    <StyleProfileView
                      wardrobe={wardrobe}
                      styleProfile={styleProfile}
                      onUpdateProfile={(updated) => {
                        StorageService.saveStyleProfile(updated);
                        setStyleProfile(updated);
                        showToast('Style profile updated');
                      }}
                      onLoadSample={handleLoadSample}
                      onClearWardrobe={handleClearWardrobe}
                      onImportData={handleImportReload}
                    />
                  )}
                </>
              )}
            </main>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-3.5 py-2 rounded-lg border border-gray-200 dark:border-zinc-700 bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium shadow-lg animate-modal-in">
          {toast}
        </div>
      )}

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        wardrobe={wardrobe}
        onSelectTab={(tab) => enterWorkspaceTab(tab)}
        onSelectItem={setSelectedItem}
        onOpenAddItem={() => {
          setPrefilledAddItem(null);
          setIsAddItemOpen(true);
        }}
        onOpenExpressWear={() => setIsExpressOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onSimulateLoading={handleSimulateLoading}
        onOpenShowcase={() => setSurface('showcase')}
      />

      <AddItemModal
        isOpen={isAddItemOpen}
        onClose={() => setIsAddItemOpen(false)}
        onAddItem={handleAddItem}
        prefilledData={prefilledAddItem}
      />

      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          allWardrobe={wardrobe}
          onClose={() => setSelectedItem(null)}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onSelectCompatibleItem={setSelectedItem}
        />
      )}

      <ExpressWearModal
        isOpen={isExpressOpen}
        onClose={() => setIsExpressOpen(false)}
        wardrobe={wardrobe}
        onLogWear={handleLogWear}
        onSaveOutfit={handleSaveOutfit}
        onSelectItem={setSelectedItem}
        onOpenAddItem={() => {
          setPrefilledAddItem(null);
          setIsAddItemOpen(true);
        }}
      />

      <LaundryModal
        isOpen={isLaundryOpen}
        onClose={() => setIsLaundryOpen(false)}
        wardrobe={wardrobe}
        onUpdateItem={handleUpdateItem}
        onSelectItem={setSelectedItem}
      />
    </>
  );
}
