import { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';
import { useWorkspace } from '../context/WorkspaceContext';
import type { RouteScreen } from '../types/app';
import type { SettingsSectionId } from './SettingsScreen';

type DashboardAnalyticsScreenProps = {
  onNavigate: (screen: RouteScreen) => void;
  onOpenSettingsSection?: (section: SettingsSectionId) => void;
};

export function DashboardAnalyticsScreen({
  onNavigate,
  onOpenSettingsSection,
}: DashboardAnalyticsScreenProps) {
  const {
    autonomyLevel,
    autonomyTier,
    workspaces,
    agents,
    contacts,
    approvals,
    pendingApprovalsCount,
    campaigns,
    feed,
    runAmaraInstruction,
  } = useWorkspace();

  const [workspaceFilter, setWorkspaceFilter] = useState('All workspaces');
  const [range, setRange] = useState('Last 30 days');
  const [reportPrompt, setReportPrompt] = useState('');
  const [promptResult, setPromptResult] = useState<string | null>(null);

  const scopedContacts = contacts.filter((c) => {
    const matchesWs = workspaceFilter === 'All workspaces' || c.workspace === workspaceFilter;
    const matchesRange =
      range === 'Last 7 days' ? c.daysAgo <= 7 : range === 'Today' ? c.daysAgo === 0 : true;
    return matchesWs && matchesRange;
  });

  const qualifiedCount = scopedContacts.filter((c) => c.outcome === 'Qualified').length;
  const bookedCount = scopedContacts.filter((c) => c.outcome === 'Booked').length;
  const pendingContactCount = scopedContacts.filter((c) => c.outcome === 'Pending').length;

  const autoActionsCount = feed.filter((f) => f.mode === 'Autonomous').length;
  const approvalActionsCount = approvals.filter((a) => a.status === 'approved').length;
  const manualTakeoverCount =
    approvals.filter((a) => a.status === 'manual').length +
    feed.filter((f) => f.mode === 'Manual Override').length;

  const totalOperations = Math.max(1, autoActionsCount + approvalActionsCount + manualTakeoverCount);
  const autoPct = Math.round((autoActionsCount / totalOperations) * 100);
  const approvedPct = Math.round((approvalActionsCount / totalOperations) * 100);
  const manualPct = Math.max(0, 100 - autoPct - approvedPct);

  const activeAgents = agents.filter((a) => a.enabled).length;

  const handleReportPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const res = runAmaraInstruction(clean);
    setPromptResult(res);
    setReportPrompt('');
  };

  return (
    <div className="flex flex-col gap-6 pb-24" data-node-id="1:2632">
      {/* Header + Filters */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[30px] font-medium leading-[1.3] text-[#062f65]">
              Agent Reporting &amp; Overview
            </h1>
            <span className="rounded-full border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] px-3 py-0.5 text-[11.5px] font-semibold text-[var(--amara-auto-text)]">
              {autonomyTier} · {autonomyLevel}%
            </span>
          </div>
          <p className="mt-1 text-[14px] text-[#536477]">
            Real-time operational report across autonomous execution, human approvals, and channel outcomes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ThemedSelect
            ariaLabel="Workspace"
            value={workspaceFilter}
            options={['All workspaces', ...workspaces.map((w) => w.name)]}
            onChange={setWorkspaceFilter}
          />
          <ThemedSelect
            ariaLabel="Date range"
            value={range}
            options={['Last 30 days', 'Last 7 days', 'Today']}
            onChange={setRange}
          />
          <ActionButton
            label="Autonomy settings"
            arrow="↗"
            variant="outline"
            onClick={() =>
              onOpenSettingsSection
                ? onOpenSettingsSection('configuration')
                : onNavigate('dashboard-settings')
            }
          />
        </div>
      </div>

      {/* Amara Executive Summary + Inline Action Prompt */}
      <section className="rounded-[16px] border border-[#dde5ef] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536477]">
              AMARA EXECUTIVE SUMMARY
            </p>
            <p className="mt-1.5 text-[15px] leading-[1.55] text-[#062f65]">
              {activeAgents} active agent(s) are running under <strong>{autonomyTier}</strong> mode.{' '}
              <strong>{qualifiedCount + bookedCount}</strong> of <strong>{scopedContacts.length}</strong> contacts
              are qualified or booked, <strong>{campaigns.length}</strong> sequence(s) are active, and{' '}
              <strong>{pendingApprovalsCount}</strong> exception(s) await your approval.
            </p>
          </div>
          <ActionButton
            label="Open Amara Console"
            arrow="↗"
            variant="navy"
            onClick={() => onNavigate('dashboard-home')}
          />
        </div>

        <form
          className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center"
          onSubmit={(e) => {
            e.preventDefault();
            handleReportPrompt(reportPrompt);
          }}
        >
          <input
            type="text"
            value={reportPrompt}
            onChange={(e) => setReportPrompt(e.target.value)}
            placeholder="Ask Amara to act on this report (e.g. “Approve pending VIP booking” or “Launch follow-up sequence”)…"
            className="h-[40px] flex-1 rounded-[10px] border border-[#c7d3e3] bg-[#f8fafc] px-3.5 text-[13.5px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] focus:bg-white"
          />
          <button
            type="submit"
            className="h-[40px] shrink-0 cursor-pointer rounded-[10px] bg-[#062f65] px-4 text-[13px] font-medium text-white hover:opacity-90"
          >
            Execute with Amara
          </button>
        </form>

        {promptResult && (
          <div
            role="status"
            className="mt-3 rounded-[10px] border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--amara-auto-text)]"
          >
            ✓ {promptResult}
          </div>
        )}
      </section>

      {/* 4 Live KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
          <p className="text-[12px] font-medium text-[#536477]">Autonomous Actions</p>
          <p className="mt-2 text-[30px] font-medium text-[#062f65]">{autoActionsCount}</p>
          <p className="mt-1 text-[12px] text-[var(--amara-auto-text)]">
            {autoPct}% handled without intervention
          </p>
        </div>

        <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
          <p className="text-[12px] font-medium text-[#536477]">Pending Approvals</p>
          <p className="mt-2 text-[30px] font-medium text-[#062f65]">{pendingApprovalsCount}</p>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-approvals')}
            className="mt-1 cursor-pointer text-[12px] font-medium text-[#062f65] underline underline-offset-2"
          >
            {approvalActionsCount} resolved · Review queue →
          </button>
        </div>

        <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
          <p className="text-[12px] font-medium text-[#536477]">Contacts Qualified / Booked</p>
          <p className="mt-2 text-[30px] font-medium text-[#062f65]">
            {qualifiedCount + bookedCount}
            <span className="text-[16px] font-normal text-[#536477]"> / {scopedContacts.length}</span>
          </p>
          <p className="mt-1 text-[12px] text-[#536477]">
            {bookedCount} booked · {pendingContactCount} pending
          </p>
        </div>

        <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
          <p className="text-[12px] font-medium text-[#536477]">Active Agents &amp; Sequences</p>
          <p className="mt-2 text-[30px] font-medium text-[#062f65]">
            {activeAgents}
            <span className="text-[16px] font-normal text-[#536477]"> · {campaigns.length} seq</span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-sequences')}
            className="mt-1 cursor-pointer text-[12px] font-medium text-[#062f65] underline underline-offset-2"
          >
            Inspect sequences →
          </button>
        </div>
      </div>

      {/* Autonomy Split + Pipeline Outcomes */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5 lg:col-span-6">
          <h2 className="text-[16px] font-medium text-[#062f65]">
            Autonomy vs. Human Intervention
          </h2>
          <p className="mt-1 text-[12.5px] text-[#536477]">
            Distribution of workspace operations across autonomous execution, approvals, and manual takeovers.
          </p>

          <div className="mt-5 flex h-[16px] w-full overflow-hidden rounded-full bg-[#f0f4f9]">
            <div
              className="h-full bg-emerald-500 transition-all"
              style={{ width: `${autoPct}%` }}
              title={`Autonomous: ${autoPct}%`}
            />
            <div
              className="h-full bg-amber-400 transition-all"
              style={{ width: `${approvedPct}%` }}
              title={`Human Approved: ${approvedPct}%`}
            />
            <div
              className="h-full bg-[#062f65] transition-all"
              style={{ width: `${manualPct}%` }}
              title={`Manual Override: ${manualPct}%`}
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 text-[12.5px]">
            <div className="rounded-[10px] border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] p-3">
              <p className="font-semibold text-[var(--amara-auto-text)]">Autonomous</p>
              <p className="mt-1 text-[18px] font-medium text-[#062f65]">{autoPct}%</p>
              <p className="text-[11px] text-[#536477]">{autoActionsCount} actions</p>
            </div>
            <div className="rounded-[10px] border border-[var(--amara-approval-border)] bg-[var(--amara-approval-bg)] p-3">
              <p className="font-semibold text-[var(--amara-approval-text)]">Approved</p>
              <p className="mt-1 text-[18px] font-medium text-[#062f65]">{approvedPct}%</p>
              <p className="text-[11px] text-[#536477]">{approvalActionsCount} signed off</p>
            </div>
            <div className="rounded-[10px] border border-[var(--amara-manual-border)] bg-[var(--amara-manual-bg)] p-3">
              <p className="font-semibold text-[var(--amara-manual-text)]">Manual</p>
              <p className="mt-1 text-[18px] font-medium text-[#062f65]">{manualPct}%</p>
              <p className="text-[11px] text-[#536477]">{manualTakeoverCount} overrides</p>
            </div>
          </div>
        </div>

        {/* Contact Outcome Breakdown */}
        <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[16px] font-medium text-[#062f65]">Lead Outcomes &amp; Channels</h2>
              <p className="mt-1 text-[12.5px] text-[#536477]">
                Synced directly from Contacts and Call Sequences
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dashboard-contacts')}
              className="cursor-pointer text-[12px] font-medium text-[#062f65] underline underline-offset-2"
            >
              View contacts
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-3">
            {[
              { label: 'Booked Discovery Calls', count: bookedCount, total: scopedContacts.length, bar: 'bg-emerald-500' },
              { label: 'Qualified Leads', count: qualifiedCount, total: scopedContacts.length, bar: 'bg-[#062f65]' },
              { label: 'Pending Qualification', count: pendingContactCount, total: scopedContacts.length, bar: 'bg-amber-400' },
            ].map((row) => {
              const pct = row.total > 0 ? Math.round((row.count / row.total) * 100) : 0;
              return (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-medium text-[#062f65]">{row.label}</span>
                    <span className="text-[#536477]">
                      {row.count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-[8px] w-full overflow-hidden rounded-full bg-[#f0f4f9]">
                    <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Audit Log */}
      <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[#062f65]">Recent Agent Audit Log</h2>
          <span className="text-[12px] text-[#536477]">{feed.length} recorded events</span>
        </div>
        <div className="mt-4 divide-y divide-[#dde5ef]">
          {feed.slice(0, 6).map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-[13.5px] font-medium text-[#062f65]">{item.title}</p>
                <p className="text-[12px] text-[#536477]">{item.detail}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#f0f4f9] px-2.5 py-0.5 text-[11px] font-semibold text-[#062f65]">
                  {item.mode}
                </span>
                <span className="text-[11.5px] text-[#536477]">{item.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
