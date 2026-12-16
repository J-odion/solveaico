import { useState } from 'react';
import { motion } from 'motion/react';
import { ActionButton } from '../components/ActionButton';
import { AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';
import type { RouteScreen } from '../types/app';
import type { SettingsSectionId } from './SettingsScreen';

type DashboardAnalyticsScreenProps = {
  onNavigate: (screen: RouteScreen) => void;
  onOpenSettingsSection?: (section: SettingsSectionId) => void;
};

const RANGE_DATA: Record<
  string,
  {
    autonomousPct: number;
    approvedPct: number;
    manualPct: number;
    handled: number;
    booked: number;
    hoursSaved: string;
    avgResponse: string;
    channels: { name: string; volume: string; conversion: string; status: string }[];
  }
> = {
  'Last 7 days': {
    autonomousPct: 84,
    approvedPct: 12,
    manualPct: 4,
    handled: 142,
    booked: 38,
    hoursSaved: '19.4h',
    avgResponse: '0.8s',
    channels: [
      { name: 'Inbound Voice Calls', volume: '64 calls', conversion: '78% qualified', status: 'Active' },
      { name: 'WhatsApp Threads', volume: '59 chats', conversion: '86% replied <2s', status: 'Active' },
      { name: 'Calendar Bookings', volume: '38 slots', conversion: 'Google + Apple synced', status: 'Synced' },
    ],
  },
  'Last 30 days': {
    autonomousPct: 81,
    approvedPct: 14,
    manualPct: 5,
    handled: 584,
    booked: 149,
    hoursSaved: '76.2h',
    avgResponse: '0.9s',
    channels: [
      { name: 'Inbound Voice Calls', volume: '274 calls', conversion: '81% qualified', status: 'Active' },
      { name: 'WhatsApp Threads', volume: '248 chats', conversion: '89% replied <2s', status: 'Active' },
      { name: 'Calendar Bookings', volume: '149 slots', conversion: 'Google + Apple synced', status: 'Synced' },
    ],
  },
  'Last 90 days': {
    autonomousPct: 79,
    approvedPct: 15,
    manualPct: 6,
    handled: 1690,
    booked: 412,
    hoursSaved: '218.5h',
    avgResponse: '0.9s',
    channels: [
      { name: 'Inbound Voice Calls', volume: '810 calls', conversion: '82% qualified', status: 'Active' },
      { name: 'WhatsApp Threads', volume: '734 chats', conversion: '91% replied <2s', status: 'Active' },
      { name: 'Calendar Bookings', volume: '412 slots', conversion: 'Google + Apple synced', status: 'Synced' },
    ],
  },
};

const ACTIVITY_LOG = [
  { id: 'a1', title: 'Qualified VIP enquiry on WhatsApp', meta: 'Tunde Adeyemi · Routed to Approvals', mode: 'Needs Approval', time: '4m ago' },
  { id: 'a2', title: 'Confirmed discovery call on Google Calendar', meta: 'Zainab Bello · Friday 14:30 WAT', mode: 'Autonomous', time: '22m ago' },
  { id: 'a3', title: 'Dispatched 15-min call reminder sequence', meta: '12 contacts · WhatsApp + SMS', mode: 'Autonomous', time: '1h ago' },
  { id: 'a4', title: 'Human takeover completed on pricing thread', meta: 'Chidi Okafor · Retainer quote approved', mode: 'Manual', time: '2h ago' },
];

export function DashboardAnalyticsScreen({
  onNavigate,
  onOpenSettingsSection,
}: DashboardAnalyticsScreenProps) {
  const [range, setRange] = useState('Last 30 days');
  const [focusView, setFocusView] = useState('Executive Overview');
  const stats = RANGE_DATA[range] ?? RANGE_DATA['Last 30 days'];

  return (
    <div className="flex flex-col gap-6 pb-24" data-node-id="1:2632">
      {/* Header + Controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
            AMARA INTELLIGENCE &amp; REPORTING
          </p>
          <h1 className="font-display mt-1 text-[30px] font-bold leading-[1.2] text-[#041e42]">
            Insights &amp; Autonomy Overview
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Monitor autonomous outcomes, approval checkpoints, and channel performance across your workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ThemedSelect
            ariaLabel="Report view"
            value={focusView}
            options={['Executive Overview', 'Voice Performance', 'WhatsApp & Bookings']}
            onChange={setFocusView}
          />
          <ThemedSelect
            ariaLabel="Date range"
            value={range}
            options={['Last 7 days', 'Last 30 days', 'Last 90 days']}
            onChange={setRange}
          />
          <ActionButton
            label="Tune autonomy"
            arrow="↗"
            variant="outline"
            onClick={() =>
              onOpenSettingsSection ? onOpenSettingsSection('configuration') : onNavigate('dashboard-settings')
            }
          />
        </div>
      </div>

      {/* Dark Executive AI Summary Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 rounded-[20px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-6 text-white shadow-[0_20px_48px_-18px_rgba(4,30,66,0.42)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#93c5fd]">
              AMARA EXECUTIVE BRIEF · {focusView.toUpperCase()}
            </span>
            <AiWaveform active bars={10} colorClass="bg-[#34d399]" heightClass="h-3.5" />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-home')}
            className="cursor-pointer rounded-[10px] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#041e42] shadow-xs hover:bg-[#eff6ff]"
          >
            Prompt Amara Hub ↗
          </button>
        </div>

        <p className="font-display max-w-[820px] text-[18px] font-medium leading-[1.45] text-white/95 sm:text-[21px]">
          Amara handled <strong>{stats.handled}</strong> customer interactions in the {range.toLowerCase()}, booking{' '}
          <strong>{stats.booked}</strong> qualified consultations autonomously and saving an estimated{' '}
          <strong>{stats.hoursSaved}</strong> of team time.
        </p>

        <AiTelemetryStrip
          dark
          model="Amara-Core v2.4"
          latency={stats.avgResponse}
          confidence={`${stats.autonomousPct}% Auto`}
          guardrails="Active"
        />
      </motion.section>

      {/* 4 Glassmorphic KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Interactions Handled', value: String(stats.handled), sub: `${stats.autonomousPct}% fully autonomous` },
          { label: 'Consultations Booked', value: String(stats.booked), sub: 'Synced to Google & Apple' },
          { label: 'Team Hours Saved', value: stats.hoursSaved, sub: `Avg pickup ${stats.avgResponse}` },
          { label: 'Human Approval Rate', value: `${stats.approvedPct}%`, sub: `${stats.manualPct}% manual overrides` },
        ].map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="ai-glass-card rounded-[16px] p-5"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">{kpi.label}</p>
            <p className="font-display mt-2 text-[32px] font-bold text-[#041e42]">{kpi.value}</p>
            <p className="mt-1 text-[12.5px] font-medium text-[#2563eb]">{kpi.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Autonomy Split + Channel Performance */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="ai-glass-card rounded-[18px] p-6 lg:col-span-6">
          <h2 className="font-display text-[17px] font-bold text-[#041e42]">Autonomy vs. Human Intervention</h2>
          <p className="mt-1 text-[13px] text-[#4b5e76]">
            How work was distributed between autonomous execution, 1-click approvals, and manual takeover.
          </p>

          <div className="mt-5 flex h-[16px] w-full overflow-hidden rounded-full bg-[#e2eaf4]">
            <div className="h-full bg-[#2563eb] transition-all duration-500" style={{ width: `${stats.autonomousPct}%` }} />
            <div className="h-full bg-[#60a5fa] transition-all duration-500" style={{ width: `${stats.approvedPct}%` }} />
            <div className="h-full bg-[#041e42] transition-all duration-500" style={{ width: `${stats.manualPct}%` }} />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-[12px] border border-[#2563eb]/20 bg-[#eff6ff] p-3.5">
              <p className="font-mono text-[10.5px] font-bold text-[#1d4ed8]">AUTONOMOUS</p>
              <p className="font-display mt-1 text-[22px] font-bold text-[#041e42]">{stats.autonomousPct}%</p>
            </div>
            <div className="rounded-[12px] border border-[#dbe4f0] bg-white p-3.5">
              <p className="font-mono text-[10.5px] font-bold text-[#2563eb]">APPROVED</p>
              <p className="font-display mt-1 text-[22px] font-bold text-[#041e42]">{stats.approvedPct}%</p>
            </div>
            <div className="rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] p-3.5">
              <p className="font-mono text-[10.5px] font-bold text-[#4b5e76]">MANUAL</p>
              <p className="font-display mt-1 text-[22px] font-bold text-[#041e42]">{stats.manualPct}%</p>
            </div>
          </div>
        </div>

        <div className="ai-glass-card rounded-[18px] p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[17px] font-bold text-[#041e42]">Channel Performance</h2>
            <button
              type="button"
              onClick={() => onNavigate('dashboard-agents')}
              className="cursor-pointer text-[12px] font-semibold text-[#2563eb] hover:underline"
            >
              Agent Studio ↗
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {stats.channels.map((ch) => (
              <div
                key={ch.name}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#dbe4f0] bg-white px-4 py-3.5"
              >
                <div>
                  <p className="text-[14px] font-semibold text-[#041e42]">{ch.name}</p>
                  <p className="text-[12px] text-[#4b5e76]">{ch.conversion}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12.5px] font-bold text-[#041e42]">{ch.volume}</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700">
                    ● {ch.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Audit Timeline */}
      <div className="ai-glass-card rounded-[18px] p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[17px] font-bold text-[#041e42]">Recent Autonomous &amp; Approval Log</h2>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-approvals')}
            className="cursor-pointer text-[12px] font-semibold text-[#2563eb] hover:underline"
          >
            Review Approvals →
          </button>
        </div>

        <div className="mt-4 divide-y divide-[#dbe4f0]">
          {ACTIVITY_LOG.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <div>
                <p className="text-[14px] font-semibold text-[#041e42]">{item.title}</p>
                <p className="text-[12.5px] text-[#4b5e76]">{item.meta}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                    item.mode === 'Autonomous'
                      ? 'bg-emerald-50 text-emerald-700'
                      : item.mode === 'Needs Approval'
                        ? 'bg-[#eff6ff] text-[#1d4ed8]'
                        : 'bg-[#f4f7fb] text-[#4b5e76]'
                  }`}
                >
                  {item.mode}
                </span>
                <span className="font-mono text-[11px] text-[#4b5e76]">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
