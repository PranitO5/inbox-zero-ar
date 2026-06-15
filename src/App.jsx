import React, { useState, useEffect } from 'react';
import { QueueScreen }      from './screens/QueueScreen';
import { ApprovalScreen }   from './screens/ApprovalScreen';
import { EscalationScreen } from './screens/EscalationScreen';

function useFonts() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Lora:wght@500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (_) {} };
  }, []);
}

/**
 * State-based router for the AR Morning Briefing portfolio.
 *
 * view shape:
 *   { screen: 'queue' }
 *   { screen: 'approval',   item: <AI_DRAFTED entry> }
 *   { screen: 'escalation', item: <NEEDS_DECISION entry> }
 */
export default function App() {
  useFonts();
  const [view, setView] = useState({ screen: 'queue' });

  const navigate = (item) =>
    setView({ screen: item.screen, item });

  const goBack = () =>
    setView({ screen: 'queue' });

  return (
    <div style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {view.screen === 'queue' && (
        <QueueScreen onNavigate={navigate} />
      )}
      {view.screen === 'approval' && (
        <ApprovalScreen item={view.item} onBack={goBack} />
      )}
      {view.screen === 'escalation' && (
        <EscalationScreen item={view.item} onBack={goBack} />
      )}
    </div>
  );
}
