import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { DecisionRow, DraftRow, HandledRow, SectionLabel } from '../components/QueueRows';
import { NEEDS_DECISION, AI_DRAFTED, AUTO_HANDLED } from '../data';

export function QueueScreen({ onNavigate }) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F5F1]">
      <Sidebar activeNav="queue" />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[860px] mx-auto px-10 py-9">

          {/* Morning header */}
          <header className="mb-8">
            <h1
              className="text-[32px] text-stone-800 leading-tight mb-2"
              style={{ fontFamily: "'Lora', Georgia, serif", fontWeight: 500 }}
            >
              Good morning, Rahul.
            </h1>
            <p className="text-[13.5px] text-stone-400 font-light tracking-[0.01em]">
              3 decisions need you today
              <span className="inline-block mx-2 text-stone-200">·</span>
              AI handled 14 items overnight
              <span className="inline-block mx-2 text-stone-200">·</span>
              82% autonomy this week
            </p>
          </header>

          {/* Queue header */}
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="text-[17px] font-semibold text-stone-800">Prioritized Queue</h2>
            <span className="text-[12px] text-stone-400">
              {NEEDS_DECISION.length + AI_DRAFTED.length} items need attention
            </span>
          </div>

          {/* Needs Decision */}
          <section aria-label="Needs your decision" className="mb-6">
            <SectionLabel color="amber" count={NEEDS_DECISION.length}>
              Needs Your Decision
            </SectionLabel>
            <div className="space-y-3">
              {NEEDS_DECISION.map(item => (
                <DecisionRow key={item.id} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </section>

          {/* AI Drafted */}
          <section aria-label="Draft ready for approval" className="mb-8">
            <SectionLabel color="blue" count={AI_DRAFTED.length}>
              Draft Ready — Approve to Send
            </SectionLabel>
            <div className="space-y-3">
              {AI_DRAFTED.map(item => (
                <DraftRow key={item.id} item={item} onNavigate={onNavigate} />
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[#E4DED5]" />
            <span className="text-[11px] text-stone-300 font-medium uppercase tracking-widest whitespace-nowrap">
              Handled Automatically — Review if needed
            </span>
            <div className="flex-1 h-px bg-[#E4DED5]" />
          </div>

          {/* Auto-handled */}
          <section aria-label="Automatically handled" className="bg-[#F2EFE9] rounded-xl px-3 py-2 mb-10">
            {AUTO_HANDLED.map((item, i) => (
              <React.Fragment key={item.id}>
                <HandledRow item={item} />
                {i < AUTO_HANDLED.length - 1 && <div className="mx-4 h-px bg-[#E4DED5]" />}
              </React.Fragment>
            ))}
          </section>

        </div>
      </main>
    </div>
  );
}
