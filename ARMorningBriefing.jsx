/**
 * AR Morning Briefing — Screen 1: The Queue
 * Collections Agent Dashboard · B2B Fintech Portfolio
 *
 * Fonts: Lora (heading) + DM Sans (body) via Google Fonts
 * Styling: Tailwind CSS (desktop-first, 1440px+ primary target)
 */

import React, { useState, useEffect } from 'react';

// ─── Font Injection ──────────────────────────────────────────────────────────

function useFonts() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap';
    document.head.appendChild(link);
    return () => {
      try { document.head.removeChild(link); } catch (_) {}
    };
  }, []);
}

// ─── Icons ───────────────────────────────────────────────────────────────────

const Icons = {
  Queue: () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <rect x="1" y="2" width="13" height="2.2" rx="1.1" fill="currentColor" />
      <rect x="1" y="6.4" width="9" height="2.2" rx="1.1" fill="currentColor" opacity=".55" />
      <rect x="1" y="10.8" width="11" height="2.2" rx="1.1" fill="currentColor" opacity=".35" />
    </svg>
  ),
  Analytics: () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <rect x="1" y="9" width="3" height="5" rx="1" fill="currentColor" opacity=".35" />
      <rect x="6" y="5.5" width="3" height="8.5" rx="1" fill="currentColor" opacity=".55" />
      <rect x="11" y="1" width="3" height="13" rx="1" fill="currentColor" />
    </svg>
  ),
  Clients: () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <circle cx="5.5" cy="4.5" r="2.8" fill="currentColor" opacity=".5" />
      <circle cx="10.5" cy="4.5" r="2.2" fill="currentColor" opacity=".3" />
      <path d="M1 14c0-2.8 2-4.5 4.5-4.5S10 11.2 10 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
      <path d="M12 14c0-1.8-1-3.2-2.5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".35" />
    </svg>
  ),
  Settings: () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <circle cx="7.5" cy="7.5" r="2.3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7.5 1v1.8M7.5 12.2V14M1 7.5h1.8M12.2 7.5H14M3.11 3.11l1.27 1.27M10.62 10.62l1.27 1.27M3.11 11.89l1.27-1.27M10.62 4.38l1.27-1.27"
        stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
    </svg>
  ),
  Sparkle: () => (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
      <path d="M5.5 1L6.6 4.4L10 5.5L6.6 6.6L5.5 10L4.4 6.6L1 5.5L4.4 4.4L5.5 1Z" fill="currentColor" />
    </svg>
  ),
  Check: () => (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
      <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1.2" opacity=".3" />
      <path d="M4.5 7.5l2.2 2.2 3.8-3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity=".6" />
    </svg>
  ),
  Chevron: () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

// ─── Data ─────────────────────────────────────────────────────────────────────

/** Rows that need Rahul's explicit decision — amber treatment */
const NEEDS_DECISION = [
  {
    id: 'INV-2891',
    company: 'Meridian Logistics Group',
    amount: '$12,400',
    daysOverdue: 47,
    reasoning:
      'Dispute rejected by legal after review — Oct 12 resolution window has closed. Manual decision required before account can advance to next stage.',
    action: 'Resolve Dispute',
  },
  {
    id: 'INV-3104',
    company: 'Westbrook Capital LLC',
    amount: '$8,750',
    daysOverdue: 31,
    reasoning:
      'CFO Sarah Kim requested direct executive contact. Account shows clean 3-year history — relationship-first approach recommended before any escalation.',
    action: 'Review Case',
  },
  {
    id: 'INV-2977',
    company: 'Harbor Point Industries',
    amount: '$34,200',
    daysOverdue: 62,
    reasoning:
      'Four broken payment promises on file. Full dunning cycle exhausted with no response. Account may qualify for external collections handoff — your call.',
    action: 'Escalate Account',
  },
];

/** Rows where AI drafted a response waiting for Rahul's approval — blue treatment */
const AI_DRAFTED = [
  {
    id: 'INV-3201',
    company: 'Crestline Partners',
    amount: '$5,600',
    daysOverdue: 19,
    reasoning:
      'First missed payment; strong 2-year history. Drafted a warm reminder with no penalty language — tone calibrated to preserve the relationship.',
    action: 'Approve Draft',
  },
  {
    id: 'INV-3088',
    company: 'Northgate Supplies Co.',
    amount: '$2,300',
    daysOverdue: 24,
    reasoning:
      'Second notice due. Client mentioned cash flow pressure in March. Drafted follow-up with optional 3-month installment plan enclosed.',
    action: 'Send Draft',
  },
  {
    id: 'INV-3315',
    company: 'Sunrise Tech Solutions',
    amount: '$18,900',
    daysOverdue: 15,
    reasoning:
      'High-value account, first outreach. Drafted a professional courtesy email and prepared a call script timed to their billing cycle.',
    action: 'Approve Draft',
  },
  {
    id: 'INV-2944',
    company: 'Elmwood Group',
    amount: '$7,100',
    daysOverdue: 28,
    reasoning:
      'Seasonal cash flow constraint noted in Mar call. Drafted installment proposal timed to their Q3 cycle start — lower friction to accept.',
    action: 'Send Draft',
  },
];

/** Items AI resolved autonomously overnight — quiet treatment */
const AUTO_HANDLED = [
  { id: 'INV-3402', company: 'Pinecrest Media',       amount: '$1,200', daysOverdue: 8,  note: 'First reminder sent' },
  { id: 'INV-3381', company: 'Blue Ridge Holdings',   amount: '$4,500', daysOverdue: 12, note: 'Promise-to-pay logged · Jun 18' },
  { id: 'INV-3290', company: 'Atlas Distribution',    amount: '$3,800', daysOverdue: 9,  note: 'Payment portal link delivered' },
  { id: 'INV-3455', company: 'Kinsley & Moore',       amount: '$950',   daysOverdue: 5,  note: 'Auto-reminder sent' },
  { id: 'INV-3398', company: 'Vanguard Retail Group', amount: '$6,200', daysOverdue: 11, note: 'Contact info updated · notice resent' },
  { id: 'INV-3341', company: 'Rockford Industrial',   amount: '$2,100', daysOverdue: 7,  note: 'Receipt of notice confirmed' },
  { id: 'INV-3467', company: 'Clearwater Solutions',  amount: '$1,750', daysOverdue: 6,  note: 'Payment link sent via SMS' },
];

const NAV_ITEMS = [
  { id: 'queue',     label: 'Queue',     Icon: Icons.Queue,     badge: 7 },
  { id: 'analytics', label: 'Analytics', Icon: Icons.Analytics },
  { id: 'clients',   label: 'Clients',   Icon: Icons.Clients },
  { id: 'settings',  label: 'Settings',  Icon: Icons.Settings },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ activeNav, setActiveNav }) {
  return (
    <aside className="w-[220px] flex-shrink-0 bg-white border-r border-[#E8E3DA] flex flex-col h-full select-none">

      {/* Brand mark */}
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-[30px] h-[30px] bg-stone-900 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".9" />
              <rect x="8" y="1.5" width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
              <rect x="1.5" y="8" width="4.5" height="4.5" rx="1" fill="white" opacity=".55" />
              <rect x="8" y="8" width="4.5" height="4.5" rx="1" fill="white" opacity=".3" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-[0.1em] leading-none">Collections</p>
            <p className="text-[13px] font-semibold text-stone-800 leading-snug mt-[3px]">Agent Portal</p>
          </div>
        </div>
      </div>

      <div className="mx-5 h-px bg-[#EDE8E0]" />

      {/* Navigation */}
      <nav className="flex-1 px-3 pt-3 space-y-[2px]" aria-label="Main navigation">
        {NAV_ITEMS.map(({ id, label, Icon, badge }) => {
          const active = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={`
                w-full flex items-center gap-3 px-3 py-[9px] rounded-lg text-[13px] font-medium
                transition-all duration-100 text-left group
                ${active
                  ? 'bg-amber-50 text-amber-900'
                  : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50/80'}
              `}
            >
              <span className={`flex-shrink-0 transition-colors ${active ? 'text-amber-600' : 'text-stone-350 group-hover:text-stone-500'}`}>
                <Icon />
              </span>
              <span className="flex-1 leading-none">{label}</span>
              {badge != null && (
                <span className={`
                  text-[11px] font-semibold px-[7px] py-[2px] rounded-full
                  ${active ? 'bg-amber-200/70 text-amber-800' : 'bg-stone-100 text-stone-400'}
                `}>
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User profile */}
      <div className="border-t border-[#EDE8E0] px-4 py-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px] font-semibold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #44403c 0%, #78716c 100%)' }}
          >
            RJ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-stone-800 leading-none truncate">Rahul Joshi</p>
            <p className="text-[11px] text-stone-400 leading-none mt-[4px] truncate">Senior Collections Agent</p>
          </div>
          <button className="text-stone-300 hover:text-stone-500 transition-colors flex-shrink-0">
            <Icons.Chevron />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ─── Queue Row — Needs Decision (Amber) ───────────────────────────────────────

/**
 * @param {{ item: typeof NEEDS_DECISION[0] }} props
 */
export function DecisionRow({ item }) {
  return (
    <article
      className="
        bg-white rounded-xl border border-[#EAE5DC] border-l-[4px] border-l-amber-400
        px-5 py-[14px] flex items-center gap-5
        hover:shadow-[0_2px_12px_-2px_rgba(0,0,0,0.08)] transition-shadow duration-200
        group
      "
    >
      {/* Left: company info + reasoning */}
      <div className="flex-1 min-w-0">

        {/* Row 1: company + ID */}
        <div className="flex items-baseline gap-2 mb-[6px]">
          <h3 className="text-[14px] font-semibold text-stone-800 leading-none">
            {item.company}
          </h3>
          <span className="text-[11px] text-stone-400 font-mono tracking-wide">
            {item.id}
          </span>
        </div>

        {/* Row 2: amount + days overdue */}
        <div className="flex items-center gap-2.5 mb-[10px]">
          <span className="text-[13px] font-semibold text-stone-700">
            {item.amount}
          </span>
          <span
            className="
              text-[11.5px] font-medium text-amber-700
              bg-amber-50 border border-amber-100
              px-[8px] py-[2px] rounded-full
            "
          >
            {item.daysOverdue}d overdue
          </span>
        </div>

        {/* Row 3: AI reasoning */}
        <div className="flex items-start gap-[6px]">
          <span className="text-amber-300 mt-[1px] flex-shrink-0">
            <Icons.Sparkle />
          </span>
          <p className="text-[12.5px] text-stone-400 leading-[1.55] italic">
            {item.reasoning}
          </p>
        </div>
      </div>

      {/* Right: action button */}
      <div className="flex-shrink-0">
        <button
          className="
            px-[16px] py-[8px] rounded-lg
            bg-amber-700 hover:bg-amber-800 active:bg-amber-900
            text-white text-[12.5px] font-semibold
            transition-colors duration-150
            whitespace-nowrap shadow-sm
          "
        >
          {item.action}
        </button>
      </div>
    </article>
  );
}

// ─── Queue Row — AI Drafted (Blue) ────────────────────────────────────────────

/**
 * @param {{ item: typeof AI_DRAFTED[0] }} props
 */
export function DraftRow({ item }) {
  return (
    <article
      className="
        bg-white rounded-xl border border-[#EAE5DC] border-l-[4px] border-l-blue-300
        px-5 py-[14px] flex items-center gap-5
        hover:shadow-[0_2px_12px_-2px_rgba(0,0,0,0.08)] transition-shadow duration-200
        group
      "
    >
      <div className="flex-1 min-w-0">

        <div className="flex items-baseline gap-2 mb-[6px]">
          <h3 className="text-[14px] font-semibold text-stone-800 leading-none">
            {item.company}
          </h3>
          <span className="text-[11px] text-stone-400 font-mono tracking-wide">
            {item.id}
          </span>
        </div>

        <div className="flex items-center gap-2.5 mb-[10px]">
          <span className="text-[13px] font-semibold text-stone-700">
            {item.amount}
          </span>
          <span
            className="
              text-[11.5px] font-medium text-stone-500
              bg-stone-50 border border-stone-100
              px-[8px] py-[2px] rounded-full
            "
          >
            {item.daysOverdue}d overdue
          </span>
        </div>

        <div className="flex items-start gap-[6px]">
          <span className="text-blue-300 mt-[1px] flex-shrink-0">
            <Icons.Sparkle />
          </span>
          <p className="text-[12.5px] text-stone-400 leading-[1.55] italic">
            {item.reasoning}
          </p>
        </div>
      </div>

      <div className="flex-shrink-0">
        <button
          className="
            px-[16px] py-[8px] rounded-lg
            bg-white hover:bg-blue-50 active:bg-blue-100
            text-blue-700 border border-blue-200 hover:border-blue-300
            text-[12.5px] font-semibold
            transition-colors duration-150
            whitespace-nowrap
          "
        >
          {item.action}
        </button>
      </div>
    </article>
  );
}

// ─── Queue Row — Auto-Handled (Quiet) ─────────────────────────────────────────

/**
 * @param {{ item: typeof AUTO_HANDLED[0] }} props
 */
export function HandledRow({ item }) {
  return (
    <div
      className="
        flex items-center gap-4 px-4 py-[10px] rounded-lg
        hover:bg-white/60 transition-colors duration-100
        border-l-[3px] border-l-stone-200
      "
    >
      {/* Check indicator */}
      <span className="text-stone-300 flex-shrink-0">
        <Icons.Check />
      </span>

      {/* Company + ID */}
      <div className="flex items-baseline gap-1.5 flex-1 min-w-0">
        <span className="text-[12.5px] font-medium text-stone-500 truncate">
          {item.company}
        </span>
        <span className="text-[11px] text-stone-300 font-mono flex-shrink-0">
          {item.id}
        </span>
      </div>

      {/* Amount */}
      <span className="text-[12px] font-medium text-stone-400 flex-shrink-0 tabular-nums">
        {item.amount}
      </span>

      {/* Days overdue */}
      <span className="text-[11.5px] text-stone-300 flex-shrink-0 w-16 text-right tabular-nums">
        {item.daysOverdue}d
      </span>

      {/* Action note */}
      <span className="text-[11.5px] text-stone-350 flex-shrink-0 w-52 text-right">
        {item.note}
      </span>
    </div>
  );
}

// ─── Section Header ────────────────────────────────────────────────────────────

function SectionLabel({ color, children, count }) {
  const colorMap = {
    amber: 'bg-amber-100 text-amber-700',
    blue:  'bg-blue-100 text-blue-700',
    stone: 'bg-stone-100 text-stone-500',
  };
  return (
    <div className="flex items-center gap-3 mb-3">
      <h2 className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.1em]">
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

// ─── Main Content Area ─────────────────────────────────────────────────────────

function MainContent() {
  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-[860px] mx-auto px-10 py-9">

        {/* ── Morning header ── */}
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

        {/* ── Queue header ── */}
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-[17px] font-semibold text-stone-800">
            Prioritized Queue
          </h2>
          <span className="text-[12px] text-stone-400">
            {NEEDS_DECISION.length + AI_DRAFTED.length} items need attention
          </span>
        </div>

        {/* ── Needs Decision ── */}
        <section aria-label="Needs your decision" className="mb-6">
          <SectionLabel color="amber" count={NEEDS_DECISION.length}>
            Needs Your Decision
          </SectionLabel>
          <div className="space-y-3">
            {NEEDS_DECISION.map(item => (
              <DecisionRow key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* ── AI Drafted ── */}
        <section aria-label="AI draft ready for approval" className="mb-8">
          <SectionLabel color="blue" count={AI_DRAFTED.length}>
            Draft Ready — Approve to Send
          </SectionLabel>
          <div className="space-y-3">
            {AI_DRAFTED.map(item => (
              <DraftRow key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* ── Divider ── */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-[#E4DED5]" />
          <span className="text-[11px] text-stone-300 font-medium uppercase tracking-widest whitespace-nowrap">
            Handled Automatically — Review if needed
          </span>
          <div className="flex-1 h-px bg-[#E4DED5]" />
        </div>

        {/* ── Auto-Handled ── */}
        <section
          aria-label="Automatically handled"
          className="bg-[#F2EFE9] rounded-xl px-3 py-2 mb-10"
        >
          {AUTO_HANDLED.map((item, i) => (
            <React.Fragment key={item.id}>
              <HandledRow item={item} />
              {i < AUTO_HANDLED.length - 1 && (
                <div className="mx-4 h-px bg-[#E4DED5]" />
              )}
            </React.Fragment>
          ))}
        </section>

      </div>
    </main>
  );
}

// ─── Root Component ───────────────────────────────────────────────────────────

/**
 * AR Morning Briefing — Screen 1 (The Queue)
 *
 * Shared design tokens for Screens 2 (Approval Detail) and 3 (High-Priority Case):
 *   - DecisionRow, DraftRow, HandledRow → shared row components
 *   - SectionLabel                      → shared section header
 *   - Sidebar                           → shared nav shell
 */
export default function ARMorningBriefing() {
  useFonts();
  const [activeNav, setActiveNav] = useState('queue');

  return (
    <div
      className="flex h-screen overflow-hidden bg-[#F7F5F1] text-stone-900"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />
      <MainContent />
    </div>
  );
}
