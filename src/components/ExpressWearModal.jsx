import React, { useState } from 'react';
import { X, Sparkles, Check, Plus } from 'lucide-react';
import { generateOccasionOutfits } from '../services/aiStylistService';

export default function ExpressWearModal({
  isOpen,
  onClose,
  wardrobe = [],
  onLogWear,
  onSaveOutfit,
  onSelectItem,
  onOpenAddItem,
}) {
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState('Formal Meeting');
  const [weather, setWeather] = useState('mild');
  const [mood, setMood] = useState('minimalist');
  const [results, setResults] = useState([]);
  const [wornId, setWornId] = useState(null);

  if (!isOpen) return null;

  const handleGenerate = () => {
    const outfits = generateOccasionOutfits(wardrobe, {
      occasion: destination,
      weather,
      mood,
    });
    setResults(outfits.slice(0, 2));
    setStep(2);
  };

  const handleWear = (outfit) => {
    onLogWear(outfit.items.map((i) => i.id));
    setWornId(outfit.id);
    setTimeout(() => {
      onClose();
      setStep(1);
      setWornId(null);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] shadow-2xl p-6 space-y-5 animate-modal-in">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
              What Should I Wear?
            </h2>
          </div>
          <button
            onClick={() => {
              onClose();
              setStep(1);
            }}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 1 ? (
          <div className="space-y-4 text-xs">
            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-2">
                Where are you going?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Formal Meeting', 'College', 'Interview', 'Casual Outing', 'Dinner', 'Festival'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDestination(d)}
                    className={`h-8 px-3 rounded-lg font-medium border transition ${
                      destination === d
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-800'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-2">
                Weather
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'hot', label: 'Hot' },
                  { id: 'mild', label: 'Mild' },
                  { id: 'chilly', label: 'Chilly' },
                ].map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setWeather(w.id)}
                    className={`h-8 px-3 rounded-lg font-medium border transition ${
                      weather === w.id
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-800'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-2">
                Preferred Style
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'minimalist', label: 'Minimalist' },
                  { id: 'effortless', label: 'Effortless' },
                  { id: 'power', label: 'Structured' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMood(m.id)}
                    className={`h-8 px-3 rounded-lg font-medium border transition ${
                      mood === m.id
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-800'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              className="w-full h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium inline-flex items-center justify-center gap-1.5 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate Instant Outfits</span>
            </button>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-4">
            {results.map((outfit) => {
              const isWorn = wornId === outfit.id;
              return (
                <div
                  key={outfit.id}
                  className="p-4 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
                      {outfit.name}
                    </h3>
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {outfit.score}% Match
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {outfit.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onSelectItem?.(item)}
                        className="p-1 rounded border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-left"
                      >
                        <div className="aspect-[4/5] rounded overflow-hidden mb-1">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-[10px] font-medium text-gray-800 dark:text-zinc-200 truncate">
                          {item.name}
                        </p>
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-gray-600 dark:text-zinc-300">{outfit.rationale}</p>

                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onSaveOutfit(outfit)}
                      className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-gray-700 dark:text-zinc-200"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => handleWear(outfit)}
                      className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1 ${
                        isWorn ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isWorn ? 'Logged' : 'Wear Today'}</span>
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="flex justify-between pt-2 border-t border-gray-100 dark:border-zinc-800 text-xs">
              <button
                onClick={() => setStep(1)}
                className="text-gray-500 hover:text-gray-800 dark:hover:text-zinc-200"
              >
                Adjust inputs
              </button>
              <button
                onClick={() => {
                  onClose();
                  setStep(1);
                }}
                className="font-medium text-gray-700 dark:text-zinc-200"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center space-y-3 text-xs">
            <p className="font-medium text-gray-900 dark:text-zinc-100">
              Not enough available items to compose an outfit yet.
            </p>
            <button
              onClick={() => {
                onClose();
                setStep(1);
                onOpenAddItem?.();
              }}
              className="h-8 px-3.5 rounded-lg bg-indigo-600 text-white font-medium inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Garment</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
