import { useState } from 'react';
import imgApprovalSmall from '../assets/icon-approval-small.svg';
import { ActionButton } from '../components/ActionButton';
import type { RouteScreen } from '../types/app';

type ActionCategory = 'all' | 'approvals' | 'escalated' | 'follow-ups';

type ActionQueueItem = {
  id: string;
  category: Exclude<ActionCategory, 'all'>;
  tag: string;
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
    title: 'WhatsApp thread paused for manager confirmation',
    contact: 'Zainab Bello · +44 7700 900412',
    summary: 'Confirmed Tuesday 14:00 consultation, waiting on custom onboarding checklist.',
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
    <div data-node-id="1:1177">
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-[10px] border border-[#26734c]/30 bg-[#e8f4ed] px-4 py-2.5 text-[13px] font-medium text-[#14532d] shadow-lg"
        >
          ✓ {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#536477]">
        <p className="font-medium uppercase whitespace-pre-wrap">{`${businessName}  /  ACTIONS`}</p>
        <p>{totalOpen} items needing attention</p>
      </div>

      <div className="mt-[18px] flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.35] text-[#062f65] sm:text-[34px]">
            Actions
          </h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Approvals waiting attention, escalated communications, and human follow-ups requested.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `All (${totalOpen})` },
            { id: 'approvals', label: `Approvals waiting (${approvalPending ? 1 : 0})` },
            {
              id: 'escalated',
              label: `Escalated comms (${queueItems.filter((i) => i.category === 'escalated' && !i.resolved).length})`,
            },
            {
              id: 'follow-ups',
              label: `Human follow-ups (${queueItems.filter((i) => i.category === 'follow-ups' && !i.resolved).length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as ActionCategory)}
              className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-[#062f65] text-white'
                  : 'border border-[#dde5ef] bg-white text-[#062f65] hover:bg-[#f0f4f9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Approval Waiting Attention */}
      {showApprovalCard && (
        <div className="mt-[24px]">
          {approvalStatus === 'approved' ? (
            <div className="rounded-[12px] border border-[#d9e2ee] bg-[#f0f4f9] p-[24px]">
              <p className="text-[11px] font-bold text-[#062f65]">APPROVAL COMPLETED · SENT</p>
              <h2 className="mt-1.5 text-[20px] font-medium text-[#062f65]">
                15% annual-plan discount approved for Arc Studio
              </h2>
              <p className="mt-1 text-[14px] text-[#536477]">
                Amara has sent the approved proposal and updated your CRM.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ActionButton
                  label="Back to overview"
                  arrow="→"
                  variant="navy"
                  onClick={() => onNavigate('dashboard-home')}
                />
                <ActionButton
                  label="Replay sample approval"
                  arrow="→"
                  variant="outline"
                  onClick={onReset}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12">
              <div className="flex flex-col gap-[16px] lg:col-span-4">
                <div className="flex flex-col gap-[14px] rounded-[12px] border border-[#d9e2ee] bg-[#f0f4f9] p-[22px]">
                  <div className="flex items-center gap-[12px]">
                    <div className="relative size-[26px] shrink-0">
                      <img alt="" className="size-full" src={imgApprovalSmall} />
                    </div>
                    <p className="text-[12px] font-medium text-[#062f65]">Approval waiting</p>
                  </div>
                  <p className="text-[22px] font-medium leading-[1.35] text-[#062f65]">Arc Studio</p>
                  <p className="text-[14px] text-[#536477]">15% annual discount · Outreach agent</p>
                  <p className="text-[12px] text-[#715000]">
                    {approvalStatus === 'hold' ? '● Kept on hold' : '● Paused before sending'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-[18px] rounded-[12px] border border-[#d9e2ee] bg-white p-[22px] lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#536477]">
                  <p className="text-[10px] font-medium">APPROVAL WAITING ATTENTION</p>
                  <p className="text-[11px]">Outreach agent · 2 min ago</p>
                </div>
                <h2 className="text-[22px] font-medium leading-[1.35] text-[#062f65]">
                  Approve a 15% annual-plan discount?
                </h2>
                <p className="text-[14px] leading-[1.45] text-[#536477]">
                  Arc Studio requested a 15% discount, which exceeds your 10% automatic approval limit.
                </p>
                <div className="rounded-[10px] bg-[#f0f4f9] px-[20px] py-[16px]">
                  <p className="text-[10px] font-medium text-[#536477]">PROPOSED RESPONSE</p>
                  <p className="mt-2 text-[14px] leading-[1.4] text-[#062f65]">
                    “Thanks for confirming. We can offer 15% off your first annual plan. I’ll share the updated proposal and help you book a kickoff.”
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-[12px]">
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

      {/* Escalated Communications & Human Follow-ups */}
      {visibleExtra.length > 0 && (
        <div className="mt-[24px] flex flex-col gap-3">
          {visibleExtra.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#dde5ef] bg-white p-5"
            >
              <div className="max-w-[680px]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      item.category === 'escalated'
                        ? 'bg-[#fef2f2] text-[#991b1b]'
                        : 'bg-[#fff8e5] text-[#aa6028]'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="text-[12px] text-[#536477]">{item.time}</span>
                </div>
                <h3 className="mt-2 text-[16px] font-medium text-[#062f65]">{item.title}</h3>
                <p className="mt-1 text-[13px] text-[#536477]">{item.summary}</p>
                <p className="mt-1.5 text-[12px] font-medium text-[#062f65]">{item.contact}</p>
              </div>

              <div className="flex items-center gap-2.5">
                {item.resolved ? (
                  <span className="rounded-full bg-[#e8f4ed] px-3 py-1 text-[12px] font-medium text-[#26734c]">
                    ✓ Resolved
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate('dashboard-calls')}
                      className="h-[34px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-3.5 text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                    >
                      View call
                    </button>
                    <button
                      type="button"
                      onClick={() => markResolved(item.id, item.title)}
                      className="h-[34px] cursor-pointer rounded-[8px] bg-[#062f65] px-3.5 text-[12px] font-medium text-white hover:opacity-90"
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
