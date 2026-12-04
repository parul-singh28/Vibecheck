import React from 'react';

export function SkeletonBlock({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-gray-200/75 dark:bg-zinc-800/80 ${className}`}
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <SkeletonBlock className="h-6 w-48" />
          <SkeletonBlock className="h-4 w-72" />
        </div>
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-9 w-28 rounded-lg" />
          <SkeletonBlock className="h-9 w-32 rounded-lg" />
        </div>
      </div>

      {/* 4 KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-3"
          >
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-3.5 w-24" />
              <SkeletonBlock className="h-4 w-4 rounded" />
            </div>
            <SkeletonBlock className="h-7 w-20" />
            <SkeletonBlock className="h-3 w-36" />
          </div>
        ))}
      </div>

      {/* Main OOTD & sidebar cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-5 w-40" />
            <SkeletonBlock className="h-6 w-24 rounded-full" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="space-y-2">
                <SkeletonBlock className="aspect-[4/5] w-full rounded-lg" />
                <SkeletonBlock className="h-3.5 w-4/5" />
                <SkeletonBlock className="h-3 w-1/2" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 p-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-4">
          <SkeletonBlock className="h-5 w-32" />
          <SkeletonBlock className="h-20 w-full rounded-lg" />
          <SkeletonBlock className="h-9 w-full rounded-lg" />
          <SkeletonBlock className="h-9 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function WardrobeGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {Array.from({ length: 10 }).map((_, idx) => (
        <div
          key={idx}
          className="p-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] space-y-3"
        >
          <SkeletonBlock className="aspect-[4/5] w-full rounded-lg" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-3 w-16" />
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
