import React, { useState } from 'react';
import {
  Sparkles,
  RefreshCw,
  Check,
  Heart,
  CalendarDays,
  Plus,
} from 'lucide-react';
import { OCCASIONS, WEATHERS, MOODS } from '../constants/wardrobeConstants';
import { generateOccasionOutfits } from '../services/aiStylistService';
import { PillBadge } from './ui/StatusBadge';

export default function StyleMeView({
  wardrobe = [],
  onSaveOutfit,
  onScheduleOutfit,
  onLogWear,
  onSelectItem,
  onOpenAddItem,
}) {
  const [occasion, setOccasion] = useState('Formal Meeting');
  const [weather, setWeather] = useState('mild');
  const [timeOfDay, setTimeOfDay] = useState('Morning');
  const [formality, setFormality] = useState(3);
  const [mood, setMood] = useState('minimalist');

  const [generatedOutfits, setGeneratedOutfits] = useState(() =>
    generateOccasionOutfits(wardrobe, { occasion: 'Formal Meeting', weather: 'mild', timeOfDay: 'Morning' })
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [wornId, setWornId] = useState(null);
  const [savedIds, setSavedIds] = useState([]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const results = generateOccasionOutfits(wardrobe, {
        occasion,
        weather,
        timeOfDay,
        formality,
        mood,
      });
      setGeneratedOutfits(results);
      setIsGenerating(false);
    }, 280);
  };

  const handleWear = (outfit) => {
    onLogWear(outfit.items.map((i) => i.id));
    setWornId(outfit.id);
    setTimeout(() => setWornId(null), 2500);
  };

  const handleSave = (outfit) => {
    onSaveOutfit(outfit);
    setSavedIds((prev) => [...prev, outfit.id]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
          Style Me — Occasion Generator
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
          Synthesize occasion-appropriate outfits strictly from pieces currently available in your closet.
        </p>
      </div>

      {/* Controls Card */}
      <div className="p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-6">
        <div>
          <label className="text-xs font-medium text-gray-700 dark:text-zinc-300 block mb-2.5">
            Occasion
          </label>
          <div className="flex flex-wrap gap-1.5">
            {OCCASIONS.map((occ) => {
              const active = occasion === occ;
              return (
                <button
                  key={occ}
                  onClick={() => setOccasion(occ)}
                  className={`h-8 px-3 rounded-lg text-xs font-medium border transition ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'
                  }`}
                >
                  {occ}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-zinc-800">
          <div>
            <label className="text-xs font-medium text-gray-700 dark:text-zinc-300 block mb-1.5">
              Weather
            </label>
            <select
              value={weather}
              onChange={(e) => setWeather(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              {WEATHERS.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.label} ({w.detail})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-700 dark:text-zinc-300 block mb-1.5">
              Time of Day
            </label>
            <select
              value={timeOfDay}
              onChange={(e) => setTimeOfDay(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="Morning">Morning</option>
              <option value="Afternoon">Afternoon</option>
              <option value="Evening">Evening</option>
              <option value="Night">Night</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-700 dark:text-zinc-300 block mb-1.5">
              Mood / Style
            </label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              {MOODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-gray-700 dark:text-zinc-300">
                Formality
              </label>
              <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 tabular-nums">
                Level {formality}/5
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={formality}
              onChange={(e) => setFormality(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer mt-2"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-2 transition active:scale-[0.99]"
          >
            {isGenerating ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>{isGenerating ? 'Synthesizing...' : 'Generate Outfits'}</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {generatedOutfits.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {generatedOutfits.map((outfit) => {
            const isWorn = wornId === outfit.id;
            const isSaved = savedIds.includes(outfit.id);

            return (
              <div
                key={outfit.id}
                className="p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <PillBadge variant="accent">{outfit.matchBadge}</PillBadge>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {outfit.score}% Match
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
                      {outfit.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 leading-relaxed">
                      {outfit.rationale}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {outfit.items.map((item, idx) => (
                      <button
                        key={item.id || idx}
                        onClick={() => onSelectItem(item)}
                        className="group text-left p-1.5 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60 hover:border-gray-300 dark:hover:border-zinc-700 transition"
                      >
                        <div className="aspect-[4/5] rounded overflow-hidden bg-white dark:bg-zinc-950 mb-1.5">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                          />
                        </div>
                        <p className="text-[11px] font-medium text-gray-900 dark:text-zinc-100 truncate">
                          {item.name}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center gap-2">
                  <button
                    onClick={() => handleWear(outfit)}
                    className={`flex-1 h-8 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition ${
                      isWorn
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isWorn ? 'Logged' : 'Wear Today'}</span>
                  </button>
                  <button
                    onClick={() => handleSave(outfit)}
                    className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <button
                    onClick={() => onScheduleOutfit(outfit)}
                    className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-gray-700 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800 inline-flex items-center gap-1"
                    title="Schedule in planner"
                  >
                    <CalendarDays className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-[#18181B]/60 space-y-3">
          <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mx-auto" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            Add garments to generate occasion outfits
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-md mx-auto">
            At least 2 available pieces are needed to synthesize tailored combinations for {occasion}.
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
      )}
    </div>
  );
}
