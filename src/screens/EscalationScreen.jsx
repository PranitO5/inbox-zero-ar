import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { ClientInsight } from '../components/ClientInsight';
import { Icons } from '../Icons';

// ─── Back button ──────────────────────────────────────────────────────────────

function BackButton({ onBack }) {
  return (
    <button
      onClick={onBack}
      className="flex items-center gap-2 text-[13px] font-medium text-stone-400 hover:text-stone-700 transition-colors duration-150 group"
    >
      <span className="group-hover:-translate-x-0.5 transition-transform duration-150">
        <Icons.ArrowLeft />
      </span>
      Back to Queue
    </button>
  );
}

// ─── Promise / contact history timeline ──────────────────────────────────────

const TimelineDot = ({ status }) => {
  if (status === 'done') {
    return (
      <div className="w-[22px] h-[22px] rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center flex-shrink-0">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 5l2.2 2.2L8 3" stroke="#9ca3af" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }
  if (status === 'missed') {
    return (
      <div className="w-[22px] h-[22px] rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0">
        <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
          <path d="M1.5 4.5h6" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (status === 'neutral') {
    return (
      <div className="w-[22px] h-[22px] rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center flex-shrink-0">
        <div className="w-[6px] h-[6px] rounded-full bg-stone-300" />
      </div>
    );
  }
  // pending
  return (
    <div className="w-[22px] h-[22px] rounded-full border border-dashed border-stone-200 flex items-center justify-center flex-shrink-0">
      <div className="w-[5px] h-[5px] rounded-full bg-stone-200" />
    </div>
  );
};

function Timeline({ events }) {
  return (
    <div className="relative">
      {/* Vertical rule */}
      <div
        className="absolute left-[10px] top-[11px] w-px bg-[#E8E3DA]"
        style={{ height: `calc(100% - 22px)` }}
      />
      <ol className="space-y-0">
        {events.map((event, i) => (
          <li key={i} className="flex gap-4 relative pb-5 last:pb-0">
            <div className="flex-shrink-0 z-10">
              <TimelineDot status={event.status} />
            </div>
            <div className="flex-1 pt-[1px]">
              <div className="flex items-baseline gap-2 mb-[2px]">
                <span
                  className={`text-[13px] font-medium leading-snug ${
                    event.status === 'missed' ? 'text-amber-700' : 'text-stone-700'
                  }`}
                >
                  {event.label}
                </span>
                <span className="text-[11px] text-stone-300 flex-shrink-0">{event.date}</span>
              </div>
              <p className="text-[12px] text-stone-400 leading-snug">{event.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ─── Decision path card ───────────────────────────────────────────────────────

const pathStyles = {
  amber: {
    border: 'border-amber-200 hover:border-amber-300',
    badge:  'bg-amber-50 text-amber-700',
    button: 'bg-amber-700 hover:bg-amber-800 text-white shadow-sm',
  },
  blue: {
    border: 'border-blue-200 hover:border-blue-300',
    badge:  'bg-blue-50 text-blue-700',
    button: 'bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 hover:border-blue-300',
  },
  stone: {
    border: 'border-[#DDD8D0] hover:border-stone-300',
    badge:  'bg-stone-100 text-stone-500',
    button: 'bg-white hover:bg-stone-50 text-stone-600 border border-[#DDD8D0]',
  },
};

function DecisionPath({ path, onChoose, chosen }) {
  const styles = pathStyles[path.tone] ?? pathStyles.stone;
  const isChosen = chosen === path.id;

  return (
    <div
      className={`
        bg-white rounded-xl border px-4 py-4 transition-all duration-150
        ${isChosen ? 'border-stone-300 ring-1 ring-stone-200' : styles.border}
      `}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="text-[13px] font-semibold text-stone-800 leading-snug">{path.label}</h4>
      </div>
      <p className="text-[12.5px] text-stone-500 leading-relaxed mb-3">{path.description}</p>
      <div className="flex items-center justify-between gap-3">
        <span className={`text-[11px] font-medium px-2 py-[3px] rounded-full ${styles.badge}`}>
          {path.consequence}
        </span>
        {isChosen ? (
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-stone-400">
            <Icons.Check />
            Selected
          </span>
        ) : (
          <button
            onClick={() => onChoose(path.id)}
            className={`text-[12px] font-semibold px-3 py-[5px] rounded-lg transition-colors duration-150 ${styles.button}`}
          >
            Choose
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Main screen ──────────────────────────────────────────────────────────────

export function EscalationScreen({ item, onBack }) {
  const { detail } = item;
  const [chosen, setChosen] = useState(null);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F5F1]">
      <Sidebar activeNav="queue" />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[960px] mx-auto px-10 py-8">

          {/* Back nav */}
          <div className="mb-7">
            <BackButton onBack={onBack} />
          </div>

          {/* Account header card — amber accent */}
          <div className="bg-white rounded-xl border border-[#EAE5DC] border-l-[4px] border-l-amber-400 px-6 py-5 mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2.5 mb-[6px]">
                  <h1
                    className="text-[22px] font-semibold text-stone-800"
                    style={{ fontFamily: "'Lora', Georgia, serif" }}
                  >
                    {item.company}
                  </h1>
                  <span className="text-[12px] text-stone-400 font-mono">{item.id}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[15px] font-semibold text-amber-800">{item.amount}</span>
                  <span className="text-[12px] font-medium text-amber-700 bg-amber-50 border border-amber-100 px-[9px] py-[3px] rounded-full">
                    {item.daysOverdue} days overdue
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
                  Needs Decision
                </span>
              </div>
            </div>

            {/* AI summary */}
            <div className="flex items-start gap-2 mt-4 pt-4 border-t border-[#EDE8E0]">
              <span className="text-amber-300 mt-[1px] flex-shrink-0"><Icons.Sparkle /></span>
              <p className="text-[13px] text-stone-500 leading-relaxed italic">{detail.aiSummary}</p>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex gap-6 items-start">

            {/* Left — history + decision paths */}
            <div className="flex-1 min-w-0 space-y-5">

              {/* Contact & Payment History */}
              <div className="bg-white rounded-xl border border-[#EAE5DC] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#EDE8E0]">
                  <h2 className="text-[12px] font-semibold text-stone-400 uppercase tracking-[0.09em]">
                    Account History
                  </h2>
                </div>
                <div className="px-6 py-5">
                  <Timeline events={detail.history} />
                </div>
              </div>

              {/* Decision paths */}
              <div className="bg-white rounded-xl border border-[#EAE5DC] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#EDE8E0]">
                  <h2 className="text-[12px] font-semibold text-stone-400 uppercase tracking-[0.09em]">
                    How would you like to proceed?
                  </h2>
                </div>
                <div className="px-6 py-5 space-y-3">
                  {detail.decisionPaths.map(path => (
                    <DecisionPath
                      key={path.id}
                      path={path}
                      onChoose={setChosen}
                      chosen={chosen}
                    />
                  ))}
                  {chosen && (
                    <div className="pt-2 flex items-center gap-3">
                      <button
                        onClick={onBack}
                        className="px-5 py-[9px] rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[13px] font-semibold transition-colors duration-150 shadow-sm"
                      >
                        Confirm & Return to Queue
                      </button>
                      <button
                        onClick={() => setChosen(null)}
                        className="text-[12.5px] text-stone-400 hover:text-stone-600 transition-colors"
                      >
                        Clear selection
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Right — Client Insight */}
            <div className="w-[300px] flex-shrink-0">
              <ClientInsight detail={detail} />
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
