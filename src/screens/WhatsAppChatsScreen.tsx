import { useState } from 'react';
import imgConversationIcon from '../assets/icon-conversation.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';
import { useWorkspace } from '../context/WorkspaceContext';

type WhatsAppMessage = { sender: 'lead' | 'amara' | 'you'; text: string; time: string };

type WhatsAppThread = {
  id: string;
  name: string;
  phone: string;
  subAccount: string;
  status: 'Active' | 'Resolved' | 'Escalated';
  outcome: 'Qualified' | 'Booked' | 'Pending';
  lastTime: string;
  messages: WhatsAppMessage[];
};

const INITIAL_THREADS: WhatsAppThread[] = [
  {
    id: 'wa-1',
    name: 'Tunde Bakare',
    phone: '+234 809 555 0142',
    subAccount: 'Northstar Studio',
    status: 'Active',
    outcome: 'Qualified',
    lastTime: '2m ago',
    messages: [
      { sender: 'lead', text: 'How far! Abeg how much be una brand identity package?', time: '11:48' },
      {
        sender: 'amara',
        text: 'Hello Tunde! Our brand identity package starts at ₦450,000. Would you like me to book a quick discovery call for tomorrow?',
        time: '11:48',
      },
      { sender: 'lead', text: 'Yes please, 2 PM tomorrow works.', time: '11:50' },
    ],
  },
  {
    id: 'wa-2',
    name: 'Kemi Adeyemi',
    phone: '+234 803 555 0118',
    subAccount: 'Main Workspace',
    status: 'Escalated',
    outcome: 'Pending',
    lastTime: '18m ago',
    messages: [
      { sender: 'lead', text: 'Can we get a 15% discount for an annual multi-seat plan?', time: '11:32' },
      {
        sender: 'amara',
        text: 'Thanks Kemi! I have escalated your 15% annual request to our team in Approvals and will confirm shortly.',
        time: '11:32',
      },
    ],
  },
  {
    id: 'wa-3',
    name: 'Zainab Bello',
    phone: '+44 7700 900412',
    subAccount: 'Main Workspace',
    status: 'Resolved',
    outcome: 'Booked',
    lastTime: '1h ago',
    messages: [
      { sender: 'lead', text: 'Please confirm my Thursday 14:00 consultation.', time: '10:40' },
      {
        sender: 'amara',
        text: 'Confirmed! Your calendar invite for Thursday at 14:00 WAT has been sent.',
        time: '10:40',
      },
    ],
  },
];

export function WhatsAppChatsScreen() {
  const { workspaces, pushApproval, pushFeedItem } = useWorkspace();
  const [threads, setThreads] = useState<WhatsAppThread[]>(INITIAL_THREADS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_THREADS[0].id);
  const [reply, setReply] = useState('');
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [subAccount, setSubAccount] = useState('All workspaces');
  const [status, setStatus] = useState('Status');
  const [outcome, setOutcome] = useState('Outcome');

  const clearFilters = () => {
    setSearch('');
    setDateRange('Last 30 days');
    setSubAccount('All workspaces');
    setStatus('Status');
    setOutcome('Outcome');
  };

  const filtered = threads.filter((t) => {
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.phone.toLowerCase().includes(q) ||
      t.messages.some((m) => m.text.toLowerCase().includes(q));
    const matchesStatus = status === 'Status' || t.status === status;
    const matchesOutcome = outcome === 'Outcome' || t.outcome === outcome;
    const matchesWorkspace = subAccount === 'All workspaces' || t.subAccount === subAccount;
    return matchesQuery && matchesStatus && matchesOutcome && matchesWorkspace;
  });

  const activeThread = filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? null;

  const sendReply = () => {
    const trimmed = reply.trim();
    if (!trimmed || !activeThread) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastTime: 'Just now',
              messages: [...t.messages, { sender: 'you', text: trimmed, time: 'Now' }],
            }
          : t
      )
    );
    pushFeedItem({
      title: `Manual WhatsApp reply to ${activeThread.name}`,
      detail: trimmed,
      mode: 'Manual Override',
      targetScreen: 'dashboard-whatsapp',
    });
    setReply('');
  };

  return (
    <div className="pb-24" data-node-id="whatsapp-chats">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">WhatsApp Chats</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Review WhatsApp conversations, voice-note transcripts, and AI replies across your workspace.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[12px] text-[#536477]">Threads</span>
            <span className="text-[18px] font-medium text-[#062f65]">{filtered.length}</span>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            aria-label="Refresh WhatsApp chats"
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white hover:bg-[#f0f4f9]"
          >
            <img alt="" className="size-[18px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="mt-[22px] flex flex-wrap items-center gap-[10px]">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone or message"
          className="h-[38px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] sm:w-[270px]"
        />
        {[
          { value: dateRange, set: setDateRange, opts: ['Last 30 days', 'Last 7 days', 'Last 90 days'] },
          { value: subAccount, set: setSubAccount, opts: ['All workspaces', ...workspaces.map((w) => w.name)] },
          { value: status, set: setStatus, opts: ['Status', 'Active', 'Resolved', 'Escalated'] },
          { value: outcome, set: setOutcome, opts: ['Outcome', 'Qualified', 'Booked', 'Pending'] },
        ].map((f, idx) => (
          <ThemedSelect key={idx} value={f.value} options={f.opts} onChange={f.set} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-[28px] flex min-h-[264px] flex-col items-center justify-center rounded-[12px] border border-[#dde5ef] bg-white p-8 text-center">
          <div className="flex size-[64px] items-center justify-center rounded-full bg-[#f0f4f9]">
            <img alt="" className="size-[32px]" src={imgConversationIcon} />
          </div>
          <h2 className="mt-5 text-[22px] font-medium text-[#062f65]">No WhatsApp chats found</h2>
          <p className="mt-2 max-w-[480px] text-[14px] text-[#536477]">
            Try widening the date range or clearing some filters to see WhatsApp threads.
          </p>
        </div>
      ) : (
        <div className="mt-[24px] grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Thread list */}
          <div className="flex flex-col divide-y divide-[#dde5ef] overflow-hidden rounded-[12px] border border-[#dde5ef] bg-white lg:col-span-5">
            {filtered.map((thread) => {
              const selected = activeThread?.id === thread.id;
              const lastMsg = thread.messages[thread.messages.length - 1];
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setSelectedId(thread.id)}
                  className={`flex cursor-pointer flex-col gap-1.5 p-4 text-left transition-colors ${
                    selected ? 'bg-[#e8f0fb]' : 'hover:bg-[#f0f4f9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-medium text-[#062f65]">{thread.name}</span>
                    <span className="text-[11px] text-[#536477]">{thread.lastTime}</span>
                  </div>
                  <p className="text-[12px] text-[#536477]">{thread.phone}</p>
                  <p className="line-clamp-1 text-[13px] text-[#062f65]">{lastMsg?.text}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="rounded-full bg-[#f0f4f9] px-2 py-0.5 text-[10px] font-medium text-[#062f65]">
                      {thread.status}
                    </span>
                    <span className="rounded-full bg-[#e8f4ed] px-2 py-0.5 text-[10px] font-medium text-[#26734c]">
                      {thread.outcome}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active conversation pane */}
          {activeThread && (
            <div className="flex min-h-[420px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#dde5ef] px-5 py-4">
                <div>
                  <p className="text-[16px] font-medium text-[#062f65]">{activeThread.name}</p>
                  <p className="text-[12px] text-[#536477]">
                    {activeThread.phone} · {activeThread.subAccount}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      pushApproval({
                        title: `Review WhatsApp thread with ${activeThread.name}`,
                        contactName: activeThread.name,
                        channel: 'WhatsApp',
                        summary: activeThread.messages[activeThread.messages.length - 1]?.text || 'Escalated from WhatsApp',
                        proposedAction: 'Approve custom reply or take over manually',
                        confidence: 'Escalated by operator',
                      });
                    }}
                    className="cursor-pointer rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                  >
                    Escalate to Approvals
                  </button>
                  <span className="rounded-full bg-[#e8f4ed] px-3 py-1 text-[11px] font-medium text-[#26734c]">
                    WhatsApp · {activeThread.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-5">
                {activeThread.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[82%] rounded-[12px] px-4 py-2.5 text-[13px] leading-[1.45] ${
                      m.sender === 'lead'
                        ? 'self-start bg-[#f0f4f9] text-[#062f65]'
                        : 'self-end bg-[#062f65] text-white'
                    }`}
                  >
                    <p className="mb-1 text-[10px] font-bold opacity-70">
                      {m.sender === 'lead' ? activeThread.name : m.sender === 'amara' ? 'Amara AI' : 'You'} · {m.time}
                    </p>
                    <p>{m.text}</p>
                  </div>
                ))}
              </div>

              <form
                className="m-4 flex h-[44px] items-center gap-3 rounded-[10px] border border-[#dde5ef] bg-white px-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendReply();
                }}
              >
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Reply on WhatsApp…"
                  className="flex-1 bg-transparent text-[13px] text-[#062f65] placeholder-[#536477] outline-none"
                />
                <button type="submit" aria-label="Send WhatsApp reply" className="cursor-pointer">
                  <img alt="" className="size-[18px]" src={imgSendIcon} />
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      <AmaraLiveWidget />
    </div>
  );
}
