import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { ClientInsight } from '../components/ClientInsight';
import { Icons } from '../Icons';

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

export function ApprovalScreen({ item, onBack }) {
  const { detail } = item;
  const { draft } = detail;
  const [sent, setSent] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F5F1]">
      <Sidebar activeNav="queue" />

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[960px] mx-auto px-10 py-8">

          {/* Back nav */}
          <div className="mb-7">
            <BackButton onBack={onBack} />
          </div>

          {/* Account header card — blue accent */}
          <div className="bg-white rounded-xl border border-[#EAE5DC] border-l-[4px] border-l-blue-300 px-6 py-5 mb-6">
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
                  <span className="text-[15px] font-semibold text-blue-700">{item.amount}</span>
                  <span className="text-[12px] font-medium text-stone-500 bg-stone-50 border border-stone-100 px-[9px] py-[3px] rounded-full">
                    {item.daysOverdue} days overdue
                  </span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-[11px] font-semibold text-blue-600 uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">
                  Draft Ready
                </span>
              </div>
            </div>

            {/* AI reasoning */}
            <div className="flex items-start gap-2 mt-4 pt-4 border-t border-[#EDE8E0]">
              <span className="text-blue-300 mt-[1px] flex-shrink-0"><Icons.Sparkle /></span>
              <p className="text-[13px] text-stone-500 leading-relaxed italic">{item.reasoning}</p>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex gap-6 items-start">

            {/* Left — email draft */}
            <div className="flex-1 min-w-0">
              <div className="bg-white rounded-xl border border-[#EAE5DC] overflow-hidden">

                {/* Draft header */}
                <div className="px-6 py-4 border-b border-[#EDE8E0] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-300"><Icons.Sparkle /></span>
                    <h2 className="text-[13px] font-semibold text-stone-600">AI Draft</h2>
                  </div>
                  <span className="text-[11px] text-stone-400">
                    Reviewed and ready to send
                  </span>
                </div>

                {/* Email meta */}
                <div className="px-6 py-0 border-b border-[#EDE8E0]">
                  <div className="flex items-baseline gap-3 py-3 border-b border-[#F0EBE2]">
                    <span className="text-[11.5px] font-semibold text-stone-300 uppercase tracking-wider w-14 flex-shrink-0">To</span>
                    <span className="text-[13px] text-stone-600 font-medium">{draft.to}</span>
                  </div>
                  <div className="flex items-baseline gap-3 py-3">
                    <span className="text-[11.5px] font-semibold text-stone-300 uppercase tracking-wider w-14 flex-shrink-0">Subject</span>
                    <span className="text-[13px] text-stone-700 font-medium">{draft.subject}</span>
                  </div>
                </div>

                {/* Email body */}
                <div className="px-6 py-5">
                  <pre
                    className="text-[13.5px] text-stone-600 leading-[1.75] whitespace-pre-wrap font-sans"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    {draft.body}
                  </pre>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 border-t border-[#EDE8E0] flex items-center gap-3">
                  {sent ? (
                    <div className="flex items-center gap-2 text-[13px] font-medium text-stone-500">
                      <span className="text-stone-400"><Icons.Check /></span>
                      Draft approved — queued for sending
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => setSent(true)}
                        className="px-5 py-[9px] rounded-lg bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white text-[13px] font-semibold transition-colors duration-150 shadow-sm"
                      >
                        {item.action === 'Send Draft' ? 'Send Now' : 'Approve & Send'}
                      </button>
                      <button className="px-5 py-[9px] rounded-lg bg-white hover:bg-stone-50 text-stone-600 border border-[#DDD8D0] text-[13px] font-medium transition-colors duration-150">
                        Edit Draft
                      </button>
                      <button
                        onClick={onBack}
                        className="ml-auto text-[12.5px] text-stone-400 hover:text-stone-600 transition-colors"
                      >
                        Skip for now
                      </button>
                    </>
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
