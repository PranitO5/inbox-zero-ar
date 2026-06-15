// ─── Master Data — AR Morning Briefing ───────────────────────────────────────
// Single source of truth for all three screens.

export const NEEDS_DECISION = [
  {
    id: 'INV-2891',
    company: 'Meridian Logistics Group',
    amount: '$12,400',
    daysOverdue: 47,
    reasoning:
      'Dispute resolution rejected by legal team Oct 12. Standard resolution window has closed — manual decision required before account can advance to next stage.',
    action: 'Resolve Dispute',
    screen: 'escalation',
    detail: {
      primaryContact: 'David Chen, CFO',
      accountManager: 'Lisa Park',
      tenure: '2.5 years',
      lifetimeValue: '$87,400',
      healthScore: 'Deteriorating',
      flags: ['Active dispute on file', 'Legal review concluded', 'No prior escalations'],
      aiSummary:
        'Dispute rejected after legal review — original invoice upheld in full. Client has not responded since the Oct 20 notification. Account is in a decision window: settle, escalate, or extend.',
      history: [
        { date: 'Sep 1',  label: 'Invoice issued',              status: 'done',    note: '$12,400 · Net 30 terms' },
        { date: 'Oct 1',  label: 'Payment due — no response',   status: 'missed',  note: 'No reply to first reminder email' },
        { date: 'Oct 8',  label: 'Dispute filed by client',     status: 'neutral', note: 'Line item discrepancy on freight charges' },
        { date: 'Oct 12', label: 'Legal review concluded',      status: 'done',    note: 'Dispute rejected — original invoice upheld' },
        { date: 'Oct 20', label: 'Decision window opened',      status: 'missed',  note: 'Client notified; no response to date' },
      ],
      decisionPaths: [
        {
          id: 'settle',
          label: 'Accept Partial Settlement',
          description: 'Offer a 5% reduction ($11,780) in exchange for immediate payment. Preserves the relationship; resolves in 1–3 days.',
          consequence: 'Write-off: $620',
          tone: 'amber',
        },
        {
          id: 'extension',
          label: 'Grant 15-Day Extension',
          description: 'Issue a final notice with intent to escalate. Gives the client one last formal window to respond before action.',
          consequence: 'Delays resolution to Nov 8',
          tone: 'blue',
        },
        {
          id: 'collections',
          label: 'Send to Collections',
          description: 'Hand account to an external agency. Relationship unlikely to be preserved. Full recovery attempt at higher cost.',
          consequence: 'Agency fee: ~20%',
          tone: 'stone',
        },
      ],
    },
  },
  {
    id: 'INV-3104',
    company: 'Westbrook Capital LLC',
    amount: '$8,750',
    daysOverdue: 31,
    reasoning:
      'CFO Sarah Kim requested direct executive contact. Account shows clean 3-year history — relationship-first approach recommended before any escalation.',
    action: 'Review Case',
    screen: 'escalation',
    detail: {
      primaryContact: 'Sarah Kim, CFO',
      accountManager: 'Marcus Webb',
      tenure: '3 years',
      lifetimeValue: '$142,000',
      healthScore: 'Stable',
      flags: ['Executive contact requested', 'Clean 3-year payment history', 'High-value relationship'],
      aiSummary:
        'CFO personally reached out citing internal restructuring as the cause of delay. Clean 3-year history with $142K LTV suggests this is an anomaly. Recommend direct executive engagement before any formal escalation.',
      history: [
        { date: 'May 14', label: 'Invoice issued',                    status: 'done',    note: '$8,750 · Net 30 terms' },
        { date: 'Jun 14', label: 'Payment due — no payment received', status: 'missed',  note: 'First auto-reminder sent' },
        { date: 'Jun 20', label: 'Second reminder sent',              status: 'neutral', note: 'Auto-delivered via email' },
        { date: 'Jun 27', label: 'CFO Sarah Kim contacts team',       status: 'done',    note: 'Requested executive outreach; cited internal restructuring' },
        { date: 'Jul 15', label: 'Awaiting follow-up',                status: 'pending', note: 'No further contact from client' },
      ],
      decisionPaths: [
        {
          id: 'call',
          label: 'Schedule Executive Call',
          description: 'Arrange a direct conversation with Sarah Kim. Low friction, high trust — likely to resolve quickly given the account history.',
          consequence: 'Estimated resolution: 3–5 days',
          tone: 'blue',
        },
        {
          id: 'plan',
          label: 'Offer Payment Plan',
          description: 'Send a formal 2-month installment proposal. Allows the client to manage cash flow while maintaining good standing.',
          consequence: 'Full recovery over 60 days',
          tone: 'amber',
        },
        {
          id: 'notice',
          label: 'Send Formal Notice',
          description: 'Issue a formal overdue notice with a 10-day deadline. Preserves legal standing if escalation becomes necessary.',
          consequence: 'May strain the relationship',
          tone: 'stone',
        },
      ],
    },
  },
  {
    id: 'INV-2977',
    company: 'Harbor Point Industries',
    amount: '$34,200',
    daysOverdue: 62,
    reasoning:
      'Four broken payment promises on file. Full dunning cycle exhausted with no response. Account may qualify for external collections handoff — your call.',
    action: 'Escalate Account',
    screen: 'escalation',
    detail: {
      primaryContact: 'Robert Hastings, Controller',
      accountManager: 'Lisa Park',
      tenure: '4 years',
      lifetimeValue: '$218,500',
      healthScore: 'At Risk',
      flags: ['4 broken payment promises', 'Full dunning cycle complete', 'No response in 3 weeks', 'Legal review eligible'],
      aiSummary:
        'Four consecutive broken payment promises with no communication in over three weeks. Full dunning cycle exhausted. Despite strong LTV ($218K over 4 years), continued non-response suggests the account requires external intervention. This decision is yours.',
      history: [
        { date: 'Apr 2',  label: 'Invoice issued',                 status: 'done',   note: '$34,200 · Net 30 terms' },
        { date: 'May 2',  label: 'Payment due — missed',           status: 'missed', note: 'Promise made: "payment by May 10"' },
        { date: 'May 12', label: 'First promise broken',           status: 'missed', note: 'No payment; new promise: "by May 28"' },
        { date: 'May 30', label: 'Second promise broken',          status: 'missed', note: 'No payment; new promise: "early June"' },
        { date: 'Jun 6',  label: 'Third promise broken',           status: 'missed', note: 'No response to follow-up call or email' },
        { date: 'Jun 10', label: 'Final dunning notice sent',      status: 'neutral', note: 'Formal notice with 7-day response window' },
        { date: 'Jun 14', label: 'Window closed — no response',   status: 'missed', note: 'All standard channels exhausted' },
      ],
      decisionPaths: [
        {
          id: 'legal',
          label: 'Refer to Legal',
          description: 'Initiate formal legal review for collections proceedings. Appropriate given the scale and the pattern of non-payment.',
          consequence: 'Legal costs apply; relationship at risk',
          tone: 'amber',
        },
        {
          id: 'final',
          label: 'One Final Outreach',
          description: 'Place a direct call before escalating. Low probability of success, but zero additional cost if it works.',
          consequence: 'Delays escalation by 2–3 days',
          tone: 'blue',
        },
        {
          id: 'agency',
          label: 'Hand to Collections Agency',
          description: 'Transfer account to an external agency. Faster resolution path at the cost of an agency fee.',
          consequence: 'Agency fee: ~18–22% (~$6,156–$7,524)',
          tone: 'stone',
        },
      ],
    },
  },
];

export const AI_DRAFTED = [
  {
    id: 'INV-3201',
    company: 'Crestline Partners',
    amount: '$5,600',
    daysOverdue: 19,
    reasoning:
      'First missed payment; strong 2-year history. Drafted a warm reminder with no penalty language — tone calibrated to preserve the relationship.',
    action: 'Approve Draft',
    screen: 'approval',
    detail: {
      primaryContact: 'Angela Torres, AP Manager',
      accountManager: 'Marcus Webb',
      tenure: '2 years',
      lifetimeValue: '$64,200',
      healthScore: 'Good',
      flags: ['First missed payment', 'No disputes on file', 'Reliable payment history'],
      draft: {
        to: 'angela.torres@crestlinepartners.com',
        subject: 'Invoice INV-3201 — Friendly Reminder',
        body: `Hi Angela,

I hope you're doing well. I'm reaching out regarding Invoice INV-3201 for $5,600, which came due on May 26th.

We know how busy things can get — this is just a friendly nudge in case it slipped through. There's no penalty at this stage, and we'd simply like to get this resolved so we can keep things running smoothly.

If you've already sent payment, please disregard this and accept our thanks. If you have any questions or need a copy of the invoice, I'm happy to help right away.

Pay securely here: [Payment Portal Link]

Warm regards,
Rahul Joshi
Senior Collections Agent`,
      },
    },
  },
  {
    id: 'INV-3088',
    company: 'Northgate Supplies Co.',
    amount: '$2,300',
    daysOverdue: 24,
    reasoning:
      'Second notice due. Client mentioned cash flow pressure in March. Drafted follow-up with optional 3-month installment plan enclosed.',
    action: 'Send Draft',
    screen: 'approval',
    detail: {
      primaryContact: 'Kevin Marsh, Finance Director',
      accountManager: 'Lisa Park',
      tenure: '1.5 years',
      lifetimeValue: '$28,900',
      healthScore: 'Watch',
      flags: ['Cash flow pressure noted (Mar)', 'Second notice cycle', 'Relationship-sensitive account'],
      draft: {
        to: 'kmarsh@northgatesupplies.com',
        subject: 'Invoice INV-3088 — Payment Options Available',
        body: `Hi Kevin,

Following up on Invoice INV-3088 for $2,300, now 24 days past due. I remember you mentioned some cash flow pressure earlier this year, and we'd like to make this as easy as possible to resolve.

We're happy to offer a no-interest installment plan if that helps:
  · $800 now
  · $800 on July 15th
  · $700 on August 15th

If you'd prefer to pay in full, the payment portal is always open: [Payment Portal Link]

Let me know what works best and I'll get it set up right away.

Best,
Rahul Joshi
Senior Collections Agent`,
      },
    },
  },
  {
    id: 'INV-3315',
    company: 'Sunrise Tech Solutions',
    amount: '$18,900',
    daysOverdue: 15,
    reasoning:
      'High-value account, first outreach. Drafted a professional courtesy email and prepared a call script timed to their billing cycle.',
    action: 'Approve Draft',
    screen: 'approval',
    detail: {
      primaryContact: 'Michelle Park, VP Finance',
      accountManager: 'Marcus Webb',
      tenure: '3.5 years',
      lifetimeValue: '$312,000',
      healthScore: 'Good',
      flags: ['High-value account', 'First outreach — handle with care', 'Q2 billing cycle mismatch likely'],
      draft: {
        to: 'mpark@sunrisetechsolutions.com',
        subject: 'Invoice INV-3315 — Account Update',
        body: `Hi Michelle,

I hope Q2 is wrapping up well for your team. I'm writing regarding Invoice INV-3315 for $18,900, which came due on May 30th.

Given the size of this invoice and our longstanding relationship, I wanted to reach out personally before any automated reminders go out. If there's a billing cycle timing issue or any questions about the invoice, I'm happy to jump on a quick call to sort it out.

You can reach me directly at [phone] or simply reply to this email.

Payment can also be made through our portal at your convenience: [Payment Portal Link]

Looking forward to hearing from you.

Best regards,
Rahul Joshi
Senior Collections Agent`,
      },
    },
  },
  {
    id: 'INV-2944',
    company: 'Elmwood Group',
    amount: '$7,100',
    daysOverdue: 28,
    reasoning:
      'Noted seasonal cash flow constraint from March conversation. Drafted installment proposal timed to their Q3 cycle start.',
    action: 'Send Draft',
    screen: 'approval',
    detail: {
      primaryContact: 'James Caldwell, CFO',
      accountManager: 'Lisa Park',
      tenure: '5 years',
      lifetimeValue: '$189,400',
      healthScore: 'Good',
      flags: ['Seasonal cash flow pattern', 'Long-tenured account (5 years)', 'Q3 cycle starts Jul 1'],
      draft: {
        to: 'jcaldwell@elmwoodgroup.com',
        subject: 'Invoice INV-2944 — Flexible Arrangement for Q3',
        body: `Hi James,

Following up on Invoice INV-2944 for $7,100, now 28 days overdue. I recall from our March conversation that Q2 tends to be a tighter period ahead of your Q3 cycle.

With that in mind, here's a proposal timed to your schedule:
  · $3,600 by July 1st (Q3 start)
  · $3,500 by August 1st

This keeps the account in good standing and aligns with your natural payment window. If you'd prefer a different structure, just say the word.

Payment portal: [Payment Portal Link]

Thanks as always, James — five years is a long partnership and we want to keep it going.

Warm regards,
Rahul Joshi
Senior Collections Agent`,
      },
    },
  },
];

export const AUTO_HANDLED = [
  { id: 'INV-3402', company: 'Pinecrest Media',       amount: '$1,200', daysOverdue: 8,  note: 'First reminder sent' },
  { id: 'INV-3381', company: 'Blue Ridge Holdings',   amount: '$4,500', daysOverdue: 12, note: 'Promise-to-pay logged · Jun 18' },
  { id: 'INV-3290', company: 'Atlas Distribution',    amount: '$3,800', daysOverdue: 9,  note: 'Payment portal link delivered' },
  { id: 'INV-3455', company: 'Kinsley & Moore',       amount: '$950',   daysOverdue: 5,  note: 'Auto-reminder sent' },
  { id: 'INV-3398', company: 'Vanguard Retail Group', amount: '$6,200', daysOverdue: 11, note: 'Contact info updated · notice resent' },
  { id: 'INV-3341', company: 'Rockford Industrial',   amount: '$2,100', daysOverdue: 7,  note: 'Receipt of notice confirmed' },
  { id: 'INV-3467', company: 'Clearwater Solutions',  amount: '$1,750', daysOverdue: 6,  note: 'Payment link sent via SMS' },
];
