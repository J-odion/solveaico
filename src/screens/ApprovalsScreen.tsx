import { useState } from 'react';
import imgApprovalSmall from '../assets/icon-approval-small.svg';
import { ActionButton } from '../components/ActionButton';
import { useWorkspace } from '../context/WorkspaceContext';
import type { RouteScreen } from '../types/app';

type FilterTab = 'all' | 'pending' | 'resolved';

type ApprovalsScreenProps = {
  businessName: string;
  approvalStatus: 'pending' | 'approved' | 'hold';
  onApprove: () => void;
  onHold: () => void;
  onReset: () => void;
  onNavigate: (screen: RouteScreen) => void;
};

export function ApprovalsScreen({
  businessName,
  onApprove,
  onHold,
  onNavigate,
}: ApprovalsScreenProps) {
  const { approvals, pendingApprovalsCount, resolveApproval, autonomyTier, autonomyLevel } = useWorkspace();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [toast, setToast] = useState<string | null>(null);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((c) => (c === msg ? null : c)), 2800);
  };

  const visibleItems = approvals.filter((item) => {
    if (filter === 'pending') return item.status === 'pending' || item.status === 'hold';
    if (filter === 'resolved') return item.status === 'approved' || item.status === 'manual';
    return true;
  });

  const badgeStyle = (status: string) => {
    if (status === 'approved') {
      return 'border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] text-[var(--amara-auto-text)]';
    }
    if (status === 'manual') {
      return 'border border-[var(--amara-manual-border)] bg-[var(--amara-manual-bg)] text-[var(--amara-manual-text)]';
    }
    return 'border border-[var(--amara-approval-border)] bg-[var(--amara-approval-bg)] text-[var(--amara-approval-text)]';
  };

  const statusLabel = (status: string) => {
    if (status === 'approved') return 'Approved & Executed';
    if (status === 'manual') return 'Manual Takeover';
    if (status === 'hold') return 'On Hold';
    return 'Needs Approval';
  };

  return (
    <div data-node-id="1:1177">
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-[10px] border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] px-4 py-2.5 text-[13px] font-medium text-[var(--amara-auto-text)] shadow-lg"
        >
          ✓ {toast}
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[30px] font-medium leading-[1.3] text-[#062f65]">Approvals</h1>
            <span className="rounded-full bg-[#f0f4f9] px-3 py-1 text-[11.5px] font-semibold text-[#062f65]">
              {autonomyTier} ({autonomyLevel}%)
            </span>
          </div>
          <p className="mt-1 text-[14px] text-[#536477]">
            Human-in-the-loop checkpoints for {businessName}. Approve, hold, or step in manually.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ActionButton
            label="Back to Amara Hub"
            arrow="↗"
            variant="outline"
            onClick={() => onNavigate('dashboard-home')}
          />
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as FilterTab, label: `All (${approvals.length})` },
            { id: 'pending' as FilterTab, label: `Waiting (${pendingApprovalsCount})` },
            {
              id: 'resolved' as FilterTab,
              label: `Resolved (${approvals.filter((a) => a.status === 'approved' || a.status === 'manual').length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                filter === tab.id
                  ? 'bg-[#062f65] text-white'
                  : 'border border-[#dde5ef] bg-white text-[#536477] hover:bg-[#f0f4f9]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('dashboard-settings')}
          className="cursor-pointer text-[12.5px] font-medium text-[#062f65] underline underline-offset-2 hover:opacity-75"
        >
          Adjust autonomy thresholds →
        </button>
      </div>

      {/* Queue */}
      <div className="mt-5 flex flex-col gap-4">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="rounded-[14px] border border-[#dde5ef] bg-white p-5 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <img alt="" className="size-[18px]" src={imgApprovalSmall} />
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle(item.status)}`}>
                  {statusLabel(item.status)}
                </span>
                <span className="rounded-full bg-[#f0f4f9] px-2.5 py-0.5 text-[11px] font-medium text-[#536477]">
                  {item.channel}
                </span>
                <span className="text-[12px] text-[#536477]">{item.confidence}</span>
              </div>
              <span className="text-[12px] text-[#536477]">{item.requestedAt}</span>
            </div>

            <h2 className="mt-3 text-[17px] font-medium text-[#062f65]">
              {item.title} — {item.contactName}
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#536477]">{item.summary}</p>
            <div className="mt-3 rounded-[10px] bg-[#f0f4f9] px-3.5 py-2.5 text-[12.5px] text-[#062f65]">
              <span className="font-semibold">Proposed action:</span> {item.proposedAction}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {item.status !== 'approved' && (
                <ActionButton
                  label="Approve & Execute"
                  arrow="→"
                  variant="navy"
                  onClick={() => {
                    resolveApproval(item.id, 'approved');
                    onApprove();
                    flash(`Approved: ${item.contactName}`);
                  }}
                />
              )}
              {item.status !== 'manual' && (
                <ActionButton
                  label="Take over manually"
                  arrow="↗"
                  variant="outline"
                  onClick={() => {
                    resolveApproval(item.id, 'manual');
                    flash(`Switched ${item.contactName} to manual handling`);
                  }}
                />
              )}
              {item.status === 'pending' && (
                <button
                  type="button"
                  onClick={() => {
                    resolveApproval(item.id, 'hold');
                    onHold();
                    flash(`Placed ${item.contactName} on hold`);
                  }}
                  className="cursor-pointer rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#536477] hover:bg-[#f0f4f9] hover:text-[#062f65]"
                >
                  Hold for later
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
