import React, { useState } from 'react';
import {
  Sparkles,
  RefreshCw,
  Heart,
  CalendarDays,
  Star,
  Check,
  ArrowUpRight,
  Shirt,
  TrendingUp,
  AlertCircle,
  Target,
  Scissors,
  Plus,
  Database,
  CloudSun,
  Send,
} from 'lucide-react';
import { PillBadge, StatusBadge } from './ui/StatusBadge';
import FlatlayOutfitCard from './FlatlayOutfitCard';
import { getWeatherContext, answerWardrobePrompt } from '../services/aiStylistService';

export default function DashboardHome({
  wardrobe = [],
  ootd,
  onRefreshOotd,
  onSwapOotdSlot,
  onSaveOutfit,
  onRateOutfit,
  onScheduleOutfit,
  onLogWear,
  setActiveTab,
  onOpenAddItem,
  onOpenExpressWear,
  onSelectItem,
  savedOutfits = [],
  onLoadSample,
}) {
  const [ratedStar, setRatedStar] = useState(0);
  const [wornToday, setWornToday] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [selectedWeather, setSelectedWeather] = useState('mild');
  const [promptInput, setPromptInput] = useState('');
  const [aiResponse, setAiResponse] = useState(null);

  const weatherMeta = getWeatherContext(selectedWeather);

  const totalItems = wardrobe.length;
  const wornItems = wardrobe.filter((i) => (i.wearCount || 0) > 0);
  const utilizationRate = totalItems > 0 ? Math.round((wornItems.length / totalItems) * 100) : 0;
  const inLaundryCount = wardrobe.filter((i) => i.status === 'in_laundry' || i.status === 'being_repaired').length;
  const attentionCount = wardrobe.filter((i) => i.declutterStatus !== 'keep').length;

  const mostWorn = [...wardrobe]
    .sort((a, b) => (b.wearCount || 0) - (a.wearCount || 0))
    .slice(0, 4);

  const recentItems = [...wardrobe]
    .sort((a, b) => new Date(b.purchaseDate || 0) - new Date(a.purchaseDate || 0))
    .slice(0, 4);

  const handleWearToday = () => {
    if (ootd?.items?.length) {
      onLogWear(ootd.items.map((i) => i.id));
      setWornToday(true);
      setTimeout(() => setWornToday(false), 3000);
    }
  };

  const handleSave = () => {
    if (ootd) {
      onSaveOutfit(ootd);
      setSavedFeedback(true);
      setTimeout(() => setSavedFeedback(false), 2500);
    }
  };

  const handleAsk = (text) => {
    const query = text ?? promptInput;
    if (!query.trim()) return;
    setPromptInput(query);
    setAiResponse(answerWardrobePrompt(query, wardrobe));
  };

  const kpis = [
    {
      label: 'Total Digitized Items',
      value: totalItems,
      meta: `${wardrobe.filter((i) => i.status === 'available').length} available right now`,
      icon: Shirt,
    },
    {
      label: 'Wardrobe Utilization',
      value: `${utilizationRate}%`,
      meta: `${wornItems.length} of ${totalItems} pieces worn`,
      icon: TrendingUp,
    },
    {
      label: 'Saved Outfits',
      value: savedOutfits.length,
      meta: 'Reusable look formulas',
      icon: Heart,
    },
    {
      label: 'Needs Attention',
      value: inLaundryCount + attentionCount,
      meta: `${inLaundryCount} laundry/repair · ${attentionCount} declutter`,
      icon: AlertCircle,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Title & Quick Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
            Good morning, Parul
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
            {totalItems > 0
              ? 'Daily wardrobe intelligence and interactive flatlay curations from your closet.'
              : 'Your wardrobe workspace is empty. Add your first garment or load sample data to begin.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenExpressWear}
            className="h-9 px-3.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 text-xs font-medium inline-flex items-center gap-2 transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>What Should I Wear?</span>
          </button>
          <button
            onClick={onOpenAddItem}
            className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Garment</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                  {kpi.label}
                </span>
                <Icon className="w-4 h-4 text-gray-400 dark:text-zinc-500" />
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50 tabular-nums">
                  {kpi.value}
                </div>
                <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 tabular-nums">
                  {kpi.meta}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Outfit of the Day (Flatlay Studio + Weather Card) OR Empty Onboarding */}
      {totalItems === 0 ? (
        <div className="p-8 sm:p-10 rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-[#18181B]/60 text-center">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-3 border border-indigo-500/20">
            <Shirt className="w-5 h-5" />
          </div>
          <h2 className="text-base font-semibold text-gray-900 dark:text-zinc-50">
            Start building your Avataar wardrobe
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-md mx-auto mt-1.5 leading-relaxed">
            Upload photos of your tops, trousers, dresses, footwear, and bags. Avataar extracts dominant colors, removes backgrounds, and curates daily looks from what you own.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              onClick={onOpenAddItem}
              className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add First Garment</span>
            </button>
            <button
              onClick={onLoadSample}
              className="h-9 px-4 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 transition"
            >
              <Database className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Populate Realistic Sample Wardrobe</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Flatlay Canvas with Per-Slot Swap */}
          <div className="lg:col-span-8">
            <FlatlayOutfitCard
              title="Today's edit — Outfit of the Day"
              items={ootd?.items || []}
              onSwapSlot={onSwapOotdSlot}
              onSelectItem={onSelectItem}
              canSwapCheck={(item) =>
                wardrobe.some((w) => w.category === item.category && w.id !== item.id && w.status === 'available')
              }
            />
          </div>

          {/* Right Column: Weather + Rationale + Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
            <div className="space-y-4">
              {/* Weather Widget */}
              <div className="p-3.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-gray-900 dark:text-zinc-50 tabular-nums">
                        {weatherMeta.temp}
                      </span>
                      <span className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                        {weatherMeta.condition}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-zinc-400 tabular-nums">
                      Humidity {weatherMeta.humidity} · Wind {weatherMeta.wind}
                    </p>
                  </div>
                  <CloudSun className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {[
                    { id: 'hot', label: 'Hot' },
                    { id: 'mild', label: 'Mild' },
                    { id: 'chilly', label: 'Chilly' },
                    { id: 'rainy', label: 'Rain' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      onClick={() => {
                        setSelectedWeather(w.id);
                        onRefreshOotd({ weather: w.id });
                      }}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-medium border transition ${
                        selectedWeather === w.id
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-700'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400 dark:text-zinc-500">
                    Stylist Rationale
                  </span>
                  <PillBadge variant="accent">96% Harmony</PillBadge>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
                  {ootd?.title || "Today's Curated Look"}
                </h3>
                <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed">
                  {ootd?.rationale || weatherMeta.tip}
                </p>
              </div>

              {/* Rating */}
              <div>
                <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 block mb-1">
                  Rate recommendation
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => {
                        setRatedStar(star);
                        onRateOutfit(ootd, star);
                      }}
                      className="p-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          star <= ratedStar
                            ? 'fill-indigo-600 text-indigo-600 dark:fill-indigo-400 dark:text-indigo-400'
                            : 'text-gray-300 dark:text-zinc-600'
                        }`}
                      />
                    </button>
                  ))}
                  {ratedStar > 0 && (
                    <span className="text-[11px] text-gray-500 dark:text-zinc-400 ml-1.5">
                      Saved
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-gray-200 dark:border-zinc-800">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleWearToday}
                  disabled={wornToday}
                  className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition active:scale-[0.99] ${
                    wornToday
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{wornToday ? 'Logged' : 'Wear This'}</span>
                </button>

                <button
                  onClick={() => onRefreshOotd({ weather: selectedWeather })}
                  className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition active:scale-[0.99]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Regenerate</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleSave}
                  className="h-8 px-2.5 rounded-lg text-xs font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      savedFeedback ? 'fill-rose-500 text-rose-500' : ''
                    }`}
                  />
                  <span>{savedFeedback ? 'Saved' : 'Save Look'}</span>
                </button>
                <button
                  onClick={() => onScheduleOutfit(ootd)}
                  className="h-8 px-2.5 rounded-lg text-xs font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 inline-flex items-center justify-center gap-1.5 transition"
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Schedule</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ask Avataar AI Quick Query Bar (Inspired by GetWardrobe) */}
      {totalItems > 0 && (
        <section className="p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                Ask Avataar AI about your closet
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                'What goes with my wide-leg trousers?',
                'Build a 3-day travel capsule',
                'Lowest cost-per-wear item',
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleAsk(chip)}
                  className="px-2.5 py-1 rounded-full border border-gray-200 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-zinc-900 hover:border-indigo-500/40 text-[11px] font-medium text-gray-600 dark:text-zinc-300 transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              placeholder="Ask e.g. 'Build a formal meeting outfit' or 'Pack a 3-day travel capsule'..."
              className="flex-1 h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            <button
              type="submit"
              className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Ask</span>
            </button>
          </form>

          {aiResponse && (
            <div className="p-3.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/50 space-y-3">
              <p className="text-xs text-gray-700 dark:text-zinc-200">{aiResponse.summary}</p>
              {aiResponse.items?.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
                  {aiResponse.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => onSelectItem(item)}
                      className="p-1.5 rounded-md border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-left hover:border-gray-300 dark:hover:border-zinc-700 transition"
                    >
                      <div className="aspect-[4/5] rounded overflow-hidden mb-1">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-[10px] font-medium text-gray-900 dark:text-zinc-100 truncate">
                        {item.name}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Quick Workspace Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            id: 'style_me',
            title: 'Style Me Studio',
            desc: 'Occasion, weather & mood outfits',
            icon: Sparkles,
          },
          {
            id: 'planner',
            title: 'Outfit Planner',
            desc: '7-day forecast & event calendar',
            icon: CalendarDays,
          },
          {
            id: 'gaps',
            title: 'Wardrobe Gaps',
            desc: 'Versatile anchors to unlock combos',
            icon: Target,
          },
          {
            id: 'declutter',
            title: 'Smart Declutter',
            desc: 'Evidence-based mend & edit audit',
            icon: Scissors,
          },
        ].map((mod) => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.id}
              onClick={() => setActiveTab(mod.id)}
              className="group p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:border-gray-300 dark:hover:border-zinc-700 hover:bg-[#F9FAFB] dark:hover:bg-zinc-900/70 text-left transition active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700 dark:group-hover:text-zinc-200 transition" />
              </div>
              <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                {mod.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
                {mod.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Bottom Split: Most Worn & Recently Added */}
      {totalItems > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100 uppercase tracking-wider">
                Most-Used Pieces
              </h3>
              <button
                onClick={() => setActiveTab('wardrobe')}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                View all
              </button>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-zinc-800">
              {mostWorn.map((item) => {
                const cpw = Math.round((item.price || 0) / Math.max(1, item.wearCount || 1));
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectItem(item)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#F9FAFB] dark:hover:bg-zinc-900/60 transition text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-9 h-9 rounded-md object-cover border border-gray-200 dark:border-zinc-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-900 dark:text-zinc-100 truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-gray-500 dark:text-zinc-400 truncate">
                          {item.brand} · {item.color}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                        {item.wearCount || 0} wears
                      </p>
                      <p className="text-[11px] text-gray-500 dark:text-zinc-400">
                        ₹{cpw}/wear
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100 uppercase tracking-wider">
                Recently Added
              </h3>
              <button
                onClick={onOpenAddItem}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                + Add item
              </button>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-zinc-800">
              {recentItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#F9FAFB] dark:hover:bg-zinc-900/60 transition text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-9 h-9 rounded-md object-cover border border-gray-200 dark:border-zinc-800 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-900 dark:text-zinc-100 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-gray-500 dark:text-zinc-400 truncate">
                        {item.brand} · Added {item.purchaseDate || 'Recently'}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
