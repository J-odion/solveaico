import { useState } from 'react';
import { motion } from 'motion/react';
import imgApprovalSmall from '../assets/icon-approval-small.svg';
import { ActionButton } from '../components/ActionButton';
import { OrbitGraphic } from '../components/OrbitGraphic';
import type { RouteScreen } from '../types/app';

type ActionCategory = 'all' | 'approvals' | 'escalated' | 'follow-ups';

type ActionQueueItem = {
  id: string;
  category: Exclude<ActionCategory, 'all'>;
  tag: string;
  policyRule: string;
  title: string;
  contact: string;
  summary: string;
  time: string;
  resolved: boolean;
};

type ApprovalsScreenProps = {
  businessName: string;
  approvalStatus: 'pending' | 'approved' | 'hold';
  onApprove: () => void;
  onHold: () => void;
  onReset: () => void;
  onNavigate: (screen: RouteScreen) => void;
};

const EXTRA_ACTIONS: ActionQueueItem[] = [
  {
    id: 'esc-1',
    category: 'escalated',
    tag: 'Escalated communication',
    policyRule: 'Policy · Custom SLA Gate',
    title: 'Billing & enterprise SLA question escalated by Amara',
    contact: 'Kemi Adeyemi · +234 809 555 0118',
    summary: 'Lead asked for custom SLA terms and multi-seat agency pricing during an inbound call.',
    time: '12 min ago',
    resolved: false,
  },
  {
    id: 'fu-1',
    category: 'follow-ups',
    tag: 'Human follow-up requested',
    policyRule: 'Policy · Technical Handoff',
    title: 'Callback requested with a human sales manager',
    contact: 'David Okafor · +234 803 555 0174',
    summary: 'Asked for a human specialist to review CRM integration before signing up.',
    time: '28 min ago',
    resolved: false,
  },
  {
    id: 'fu-2',
    category: 'follow-ups',
    tag: 'Human follow-up requested',
    policyRule: 'Policy · Onboarding Sign-off',
    title: 'WhatsApp thread paused for manager confirmation',
    contact: 'Zainab Bello · +44 7700 900412',
    summary: 'Confirmed Thursday 14:00 consultation, waiting on custom onboarding checklist.',
    time: '1 hr ago',
    resolved: false,
  },
];

export function ApprovalsScreen({
  businessName,
  approvalStatus,
  onApprove,
  onHold,
  onReset,
  onNavigate,
}: ApprovalsScreenProps) {
  const [filter, setFilter] = useState<ActionCategory>('all');
  const [queueItems, setQueueItems] = useState<ActionQueueItem[]>(EXTRA_ACTIONS);
  const [toast, setToast] = useState<string | null>(null);

  const approvalPending = approvalStatus !== 'approved';
  const unresolvedExtra = queueItems.filter((item) => !item.resolved);
  const totalOpen = (approvalPending ? 1 : 0) + unresolvedExtra.length;

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((c) => (c === msg ? null : c)), 2800);
  };

  const markResolved = (id: string, title: string) => {
    setQueueItems((prev) => prev.map((item) => (item.id === id ? { ...item, resolved: true } : item)));
    flash(`Completed: ${title}`);
  };

  const visibleExtra = queueItems.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const showApprovalCard = filter === 'all' || filter === 'approvals';

  return (
    <div className="pb-16" data-node-id="1:1177">
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full border border-emerald-400/40 bg-emerald-50 px-5 py-2.5 text-[13px] font-semibold text-emerald-900 shadow-xl"
        >
          ✓ {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1">
            <span className="size-1.5 animate-pulse rounded-full bg-amber-500" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
              {businessName} · GUARDRAIL DECISION QUEUE
            </span>
          </div>
          <h1 className="font-display mt-2.5 text-[30px] font-bold tracking-tight text-[#041e42] sm:text-[34px]">
            Decision Queue
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            {totalOpen} item{totalOpen === 1 ? '' : 's'} paused by your autonomy guardrails for human review.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `All (${totalOpen})` },
            { id: 'approvals', label: `Approvals (${approvalPending ? 1 : 0})` },
            {
              id: 'escalated',
              label: `Escalated (${queueItems.filter((i) => i.category === 'escalated' && !i.resolved).length})`,
            },
            {
              id: 'follow-ups',
              label: `Follow-ups (${queueItems.filter((i) => i.category === 'follow-ups' && !i.resolved).length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as ActionCategory)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all ${
                filter === tab.id
                  ? 'bg-[#041e42] text-white shadow-sm'
                  : 'ai-glass-card text-[#041e42] hover:border-[#2563eb]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Guardrail Approval */}
      {showApprovalCard && (
        <div className="mt-6">
          {approvalStatus === 'approved' ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="ai-glass-card rounded-[22px] p-6"
            >
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[10.5px] font-bold uppercase text-emerald-700">
                ✓ APPROVAL COMPLETED · DISPATCHED
              </span>
              <h2 className="font-display mt-3 text-[22px] font-bold text-[#041e42]">
                15% annual-plan discount approved for Arc Studio
              </h2>
              <p className="mt-1 text-[14px] text-[#4b5e76]">
                Amara has sent the approved proposal and updated your CRM automatically.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ActionButton label="Back to Amara Desk" arrow="→" variant="navy" onClick={() => onNavigate('dashboard-home')} />
                <ActionButton label="Replay sample approval" arrow="→" variant="outline" onClick={onReset} />
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="ai-obsidian-panel flex flex-col justify-between rounded-[22px] p-6 text-white lg:col-span-4">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="size-10 shrink-0">
                      <OrbitGraphic state="approval" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        POLICY GATE TRIGGERED
                      </p>
                      <p className="text-[12.5px] text-white/80">Rule: Discount &gt; 10%</p>
                    </div>
                  </div>
                  <p className="font-display mt-5 text-[24px] font-bold">Arc Studio</p>
                  <p className="mt-1 text-[13.5px] text-white/75">15% annual discount · Outreach agent</p>
                </div>
                <div className="mt-6 flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1.5 text-[12px] font-semibold text-amber-200">
                  <img alt="" className="size-4 brightness-0 invert" src={imgApprovalSmall} />
                  <span>{approvalStatus === 'hold' ? 'Kept on hold' : 'Paused before sending'}</span>
                </div>
              </div>

              <div className="ai-glass-card flex flex-col justify-between gap-5 rounded-[22px] p-6 lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#5a708c]">
                    <span className="font-bold text-[#2563eb]">AMARA REASONING &amp; DRAFT</span>
                    <span>Outreach agent · 2 min ago</span>
                  </div>
                  <h2 className="font-display mt-2 text-[22px] font-bold text-[#041e42]">
                    Approve a 15% annual-plan discount?
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#4b5e76]">
                    Arc Studio requested a 15% discount, which exceeds your 10% automatic approval limit.
                  </p>
                  <div className="mt-4 rounded-[16px] border border-[#dbe4f0] bg-[#f8fafd] p-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5a708c]">
                      PROPOSED RESPONSE
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.5] text-[#041e42]">
                      “Thanks for confirming. We can offer 15% off your first annual plan. I’ll share the updated proposal and help you book a kickoff.”
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <ActionButton
                    label="Approve & continue"
                    arrow="↗"
                    variant="navy"
                    onClick={() => {
                      onApprove();
                      flash('Approval sent for Arc Studio');
                    }}
                  />
                  <ActionButton label="Keep on hold" arrow="→" variant="outline" onClick={onHold} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Escalated & Follow-up Queue */}
      {visibleExtra.length > 0 && (
        <div className="mt-6 flex flex-col gap-3.5">
          {visibleExtra.map((item) => (
            <div
              key={item.id}
              className="ai-glass-card flex flex-wrap items-center justify-between gap-4 rounded-[20px] p-5 transition-all hover:border-[#2563eb]/35"
            >
              <div className="max-w-[680px]">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
                      item.category === 'escalated'
                        ? 'bg-rose-500/15 text-rose-700'
                        : 'bg-[#2563eb]/12 text-[#1d4ed8]'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="rounded-full border border-[#dbe4f0] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#4b5e76]">
                    {item.policyRule}
                  </span>
                  <span className="font-mono text-[11px] text-[#5a708c]">{item.time}</span>
                </div>
                <h3 className="font-display mt-2 text-[16.5px] font-bold text-[#041e42]">{item.title}</h3>
                <p className="mt-1 text-[13.5px] text-[#4b5e76]">{item.summary}</p>
                <p className="mt-1.5 font-mono text-[12px] font-semibold text-[#041e42]">{item.contact}</p>
              </div>

              <div className="flex items-center gap-2.5">
                {item.resolved ? (
                  <span className="rounded-full bg-emerald-500/15 px-3.5 py-1.5 font-mono text-[11.5px] font-bold text-emerald-700">
                    ✓ Resolved
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate('dashboard-calls')}
                      className="h-[38px] cursor-pointer rounded-[11px] border border-[#dbe4f0] bg-white/80 px-4 text-[12.5px] font-semibold text-[#041e42] hover:bg-white"
                    >
                      Inspect call
                    </button>
                    <button
                      type="button"
                      onClick={() => markResolved(item.id, item.title)}
                      className="h-[38px] cursor-pointer rounded-[11px] bg-[#041e42] px-4 text-[12.5px] font-semibold text-white hover:opacity-90"
                    >
                      Mark handled
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
