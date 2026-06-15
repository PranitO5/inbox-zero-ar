import React from 'react';

const healthColors = {
  'Good':         'text-stone-600 bg-stone-100',
  'Stable':       'text-stone-600 bg-stone-100',
  'Watch':        'text-amber-700 bg-amber-50',
  'Deteriorating':'text-amber-800 bg-amber-50',
  'At Risk':      'text-amber-800 bg-amber-100',
};

function Row({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-[9px] border-b border-[#EDE8E0] last:border-0">
      <span className="text-[12px] text-stone-400 flex-shrink-0">{label}</span>
      <span className="text-[12.5px] font-medium text-stone-700 text-right">{value}</span>
    </div>
  );
}

export function ClientInsight({ detail }) {
  const { primaryContact, accountManager, tenure, lifetimeValue, healthScore, flags } = detail;
  const healthStyle = healthColors[healthScore] ?? 'text-stone-600 bg-stone-100';

  return (
    <div className="bg-white rounded-xl border border-[#EAE5DC] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#EDE8E0]">
        <h3 className="text-[12px] font-semibold text-stone-400 uppercase tracking-[0.09em]">
          Client Insight
        </h3>
      </div>

      {/* Data rows */}
      <div className="px-5 py-1">
        <Row label="Relationship tenure" value={tenure} />
        <Row label="Lifetime value"      value={lifetimeValue} />
        <Row label="Primary contact"     value={primaryContact} />
        <Row label="Account manager"     value={accountManager} />
        <div className="flex items-baseline justify-between gap-3 py-[9px]">
          <span className="text-[12px] text-stone-400 flex-shrink-0">Account health</span>
          <span className={`text-[11.5px] font-semibold px-2 py-[2px] rounded-full ${healthStyle}`}>
            {healthScore}
          </span>
        </div>
      </div>

      {/* Flags */}
      {flags?.length > 0 && (
        <div className="px-5 pb-4 pt-1 border-t border-[#EDE8E0]">
          <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-[0.09em] mb-2.5">
            Notes & flags
          </p>
          <ul className="space-y-[6px]">
            {flags.map((flag, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-[5px] w-[5px] h-[5px] rounded-full bg-stone-300 flex-shrink-0" />
                <span className="text-[12px] text-stone-500 leading-snug">{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
