import React, { useState } from 'react';
import {
  Check,
  Download,
  Upload,
  RotateCcw,
  Database,
  TrendingUp,
  Sparkles,
  Leaf,
  Award,
} from 'lucide-react';
import { StorageService } from '../services/storageService';

export default function StyleProfileView({
  wardrobe = [],
  styleProfile = {},
  onUpdateProfile,
  onLoadSample,
  onClearWardrobe,
  onImportData,
}) {
  const [profile, setProfile] = useState({ ...styleProfile });
  const [savedNotice, setSavedNotice] = useState(false);
  const [importStatus, setImportStatus] = useState(null);

  const totalItems = wardrobe.length;
  const totalInvestment = wardrobe.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
  const totalWears = wardrobe.reduce((sum, i) => sum + (Number(i.wearCount) || 0), 0);
  const avgCpw = totalWears > 0 ? Math.round(totalInvestment / totalWears) : 0;

  const tops = wardrobe.filter((i) => i.category === 'tops').length;
  const bottoms = wardrobe.filter((i) => i.category === 'bottoms').length;
  const dresses = wardrobe.filter((i) => i.category === 'dresses').length;
  const shoes = Math.max(1, wardrobe.filter((i) => i.category === 'shoes').length);
  const estimatedCombos =
    (tops > 0 && bottoms > 0) || dresses > 0
      ? tops * bottoms * shoes + dresses * shoes
      : 0;

  const waterSavedK = ((totalWears * 1500) / 1000).toFixed(1);

  const colorCounts = {};
  wardrobe.forEach((item) => {
    const col = (item.color || 'Neutral').split('/')[0].trim();
    colorCounts[col] = (colorCounts[col] || 0) + 1;
  });
  const topColors = Object.entries(colorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile(profile);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleExport = () => {
    const str = StorageService.exportFullData();
    const blob = new Blob([str], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `avataar-wardrobe-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const ok = StorageService.importFullData(evt.target.result);
      setImportStatus(ok ? 'Backup restored successfully.' : 'Invalid JSON backup file.');
      if (ok && onImportData) onImportData();
      setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
  };

  const analytics = [
    { label: 'Average Cost-Per-Wear', value: `₹${avgCpw}`, icon: TrendingUp },
    { label: 'Potential Combinations', value: `${estimatedCombos}+`, icon: Sparkles },
    { label: 'Water Footprint Saved', value: `${waterSavedK}k L`, icon: Leaf },
    { label: 'Total Logged Wears', value: totalWears, icon: Award },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
          Style Profile & Sustainability
        </h1>
        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
          Personal aesthetic preferences, circularity analytics, and local data portability.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analytics.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                  {stat.label}
                </span>
                <Icon className="w-4 h-4 text-gray-400 dark:text-zinc-500" />
              </div>
              <div className="text-2xl font-semibold text-gray-900 dark:text-zinc-50 tabular-nums">
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Color DNA */}
        <div className="p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
              Color Distribution
            </h2>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
              Most frequent hues across your wardrobe
            </p>
          </div>

          {topColors.length > 0 ? (
            <div className="space-y-3">
              {topColors.map(([name, count]) => {
                const pct = Math.round((count / Math.max(1, totalItems)) * 100);
                return (
                  <div key={name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-800 dark:text-zinc-200">{name}</span>
                      <span className="text-gray-500 dark:text-zinc-400 tabular-nums">
                        {count} items ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center rounded-lg border border-dashed border-gray-200 dark:border-zinc-800 text-xs text-gray-500">
              Add items to visualize your wardrobe color palette.
            </div>
          )}
        </div>

        {/* Preferences Form */}
        <div className="p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
              Styling Preferences
            </h2>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
              Guides Avataar&apos;s outfit generation and compatibility scoring
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                Style Aesthetic
              </label>
              <input
                type="text"
                value={profile.aesthetic || ''}
                onChange={(e) => setProfile({ ...profile, aesthetic: e.target.value })}
                className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                Comfort & Fabric Priority
              </label>
              <input
                type="text"
                value={profile.comfortPriority || ''}
                onChange={(e) => setProfile({ ...profile, comfortPriority: e.target.value })}
                className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              {savedNotice ? (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved</span>
                </span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="h-8 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
              >
                Save Preferences
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Data Portability & Workspace State */}
      <div className="p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
            Data Portability & Workspace State
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            Export or restore your wardrobe JSON, load sample data, or clear your closet to test empty onboarding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-200 inline-flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <label className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800 text-xs font-medium text-gray-700 dark:text-zinc-200 inline-flex items-center gap-1.5 cursor-pointer transition">
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
            <input type="file" accept=".json" className="hidden" onChange={handleImportFile} />
          </label>

          {onLoadSample && (
            <button
              onClick={onLoadSample}
              className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800 text-xs font-medium text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1.5 transition"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Load Sample Wardrobe</span>
            </button>
          )}

          {onClearWardrobe && (
            <button
              onClick={() => {
                if (window.confirm('Clear all items from the wardrobe?')) onClearWardrobe();
              }}
              className="h-8 px-3 rounded-lg border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-xs font-medium text-rose-700 dark:text-rose-400 inline-flex items-center gap-1.5 transition ml-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Empty Wardrobe</span>
            </button>
          )}
        </div>

        {importStatus && (
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{importStatus}</p>
        )}
      </div>
    </div>
  );
}
