import React, { useState } from 'react';
import { CalendarDays, Plus, Check, Trash2, X, CloudSun, Umbrella, Wind } from 'lucide-react';
import { PillBadge } from './ui/StatusBadge';

export default function CalendarPlannerView({
  wardrobe = [],
  calendarPlans = [],
  savedOutfits = [],
  onAddPlan,
  onMarkWorn,
  onDeletePlan,
  onSelectItem,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [occasionInput, setOccasionInput] = useState('Client Presentation');
  const [selectedOutfitId, setSelectedOutfitId] = useState(savedOutfits[0]?.id || '');
  const [notesInput, setNotesInput] = useState('');

  // 7-day weather forecast strip inspired by aiwardrobe.co Weekly Plan
  const forecastDays = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() + idx);
    const iso = d.toISOString().split('T')[0];
    const templates = [
      { temp: '24°C', cond: 'Clear', note: 'Breathable poplin & loafers', icon: CloudSun },
      { temp: '19°C', cond: 'Crisp Breeze', note: 'Bring a light blazer', icon: Wind },
      { temp: '21°C', cond: 'Light Showers', note: "Don't forget an umbrella", icon: Umbrella },
      { temp: '25°C', cond: 'Sunny', note: 'Light natural fibers', icon: CloudSun },
      { temp: '22°C', cond: 'Mild', note: 'Ideal smart-casual layering', icon: CloudSun },
      { temp: '18°C', cond: 'Cool', note: 'Merino knit or coat', icon: Wind },
      { temp: '24°C', cond: 'Clear', note: 'Relaxed weekend denim', icon: CloudSun },
    ];
    const meta = templates[idx % templates.length];
    const plan = calendarPlans.find((p) => p.date === iso);
    return {
      iso,
      dayShort: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      isToday: idx === 0,
      ...meta,
      plan,
    };
  });

  const getItemsForPlan = (plan) => {
    if (plan.itemIds?.length) {
      return wardrobe.filter((w) => plan.itemIds.includes(w.id));
    }
    const saved = savedOutfits.find((o) => o.id === plan.outfitId);
    return saved?.itemIds ? wardrobe.filter((w) => saved.itemIds.includes(w.id)) : [];
  };

  const handleCreatePlan = (e) => {
    e.preventDefault();
    const saved = savedOutfits.find((o) => o.id === selectedOutfitId);
    onAddPlan({
      id: `plan-${Date.now()}`,
      date: selectedDate,
      occasion: occasionInput.trim() || 'Planned Event',
      outfitId: selectedOutfitId,
      itemIds: saved?.itemIds || wardrobe.slice(0, 3).map((i) => i.id),
      notes: notesInput.trim(),
      isWorn: false,
    });
    setIsModalOpen(false);
    setNotesInput('');
  };

  const sortedPlans = [...calendarPlans].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
            Weekly Plan & Outfit Calendar
          </h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
            7-day weather-synced outfit schedule with packing and layering reminders.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition active:scale-[0.99] self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Schedule Outfit</span>
        </button>
      </div>

      {/* 7-Day Forecast Strip (Inspired by aiwardrobe.co Step 03) */}
      <section className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100">
            7-Day Forecast Strip
          </span>
          <span className="text-[11px] text-gray-500 dark:text-zinc-400">
            Click any day to schedule an outfit
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {forecastDays.map((day) => {
            const Icon = day.icon;
            return (
              <button
                key={day.iso}
                onClick={() => {
                  setSelectedDate(day.iso);
                  setIsModalOpen(true);
                }}
                className={`p-3 rounded-lg border text-left transition flex flex-col justify-between gap-2 ${
                  day.isToday
                    ? 'border-indigo-600 bg-indigo-500/5 dark:bg-indigo-500/10'
                    : 'border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/50 hover:border-gray-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-900 dark:text-zinc-100 tabular-nums">
                    {day.dayShort} {day.dayNum}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                </div>

                <div>
                  <div className="text-xs font-semibold text-gray-900 dark:text-zinc-100 tabular-nums">
                    {day.temp}
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-zinc-400 truncate">
                    {day.note}
                  </div>
                </div>

                {day.plan ? (
                  <PillBadge variant="success" className="w-fit">
                    {day.plan.occasion.split(' ')[0]}
                  </PillBadge>
                ) : (
                  <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">
                    + Plan look
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {sortedPlans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sortedPlans.map((plan) => {
            const items = getItemsForPlan(plan);
            const planDate = new Date(plan.date);

            return (
              <div
                key={plan.id}
                className="p-5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-gray-500 dark:text-zinc-400 tabular-nums">
                      {planDate.toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    {plan.isWorn ? (
                      <PillBadge variant="success">Worn & Logged</PillBadge>
                    ) : (
                      <PillBadge variant="accent">Scheduled</PillBadge>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
                      {plan.occasion}
                    </h3>
                    {plan.notes && (
                      <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
                        {plan.notes}
                      </p>
                    )}
                  </div>

                  {items.length > 0 ? (
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => onSelectItem(item)}
                          className="group text-left p-1 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900/60"
                          title={item.name}
                        >
                          <div className="aspect-[4/5] rounded overflow-hidden bg-white dark:bg-zinc-950">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="py-4 text-center rounded-lg border border-dashed border-gray-200 dark:border-zinc-800 text-[11px] text-gray-400">
                      Linked items not currently in wardrobe
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-zinc-800 flex items-center justify-between">
                  {!plan.isWorn ? (
                    <button
                      onClick={() => onMarkWorn(plan.id)}
                      className="h-8 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Log as Worn</span>
                    </button>
                  ) : (
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      Completed
                    </span>
                  )}

                  <button
                    onClick={() => onDeletePlan(plan.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-500/10 transition"
                    aria-label="Delete scheduled outfit"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 px-6 text-center rounded-xl border border-dashed border-gray-300 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-[#18181B]/60 space-y-3">
          <CalendarDays className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mx-auto" />
          <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">
            No outfits scheduled
          </h3>
          <p className="text-xs text-gray-500 dark:text-zinc-400 max-w-sm mx-auto">
            Assign an outfit to an upcoming date to streamline morning prep.
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Schedule First Outfit</span>
          </button>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] p-6 space-y-4 animate-modal-in shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
                Schedule Outfit
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePlan} className="space-y-4 text-xs">
              <div>
                <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                  Occasion
                </label>
                <input
                  type="text"
                  required
                  value={occasionInput}
                  onChange={(e) => setOccasionInput(e.target.value)}
                  placeholder="e.g. Board Review, Travel, Dinner"
                  className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                  Saved Outfit Formula
                </label>
                <select
                  value={selectedOutfitId}
                  onChange={(e) => setSelectedOutfitId(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                >
                  {savedOutfits.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} ({o.occasion})
                    </option>
                  ))}
                  {savedOutfits.length === 0 && (
                    <option value="">First available wardrobe pieces</option>
                  )}
                </select>
              </div>

              <div>
                <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                  Notes
                </label>
                <input
                  type="text"
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Optional prep or layering note"
                  className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="h-8 px-3 rounded-lg text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-8 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
                >
                  Save Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
