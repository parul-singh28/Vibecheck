import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Sparkles,
  Sun,
  Moon,
  CloudSun,
  ShieldCheck,
  Layers,
  CalendarDays,
  Send,
  Search,
  Plus,
} from 'lucide-react';
import FlatlayOutfitCard from './FlatlayOutfitCard';
import {
  generateOutfitOfTheDay,
  swapOutfitSlot,
  getWeatherContext,
  answerWardrobePrompt,
} from '../services/aiStylistService';
import { PillBadge, StatusBadge } from './ui/StatusBadge';

export default function ShowcaseLanding({
  wardrobe = [],
  onEnterStudio,
  onSelectTab,
  onSelectItem,
  onOpenAddItem,
  theme,
  onToggleTheme,
}) {
  const [demoOccasion, setDemoOccasion] = useState('Work');
  const [demoWeather, setDemoWeather] = useState('hot');
  const [demoOutfit, setDemoOutfit] = useState(() =>
    generateOutfitOfTheDay(wardrobe, { occasion: 'Work', weather: 'hot' })
  );
  const [beforeAfter, setBeforeAfter] = useState('after'); // 'before' | 'after'
  const [promptInput, setPromptInput] = useState('What goes with my wide-leg trousers for a review?');
  const [aiAnswer, setAiAnswer] = useState(() =>
    answerWardrobePrompt('What goes with my wide-leg trousers for a review?', wardrobe)
  );

  const weatherMeta = getWeatherContext(demoWeather);

  const handleSelectOccasion = (occ) => {
    setDemoOccasion(occ);
    setDemoOutfit(generateOutfitOfTheDay(wardrobe, { occasion: occ, weather: demoWeather }));
  };

  const handleSelectWeather = (w) => {
    setDemoWeather(w);
    setDemoOutfit(generateOutfitOfTheDay(wardrobe, { occasion: demoOccasion, weather: w }));
  };

  const handleSwap = (itemToSwap) => {
    if (!demoOutfit?.items) return;
    const swapped = swapOutfitSlot(wardrobe, demoOutfit.items, itemToSwap);
    setDemoOutfit({ ...demoOutfit, items: swapped });
  };

  const handleAskPrompt = (text) => {
    setPromptInput(text);
    setAiAnswer(answerWardrobePrompt(text, wardrobe));
  };

  const totalItems = wardrobe.length;
  const wornItems = wardrobe.filter((i) => (i.wearCount || 0) > 0).length;
  const utilization = totalItems > 0 ? Math.round((wornItems / totalItems) * 100) : 0;
  const totalWears = wardrobe.reduce((sum, i) => sum + (i.wearCount || 0), 0);
  const totalPrice = wardrobe.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
  const avgCpw = totalWears > 0 ? Math.round(totalPrice / totalWears) : 0;

  const sampleItems = wardrobe.slice(0, 6);
  const previewCard = wardrobe.find((i) => i.category === 'outerwear') || wardrobe[0];

  const weeklyPlanPreview = [
    { day: 'Sun', date: '06', occasion: 'Casual', temp: '24°C', condition: 'Clear', note: 'Breathable cotton & sneakers' },
    { day: 'Mon', date: '07', occasion: 'Work', temp: '19°C', condition: 'Mild Breeze', note: 'Bring a tailored blazer', active: true },
    { day: 'Tue', date: '08', occasion: 'Dinner', temp: '21°C', condition: 'Light Showers', note: "Don't forget an umbrella" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#09090B] text-gray-900 dark:text-zinc-50">
      {/* Sticky Minimal Navbar */}
      <header className="sticky top-0 z-40 h-14 bg-white/85 dark:bg-[#09090B]/85 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800">
        <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-semibold text-xs">
              A
            </div>
            <span className="text-sm font-semibold tracking-tight">Avataar</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-gray-600 dark:text-zinc-400">
            <a href="#interactive-edit" className="hover:text-gray-900 dark:hover:text-zinc-100 transition">
              Today&apos;s Edit
            </a>
            <a href="#workflow" className="hover:text-gray-900 dark:hover:text-zinc-100 transition">
              How it Works
            </a>
            <a href="#ask-ai" className="hover:text-gray-900 dark:hover:text-zinc-100 transition">
              Ask Avataar AI
            </a>
            <button
              onClick={() => onSelectTab('wardrobe')}
              className="hover:text-gray-900 dark:hover:text-zinc-100 transition"
            >
              Wardrobe ({totalItems})
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              className="h-8 w-8 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#18181B] flex items-center justify-center text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={onEnterStudio}
              className="h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition active:scale-[0.99]"
            >
              <span>Open Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Split Section (Inspired by aiwardrobe.co & getwardrobe.com) */}
        <section className="border-b border-gray-200 dark:border-zinc-800 bg-[#F9FAFB]/60 dark:bg-[#09090B]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium">
                <Sparkles className="w-3 h-3" />
                <span>Personal AI Wardrobe OS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50 leading-[1.12]">
                Stop staring at your closet. Let Avataar style what you already own.
              </h1>

              <p className="text-sm sm:text-base text-gray-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                Digitize your wardrobe with automatic color and category tagging, compose flatlay outfits with per-slot swapping, track cost-per-wear, and plan your week by weather.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onEnterStudio}
                  className="h-10 px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-2 transition active:scale-[0.99]"
                >
                  <span>Open Wardrobe Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#interactive-edit"
                  className="h-10 px-5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 text-xs font-medium inline-flex items-center gap-2 transition"
                >
                  <span>Try Live Outfit Builder</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-gray-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Photos stay private locally
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  10 garment categories
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-gray-500" />
                  Weather-aware planner
                </span>
              </div>
            </div>

            {/* Right Dual Product Preview Cards (Like aiwardrobe.co & getwardrobe.com) */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                {/* Card A: My Wardrobe Grid Preview */}
                <div className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                      My Wardrobe
                    </span>
                    <PillBadge variant="neutral">{totalItems} items</PillBadge>
                  </div>

                  <div className="h-7 px-2.5 rounded-md border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 flex items-center gap-1.5 text-[11px] text-gray-400">
                    <Search className="w-3 h-3" />
                    <span>Search poplin, wool, denim...</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {sampleItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onSelectItem(item)}
                        className="group aspect-[4/5] rounded-md overflow-hidden border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 relative"
                        title={item.name}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={onOpenAddItem}
                    className="w-full h-8 rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 text-[11px] font-medium text-gray-600 dark:text-zinc-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center justify-center gap-1 transition"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Garment</span>
                  </button>
                </div>

                {/* Card B: Today's Outfit + Weather Intelligence */}
                <div className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-3 sm:mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                      Today&apos;s Outfit
                    </span>
                    <PillBadge variant="success">
                      <Check className="w-3 h-3" />
                      Outfit ready
                    </PillBadge>
                  </div>

                  {/* Weather Card */}
                  <div className="p-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-semibold tabular-nums text-gray-900 dark:text-zinc-50">
                          {weatherMeta.temp}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-zinc-400 ml-1.5">
                          {weatherMeta.condition}
                        </span>
                      </div>
                      <CloudSun className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <p className="text-[11px] text-gray-600 dark:text-zinc-300">
                      {weatherMeta.tip}
                    </p>
                  </div>

                  {/* Mini Outfit Preview */}
                  {demoOutfit?.items && (
                    <div className="grid grid-cols-2 gap-2">
                      {demoOutfit.items.slice(0, 4).map((item, i) => (
                        <div
                          key={`${item.id}-${i}`}
                          className="p-1.5 rounded-md border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900"
                        >
                          <div className="aspect-square rounded overflow-hidden mb-1">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-[10px] font-medium text-gray-800 dark:text-zinc-200 truncate">
                            {item.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => onSelectTab('style_me')}
                    className="w-full h-8 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-medium transition"
                  >
                    Open in Style Me →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive "Pick your day. Get your outfit." Section (from aiwardrobe.co) */}
        <section id="interactive-edit" className="border-b border-gray-200 dark:border-zinc-800">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Interactive Flatlay Studio
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50 mt-1">
                  Pick your day. Get your outfit.
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-zinc-300 block mb-2">
                    Occasion
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Work', 'Casual', 'Night out', 'Travel'].map((occ) => (
                      <button
                        key={occ}
                        onClick={() => handleSelectOccasion(occ)}
                        className={`h-8 px-3.5 rounded-full text-xs font-medium border transition ${
                          demoOccasion === occ
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white dark:bg-[#18181B] text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-medium text-gray-700 dark:text-zinc-300 block mb-2">
                    Weather
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'hot', label: 'Hot' },
                      { id: 'mild', label: 'Mild' },
                      { id: 'chilly', label: 'Cold' },
                      { id: 'rainy', label: 'Rain' },
                    ].map((w) => (
                      <button
                        key={w.id}
                        onClick={() => handleSelectWeather(w.id)}
                        className={`h-8 px-3.5 rounded-full text-xs font-medium border transition ${
                          demoWeather === w.id
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white dark:bg-[#18181B] text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'
                        }`}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed pt-1">
                  {demoOutfit?.rationale || weatherMeta.tip}
                </p>

                <button
                  onClick={() => onSelectTab('style_me')}
                  className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition"
                >
                  <span>Try with full closet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FlatlayOutfitCard
                title="Today's edit"
                items={(demoOutfit?.items || []).slice(0, 4)}
                onSwapSlot={handleSwap}
                onSelectItem={onSelectItem}
                compact
              />
            </div>
          </div>
        </section>

        {/* 3. Numbers Behind Your Closet (Inspired by getwardrobe.com) */}
        <section className="border-b border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#111114]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Empirical Wardrobe Telemetry
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
                The numbers behind your closet
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  accent: 'border-t-indigo-600',
                  value: `${utilization}%`,
                  title: 'Active Utilization',
                  desc: `${wornItems} of ${totalItems} pieces worn regularly instead of sitting idle.`,
                },
                {
                  accent: 'border-t-emerald-500',
                  value: `₹${avgCpw}`,
                  title: 'Average Cost-Per-Wear',
                  desc: 'Calculated live across purchase prices and logged wear counts.',
                },
                {
                  accent: 'border-t-amber-500',
                  value: '120+',
                  title: 'Outfit Combinations',
                  desc: 'Unlockable looks using garments you already own today.',
                },
                {
                  accent: 'border-t-sky-500',
                  value: '10',
                  title: 'Smart Categories',
                  desc: 'Tops, bottoms, dresses, outerwear, footwear, bags, and accessories.',
                },
              ].map((stat) => (
                <div
                  key={stat.title}
                  className={`p-5 rounded-xl border border-gray-200 dark:border-zinc-800 border-t-2 ${stat.accent} bg-white dark:bg-[#18181B] space-y-2`}
                >
                  <div className="text-2xl font-semibold tabular-nums text-gray-900 dark:text-zinc-50">
                    {stat.value}
                  </div>
                  <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                    {stat.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Workflow 01 / 02 / 03 (Inspired by aiwardrobe.co & getwardrobe.com) */}
        <section id="workflow" className="border-b border-gray-200 dark:border-zinc-800">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 space-y-14">
            {/* Step 01: Before / After Background Cutout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                  01
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
                  Photograph your closet. Clean studio cutouts automatically.
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Upload any photo or snap with your camera. Avataar detects dominant hex colors, category, and fabric—and toggles between your original shot and a clean cutout canvas.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <PillBadge variant="neutral">Organic Cotton</PillBadge>
                  <PillBadge variant="accent">Auto-Color Hex</PillBadge>
                  <PillBadge variant="success">Studio Cutout</PillBadge>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#18181B] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                      Studio Upload Preview
                    </span>
                    <div className="inline-flex rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-[11px] font-medium">
                      <button
                        onClick={() => setBeforeAfter('before')}
                        className={`px-2.5 py-1 rounded-md transition ${
                          beforeAfter === 'before'
                            ? 'bg-indigo-600 text-white'
                            : 'text-gray-600 dark:text-zinc-300'
                        }`}
                      >
                        Before
                      </button>
                      <button
                        onClick={() => setBeforeAfter('after')}
                        className={`px-2.5 py-1 rounded-md transition ${
                          beforeAfter === 'after'
                            ? 'bg-indigo-600 text-white'
                            : 'text-gray-600 dark:text-zinc-300'
                        }`}
                      >
                        After Cutout
                      </button>
                    </div>
                  </div>

                  {previewCard && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                      <div
                        className={`aspect-[4/5] rounded-lg overflow-hidden border border-gray-200 dark:border-zinc-700 flex items-center justify-center p-4 ${
                          beforeAfter === 'after'
                            ? 'bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:12px_12px] bg-white dark:bg-zinc-950'
                            : 'bg-gray-100 dark:bg-zinc-900'
                        }`}
                      >
                        <img
                          src={previewCard.imageUrl}
                          alt={previewCard.name}
                          className={`w-full h-full object-cover rounded-md transition ${
                            beforeAfter === 'after' ? 'scale-95 shadow-sm' : 'scale-100'
                          }`}
                        />
                      </div>
                      <div className="space-y-2.5 text-xs">
                        <div>
                          <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Detected Item</span>
                          <span className="font-semibold text-gray-900 dark:text-zinc-100">
                            {previewCard.name}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Category</span>
                          <span className="font-medium text-gray-800 dark:text-zinc-200 capitalize">
                            {previewCard.category} · {previewCard.subCategory}
                          </span>
                        </div>
                        <div>
                          <span className="text-[11px] text-gray-500 dark:text-zinc-400 block">Dominant Color</span>
                          <div className="inline-flex items-center gap-1.5 mt-0.5 font-medium text-gray-800 dark:text-zinc-200">
                            <span
                              className="w-3 h-3 rounded-full border border-gray-300"
                              style={{ backgroundColor: previewCard.colorHex }}
                            />
                            <span>{previewCard.color}</span>
                          </div>
                        </div>
                        <button
                          onClick={onOpenAddItem}
                          className="h-8 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium inline-flex items-center gap-1.5 mt-2"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Try Uploading Now</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Step 03: 7-Day Weather-Synced Weekly Plan */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6 border-t border-gray-200 dark:border-zinc-800">
              <div className="lg:col-span-5 space-y-3">
                <span className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                  02
                </span>
                <h3 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
                  A week, beautifully sorted by forecast.
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Plan outfits across the week with weather-aware fabric reminders like bringing a light jacket or umbrella—and log wears with a single click.
                </p>
                <button
                  onClick={() => onSelectTab('planner')}
                  className="h-8 px-3.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] hover:bg-gray-50 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-200 inline-flex items-center gap-1.5"
                >
                  <span>Open Outfit Planner</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="lg:col-span-7">
                <div className="p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#18181B] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-gray-900 dark:text-zinc-100">
                      Weekly Plan Preview
                    </span>
                    <span className="text-gray-500 dark:text-zinc-400">7-day forecast sync</span>
                  </div>
                  <div className="space-y-2.5">
                    {weeklyPlanPreview.map((d) => (
                      <div
                        key={d.day}
                        className={`p-3 rounded-lg border bg-white dark:bg-zinc-900 flex items-center justify-between gap-3 ${
                          d.active
                            ? 'border-indigo-600 ring-1 ring-indigo-500/20'
                            : 'border-gray-200 dark:border-zinc-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-lg flex flex-col items-center justify-center text-[10px] font-semibold tabular-nums ${
                              d.active
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-zinc-200'
                            }`}
                          >
                            <span>{d.day}</span>
                            <span>{d.date}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                                {d.occasion}
                              </span>
                              {d.active && <PillBadge variant="accent">Today</PillBadge>}
                            </div>
                            <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-0.5">
                              {d.note}
                            </p>
                          </div>
                        </div>
                        <div className="text-right tabular-nums">
                          <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100 block">
                            {d.temp}
                          </span>
                          <span className="text-[11px] text-gray-500 dark:text-zinc-400">
                            {d.condition}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Ask Avataar AI About Your Wardrobe (Inspired by getwardrobe.com Claude/ChatGPT section) */}
        <section id="ask-ai" className="border-b border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-[#111114]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Conversational Wardrobe Query
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
                Ask Avataar AI about your closet.
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                Query your actual wardrobe for styling pairings, cost-per-wear insights, or packing capsules. Answers are grounded strictly in pieces you own.
              </p>

              <div className="space-y-1.5 pt-2">
                {[
                  'What goes with my wide-leg trousers for a review?',
                  'Build a 3-day travel capsule from my closet',
                  'Which garment has my lowest cost-per-wear?',
                ].map((q) => (
                  <button
                    key={q}
                    onClick={() => handleAskPrompt(q)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition ${
                      promptInput === q
                        ? 'border-indigo-600 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                        : 'border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-gray-700 dark:text-zinc-300 hover:border-gray-300 dark:hover:border-zinc-700'
                    }`}
                  >
                    &ldquo;{q}&rdquo;
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAskPrompt(promptInput);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    placeholder="Ask anything about your wardrobe..."
                    className="flex-1 h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                  <button
                    type="submit"
                    className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Ask</span>
                  </button>
                </form>

                <div className="p-4 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/50 space-y-3">
                  <p className="text-xs text-gray-700 dark:text-zinc-200 leading-relaxed">
                    {aiAnswer.summary}
                  </p>
                  {aiAnswer.items?.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {aiAnswer.items.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => onSelectItem(item)}
                          className="p-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] text-left hover:border-gray-300 dark:hover:border-zinc-700 transition"
                        >
                          <div className="aspect-[4/5] rounded overflow-hidden mb-1">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-[11px] font-medium text-gray-900 dark:text-zinc-100 truncate">
                            {item.name}
                          </p>
                          <StatusBadge status={item.status} className="mt-1" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-12 px-4 sm:px-6 text-center space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-zinc-50">
            Ready to manage your entire closet in Avataar?
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400">
            Do more with the wardrobe you already own.
          </p>
          <button
            onClick={onEnterStudio}
            className="h-10 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-2 transition"
          >
            <span>Enter Avataar Studio</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>
      </main>
    </div>
  );
}
