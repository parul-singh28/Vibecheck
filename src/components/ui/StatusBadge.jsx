import React from 'react';
import { AVAILABILITY_STATUS } from '../../constants/wardrobeConstants';

export function StatusBadge({ status = 'available', customLabel, className = '' }) {
  const cfg = AVAILABILITY_STATUS[status] || AVAILABILITY_STATUS.available;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border ${cfg.badgeClass} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dotClass}`} />
      <span>{customLabel || cfg.label}</span>
    </span>
  );
}

export function PillBadge({ children, variant = 'neutral', className = '' }) {
  const variants = {
    neutral: 'bg-gray-500/10 text-gray-700 dark:text-zinc-300 border-gray-500/20',
    accent: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
    danger: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20',
    info: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${variants[variant] || variants.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
