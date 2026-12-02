import { useState } from 'react';
import imgSettingsIcon from '../assets/icon-settings.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import imgCallsIcon from '../assets/icon-calls.svg';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';
import type { RouteScreen } from '../types/app';
import type { SettingsSectionId } from './SettingsScreen';

type DashboardAnalyticsScreenProps = {
  onNavigate: (screen: RouteScreen) => void;
  onOpenSettingsSection?: (section: SettingsSectionId) => void;
};

const FILTER_OPTIONS = {
  view: ['Select View', 'Executive', 'Operations'],
  projects: ['All Projects', 'Northstar Studio', 'Inbound Desk'],
  campaigns: ['All Campaigns', 'Website Enquiries', 'Discovery Calls'],
  range: ['Last 30 days', 'Last 7 days', 'Last 90 days'],
};

export function DashboardAnalyticsScreen({
  onNavigate,
  onOpenSettingsSection,
}: DashboardAnalyticsScreenProps) {
  const [view, setView] = useState(FILTER_OPTIONS.view[0]);
  const [project, setProject] = useState(FILTER_OPTIONS.projects[0]);
  const [campaign, setCampaign] = useState(FILTER_OPTIONS.campaigns[0]);
  const [range, setRange] = useState(FILTER_OPTIONS.range[0]);
  const [freshLeads, setFreshLeads] = useState(false);
  const [bestWindowTab, setBestWindowTab] = useState<'Day' | 'Week' | 'All'>('Day');

  return (
    <div className="pb-24" data-node-id="1:2632">
      {/* Header + Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-[10px]">
          <h1 className="mr-2 text-[24px] font-medium text-[#062f65]">Dashboard</h1>
          {[
            { value: view, onChange: setView, options: FILTER_OPTIONS.view, label: 'Select view' },
            { value: project, onChange: setProject, options: FILTER_OPTIONS.projects, label: 'All projects' },
            { value: campaign, onChange: setCampaign, options: FILTER_OPTIONS.campaigns, label: 'All campaigns' },
            { value: range, onChange: setRange, options: FILTER_OPTIONS.range, label: 'Date range' },
          ].map((select) => (
            <ThemedSelect
              key={select.label}
              ariaLabel={select.label}
              value={select.value}
              options={select.options}
              onChange={select.onChange}
            />
          ))}

          <div className="flex h-[38px] items-center gap-2.5 rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] font-medium text-[#062f65]">
            <button
              type="button"
              onClick={() => setFreshLeads((prev) => !prev)}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <span>Fresh Leads</span>
              <span
                className={`relative inline-flex h-[18px] w-[32px] items-center rounded-full transition-colors ${
                  freshLeads ? 'bg-[#062f65]' : 'bg-[#dde5ef]'
                }`}
              >
                <span
                  className={`inline-block size-[14px] rounded-full bg-white transition-transform ${
                    freshLeads ? 'translate-x-[16px]' : 'translate-x-[2px]'
                  }`}
                />
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard-settings')}
              aria-label="Fresh leads settings"
              className="cursor-pointer opacity-70 hover:opacity-100"
            >
              <img alt="" className="size-[14px]" src={imgSettingsIcon} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onOpenSettingsSection ? onOpenSettingsSection('configuration') : onNavigate('dashboard-settings')
            }
            aria-label="Edit configuration"
            title="Edit configuration"
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[14px] text-[#062f65] hover:bg-[#f0f4f9]"
          >
            ✎
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-agents')}
            aria-label="Open Lab"
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[14px] text-[#062f65] hover:bg-[#f0f4f9]"
          >
            ⚗
          </button>
          <button
            type="button"
            onClick={() => {
              setView(FILTER_OPTIONS.view[0]);
              setProject(FILTER_OPTIONS.projects[0]);
              setCampaign(FILTER_OPTIONS.campaigns[0]);
              setRange(FILTER_OPTIONS.range[0]);
              setFreshLeads(false);
            }}
            aria-label="Reset filters"
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white hover:bg-[#f0f4f9]"
          >
            <img alt="" className="size-[18px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {/* Subheader */}
      <div className="mt-5 flex items-center justify-between text-[14px]">
        <p className="text-[#536477]">
          In <span className="font-semibold text-[#062f65]">{range.toLowerCase()}</span>, here’s what came through,
        </p>
        <button
          type="button"
          onClick={() => onNavigate('dashboard-agents')}
          className="cursor-pointer font-medium text-[#536477] hover:text-[#062f65]"
        >
          Lab →
        </button>
      </div>

      {/* Top 2x2 KPIs + Recent Activity */}
      <div className="mt-[18px] grid grid-cols-1 gap-[16px] xl:grid-cols-12">
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:col-span-6">
          {[
            { title: 'Conversations', value: '0', sub: 'None of 0 pickups', icon: '💬' },
            { title: 'Appointments', value: '0', sub: 'None of 0 leads', icon: '📅' },
            { title: 'Live Transfers', value: '0', sub: 'No transfer attempts yet', icon: '↗' },
            { title: 'Tagged', value: '0', sub: 'None of 0 conversations', icon: '🏷' },
          ].map((kpi) => (
            <div
              key={kpi.title}
              className="flex h-[142px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-medium text-[#536477]">{kpi.title}</p>
                <span className="text-[14px] text-[#536477]">{kpi.icon}</span>
              </div>
              <p className="text-[38px] font-medium leading-none text-[#062f65]">{kpi.value}</p>
              <p className="text-[12px] text-[#536477]">{kpi.sub}</p>
            </div>
          ))}
        </div>

        <div className="flex min-h-[300px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] xl:col-span-6">
          <div className="flex items-center gap-2">
            <img alt="" className="size-[18px]" src={imgCallsIcon} />
            <h2 className="text-[14px] font-medium text-[#062f65]">Recent activity</h2>
          </div>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="flex size-[44px] items-center justify-center rounded-full bg-[#f0f4f9]">
              <img alt="" className="size-[20px]" src={imgCallsIcon} />
            </div>
            <p className="mt-3 text-[15px] font-medium text-[#062f65]">No activity yet</p>
            <p className="mt-1 text-[13px] text-[#536477]">
              Call outcomes will show up here as they happen.
            </p>
          </div>
          <span />
        </div>
      </div>

      {/* 4 Conversion Metric Cards */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Conv / Pickups (%)', value: '0.0%', sub: '0 conversations of 0 pickups', accent: 'text-[#d97706]' },
          { title: 'Lead to Booked ⓘ', value: '0.0%', sub: '0 appointments of 0 leads', accent: 'text-[#7c3aed]' },
          { title: 'Lead to Transfer', value: '0.0%', sub: '0 transfers of 0 leads', accent: 'text-[#eab308]' },
          { title: 'Lead to Tagged', value: '0.0%', sub: '0 tagged of 0 leads', accent: 'text-[#10b981]' },
        ].map((card) => (
          <div
            key={card.title}
            className="flex h-[146px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium text-[#536477]">{card.title}</p>
              <span className={`text-[14px] font-semibold ${card.accent}`}>↗</span>
            </div>
            <p className="text-[34px] font-medium leading-none text-[#062f65]">{card.value}</p>
            <p className="text-[12px] text-[#536477]">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Call Activity */}
      <div className="mt-[16px] flex min-h-[190px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]">
        <h2 className="text-[14px] font-medium text-[#062f65]">Call Activity</h2>
        <div className="py-6 text-center">
          <p className="text-[15px] font-medium text-[#062f65]">No call activity yet</p>
          <p className="mt-1 text-[13px] text-[#536477]">Days light up as calls are made.</p>
        </div>
        <span />
      </div>

      {/* Section 2: 8 Call & Outcome KPIs */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Outbound Calls', value: '0', sub: 'None of 0 calls', icon: '↗', color: 'text-[#2563eb]' },
          { title: 'Pickups / Calls (%)', value: '0.0%', sub: '0 pickups of 0 calls', icon: '📞', color: 'text-[#2563eb]' },
          { title: 'Calls per Lead', value: '0', sub: '0 calls across 0 leads', icon: '↗', color: 'text-[#7c3aed]' },
          { title: 'Total Call Time', value: '0h', sub: '0 min total', icon: '◷', color: 'text-[#2563eb]' },
          { title: 'Avg Call Duration', value: '0s', sub: 'across 0 calls', icon: '◷', color: 'text-[#7c3aed]' },
          { title: 'Outcomes / Conv (%)', value: '0.0%', sub: '0 outcomes of 0 conversations', icon: '↗', color: 'text-[#16a34a]' },
          { title: 'Appts / Conv (%)', value: '0.0%', sub: '0 appointments of 0 conversations', icon: '↗', color: 'text-[#7c3aed]' },
          { title: 'Transfers / Conv (%)', value: '0.0%', sub: '0 transfers of 0 conversations', icon: '↗', color: 'text-[#eab308]' },
        ].map((kpi) => (
          <div
            key={kpi.title}
            className="flex h-[138px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium text-[#536477]">{kpi.title}</p>
              <span className={`text-[14px] ${kpi.color}`}>{kpi.icon}</span>
            </div>
            <p className="text-[34px] font-medium leading-none text-[#062f65]">{kpi.value}</p>
            <p className="text-[12px] text-[#536477]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Tagged / Conv + Call Status Breakdown */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-12">
        <div className="flex h-[146px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] lg:col-span-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-medium text-[#536477]">Tagged / Conv (%)</p>
            <span className="text-[14px] text-[#10b981]">↗</span>
          </div>
          <p className="text-[34px] font-medium leading-none text-[#062f65]">0.0%</p>
          <p className="text-[12px] text-[#536477]">0 tagged of 0 conversations</p>
        </div>

        <div className="flex min-h-[240px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] lg:col-span-8">
          <h2 className="text-[14px] font-medium text-[#062f65]">Call Status Breakdown ⓘ</h2>
          <div className="flex items-center justify-center py-6">
            <div className="size-[132px] rounded-full border-[36px] border-[#eef2f6]" />
          </div>
          <span />
        </div>
      </div>

      {/* Rate Data + Agent Performance */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-12">
        <div className="flex min-h-[160px] flex-col items-center justify-center rounded-[12px] border border-[#dde5ef] bg-white p-6 text-center lg:col-span-6">
          <span className="text-[20px] text-[#536477]">📊</span>
          <p className="mt-2 text-[14px] font-medium text-[#062f65]">No rate data available</p>
        </div>
        <div className="flex min-h-[160px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] lg:col-span-6">
          <h2 className="text-[14px] font-medium text-[#062f65]">Agent Performance</h2>
          <p className="py-6 text-center text-[13px] text-[#536477]">No agent activity in this range yet.</p>
          <span />
        </div>
      </div>

      {/* Section 3: Activity Trends + Overall Rates */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-12">
        <div className="flex min-h-[300px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[14px] font-medium text-[#062f65]">Activity Trends</h2>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#536477]">
              <span>● Leads</span>
              <span>● Calls</span>
              <span>● Appointments</span>
              <span>● Transfers</span>
              <span>● Tagged</span>
            </div>
          </div>
          <p className="py-12 text-center text-[13px] text-[#536477]">
            Trend lines appear once outbound or inbound calls run.
          </p>
          <span />
        </div>

        <div className="flex min-h-[300px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] lg:col-span-6">
          <h2 className="text-[14px] font-medium text-[#062f65]">Overall Rates ⓘ</h2>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { label: 'Booking Rate', value: '0.0%', sub: '0 appointments of 0 leads' },
              { label: 'Transfer Rate', value: '0.0%', sub: '0 transfers of 0 leads' },
              { label: 'Tagged Rate', value: '0.0%', sub: '0 tagged of 0 leads' },
            ].map((rate) => (
              <div key={rate.label} className="rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] p-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium text-[#536477]">{rate.label}</span>
                  <span className="font-semibold text-[#062f65]">{rate.value}</span>
                </div>
                <p className="mt-1 text-[11px] text-[#536477]">{rate.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2 text-[12px]">
            {['Tagged', 'Transfers', 'Appointments', 'Conversations', 'Pickups', 'Leads'].map((row) => (
              <div key={row} className="flex items-center gap-2">
                <span className="w-24 shrink-0 text-[#536477]">● {row}</span>
                <span className="h-px flex-1 border-b border-dotted border-[#c7d3e3]" />
                <span className="font-medium text-[#062f65]">0</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Window + Total Calls / Leads Reached */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-12">
        <div className="flex min-h-[220px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px] lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-medium text-[#062f65]">Best Window</h2>
              <div className="flex rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] p-0.5 text-[11px]">
                {(['Day', 'Week', 'All'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setBestWindowTab(tab)}
                    className={`cursor-pointer rounded-[6px] px-2.5 py-1 font-medium ${
                      bestWindowTab === tab ? 'bg-white text-[#062f65] shadow-xs' : 'text-[#536477]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[#536477]">
              <span>● Pickup</span>
              <span>● Convo</span>
              <span>● Booking</span>
              <span>● Transfer</span>
              <span>● Tagged</span>
            </div>
          </div>
          <div className="py-6 text-center">
            <p className="text-[14px] font-medium text-[#062f65]">No calls in this period</p>
            <p className="mt-1 text-[12px] text-[#536477]">
              The best time to call shows up once the agent has dialled.
            </p>
          </div>
          <span />
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:col-span-6">
          <div className="flex flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]">
            <p className="text-[13px] font-medium text-[#536477]">Total Calls</p>
            <p className="text-[36px] font-medium leading-none text-[#062f65]">0</p>
            <p className="text-[12px] text-[#536477]">0.0% success rate</p>
          </div>
          <div className="flex flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]">
            <p className="text-[13px] font-medium text-[#536477]">Leads Reached</p>
            <p className="text-[36px] font-medium leading-none text-[#062f65]">0</p>
            <p className="text-[12px] text-[#536477]">Unique leads the AI called</p>
          </div>
        </div>
      </div>

      {/* Bottom 4 KPIs */}
      <div className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Pickups', value: '0', sub: 'None of 0 calls', icon: '📞' },
          { title: 'Callbacks', value: '0', sub: 'None of 0 leads', icon: '↻' },
          { title: 'Opt out', value: '0', sub: 'None of 0 leads', icon: '⊘' },
          { title: 'Inbound Calls', value: '0', sub: 'None of 0 calls', icon: '↙' },
        ].map((kpi) => (
          <div
            key={kpi.title}
            className="flex h-[138px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[20px]"
          >
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium text-[#536477]">{kpi.title}</p>
              <span className="text-[14px] text-[#536477]">{kpi.icon}</span>
            </div>
            <p className="text-[34px] font-medium leading-none text-[#062f65]">{kpi.value}</p>
            <p className="text-[12px] text-[#536477]">{kpi.sub}</p>
          </div>
        ))}
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
