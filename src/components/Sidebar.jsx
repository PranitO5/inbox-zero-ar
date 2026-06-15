import React from 'react';
import { Icons } from '../Icons';

const NAV_ITEMS = [
  { id: 'queue',     label: 'Queue',     Icon: Icons.Queue,     badge: 7 },
  { id: 'analytics', label: 'Analytics', Icon: Icons.Analytics },
  { id: 'clients',   label: 'Clients',   Icon: Icons.Clients },
  { id: 'settings',  label: 'Settings',  Icon: Icons.Settings },
];

export function Sidebar({ activeNav = 'queue', setActiveNav }) {
  return (
    <aside className="w-[220px] flex-shrink-0 bg-white border-r border-[#E8E3DA] flex flex-col h-full select-none">

      {/* Brand */}
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-[30px] h-[30px] bg-stone-900 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icons.Logo />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-[0.1em] leading-none">
              Collections
            </p>
            <p className="text-[13px] font-semibold text-stone-800 leading-snug mt-[3px]">
              Agent Portal
            </p>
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
              onClick={() => setActiveNav?.(id)}
              className={`
                w-full flex items-center gap-3 px-3 py-[9px] rounded-lg
                text-[13px] font-medium transition-all duration-100 text-left group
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

      {/* User */}
      <div className="border-t border-[#EDE8E0] px-4 py-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px] font-semibold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #44403c 0%, #78716c 100%)' }}
          >
            RJ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-stone-800 leading-none truncate">
              Rahul Joshi
            </p>
            <p className="text-[11px] text-stone-400 leading-none mt-[4px] truncate">
              Senior Collections Agent
            </p>
          </div>
          <button className="text-stone-300 hover:text-stone-500 transition-colors flex-shrink-0">
            <Icons.Chevron />
          </button>
        </div>
      </div>
    </aside>
  );
}
