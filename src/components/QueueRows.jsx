import React from 'react';
import { Icons } from '../Icons';

// ─── Section label with count badge and rule ──────────────────────────────────

const colorMap = {
  amber: 'bg-amber-100 text-amber-700',
  blue:  'bg-blue-100 text-blue-700',
  stone: 'bg-stone-100 text-stone-500',
};

export function SectionLabel({ color = 'stone', count, children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <h2 className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.1em] whitespace-nowrap">
        {children}
      </h2>
      {count != null && (
        <span className={`text-[11px] font-semibold px-2 py-[2px] rounded-full ${colorMap[color]}`}>
          {count}
        </span>
      )}
      <div className="flex-1 h-px bg-[#EAE5DC]" />
    </div>
  );
}

// ─── Needs Decision row (amber) ───────────────────────────────────────────────

export function DecisionRow({ item, onNavigate }) {
  return (
    <article
      className="
        bg-white rounded-xl border border-[#EAE5DC] border-l-[4px] border-l-amber-400
        px-5 py-[14px] flex items-center gap-5
        hover:shadow-[0_2px_12px_-2px_rgba(0,0,0,0.08)] transition-shadow duration-200
      "
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-[6px]">
          <h3 className="text-[14px] font-semibold text-stone-800 leading-none">{item.company}</h3>
          <span className="text-[11px] text-stone-400 font-mono tracking-wide">{item.id}</span>
        </div>
        <div className="flex items-center gap-2.5 mb-[10px]">
          <span className="text-[13px] font-semibold text-stone-700">{item.amount}</span>
          <span className="text-[11.5px] font-medium text-amber-700 bg-amber-50 border border-amber-100 px-[8px] py-[2px] rounded-full">
            {item.daysOverdue}d overdue
          </span>
        </div>
        <div className="flex items-start gap-[6px]">
          <span className="text-amber-300 mt-[1px] flex-shrink-0"><Icons.Sparkle /></span>
          <p className="text-[12.5px] text-stone-400 leading-[1.55] italic">{item.reasoning}</p>
        </div>
      </div>
      <div className="flex-shrink-0">
        <button
          onClick={() => onNavigate?.(item)}
          className="px-[16px] py-[8px] rounded-lg bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white text-[12.5px] font-semibold transition-colors duration-150 whitespace-nowrap shadow-sm"
        >
          {item.action}
        </button>
      </div>
    </article>
  );
}

// ─── AI Draft row (blue) ──────────────────────────────────────────────────────

export function DraftRow({ item, onNavigate }) {
  return (
    <article
      className="
        bg-white rounded-xl border border-[#EAE5DC] border-l-[4px] border-l-blue-300
        px-5 py-[14px] flex items-center gap-5
        hover:shadow-[0_2px_12px_-2px_rgba(0,0,0,0.08)] transition-shadow duration-200
      "
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-[6px]">
          <h3 className="text-[14px] font-semibold text-stone-800 leading-none">{item.company}</h3>
          <span className="text-[11px] text-stone-400 font-mono tracking-wide">{item.id}</span>
        </div>
        <div className="flex items-center gap-2.5 mb-[10px]">
          <span className="text-[13px] font-semibold text-stone-700">{item.amount}</span>
          <span className="text-[11.5px] font-medium text-stone-500 bg-stone-50 border border-stone-100 px-[8px] py-[2px] rounded-full">
            {item.daysOverdue}d overdue
          </span>
        </div>
        <div className="flex items-start gap-[6px]">
          <span className="text-blue-300 mt-[1px] flex-shrink-0"><Icons.Sparkle /></span>
          <p className="text-[12.5px] text-stone-400 leading-[1.55] italic">{item.reasoning}</p>
        </div>
      </div>
      <div className="flex-shrink-0">
        <button
          onClick={() => onNavigate?.(item)}
          className="px-[16px] py-[8px] rounded-lg bg-white hover:bg-blue-50 active:bg-blue-100 text-blue-700 border border-blue-200 hover:border-blue-300 text-[12.5px] font-semibold transition-colors duration-150 whitespace-nowrap"
        >
          {item.action}
        </button>
      </div>
    </article>
  );
}

// ─── Auto-handled row (quiet) ─────────────────────────────────────────────────

export function HandledRow({ item }) {
  return (
    <div className="flex items-center gap-4 px-4 py-[10px] rounded-lg hover:bg-white/60 transition-colors duration-100 border-l-[3px] border-l-stone-200">
      <span className="text-stone-300 flex-shrink-0"><Icons.Check /></span>
      <div className="flex items-baseline gap-1.5 flex-1 min-w-0">
        <span className="text-[12.5px] font-medium text-stone-500 truncate">{item.company}</span>
        <span className="text-[11px] text-stone-300 font-mono flex-shrink-0">{item.id}</span>
      </div>
      <span className="text-[12px] font-medium text-stone-400 flex-shrink-0 tabular-nums">{item.amount}</span>
      <span className="text-[11.5px] text-stone-300 flex-shrink-0 w-10 text-right tabular-nums">{item.daysOverdue}d</span>
      <span className="text-[11.5px] text-stone-400 flex-shrink-0 w-52 text-right">{item.note}</span>
    </div>
  );
}
