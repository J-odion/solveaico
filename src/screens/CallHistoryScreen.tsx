import { useState } from 'react';
import imgCallsIcon from '../assets/icon-calls.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';

export function CallHistoryScreen() {
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [subAccount, setSubAccount] = useState('Sub-account');
  const [callType, setCallType] = useState('Phone calls');
  const [testCalls, setTestCalls] = useState('No test calls');
  const [status, setStatus] = useState('Status');
  const [outcome, setOutcome] = useState('Outcome');
  const [direction, setDirection] = useState('Direction');
  const [campaign, setCampaign] = useState('Campaign');
  const [duration, setDuration] = useState('Duration');

  const clearFilters = () => {
    setSearch('');
    setDateRange('Last 30 days');
    setSubAccount('Sub-account');
    setCallType('Phone calls');
    setTestCalls('No test calls');
    setStatus('Status');
    setOutcome('Outcome');
    setDirection('Direction');
    setCampaign('Campaign');
    setDuration('Duration');
  };

  return (
    <div className="pb-24" data-node-id="1:2943">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">Call History</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Review calls, outcomes, and conversations across your workspace.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[12px] text-[#536477]">Rate</span>
            <span className="text-[18px] font-medium text-[#062f65]">$0.37/min</span>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            aria-label="Refresh call history"
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white hover:bg-[#f0f4f9]"
          >
            <img alt="" className="size-[18px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {/* Filters Row 1 */}
      <div className="mt-[22px] flex flex-wrap items-center gap-[10px]">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone or ID"
          className="h-[38px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] sm:w-[270px]"
        />
        {[
          { value: dateRange, set: setDateRange, opts: ['Last 30 days', 'Last 7 days', 'Last 90 days'] },
          { value: subAccount, set: setSubAccount, opts: ['Sub-account', 'Northstar Studio'] },
          { value: callType, set: setCallType, opts: ['Phone calls', 'Web calls', 'All calls'] },
          { value: testCalls, set: setTestCalls, opts: ['No test calls', 'Include test calls'] },
          { value: status, set: setStatus, opts: ['Status', 'Completed', 'Missed'] },
          { value: outcome, set: setOutcome, opts: ['Outcome', 'Booked', 'Qualified'] },
        ].map((f, idx) => (
          <ThemedSelect
            key={idx}
            value={f.value}
            options={f.opts}
            onChange={f.set}
          />
        ))}
      </div>

      {/* Filters Row 2 */}
      <div className="mt-[10px] flex flex-wrap items-center gap-[10px]">
        {[
          { value: direction, set: setDirection, opts: ['Direction', 'Inbound', 'Outbound'] },
          { value: campaign, set: setCampaign, opts: ['Campaign', 'Website Enquiries'] },
          { value: duration, set: setDuration, opts: ['Duration', 'Under 1 min', '1–5 min', '5+ min'] },
        ].map((f, idx) => (
          <ThemedSelect
            key={idx}
            value={f.value}
            options={f.opts}
            onChange={f.set}
          />
        ))}
      </div>

      {/* Empty State */}
      <div className="mt-[28px] flex min-h-[264px] flex-col items-center justify-center rounded-[12px] border border-[#dde5ef] bg-white p-8 text-center">
        <div className="flex size-[64px] items-center justify-center rounded-full bg-[#f0f4f9]">
          <img alt="" className="size-[32px]" src={imgCallsIcon} />
        </div>
        <h2 className="mt-5 text-[22px] font-medium text-[#062f65]">No calls found</h2>
        <p className="mt-2 max-w-[480px] text-[14px] text-[#536477]">
          Try widening the date range or clearing some filters to see call records.
        </p>
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
