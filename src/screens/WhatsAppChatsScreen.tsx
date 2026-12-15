import { useState } from 'react';
import { motion } from 'motion/react';
import imgConversationIcon from '../assets/icon-conversation.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { AiWaveform } from '../components/AiVisualPrimitives';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { ThemedSelect } from '../components/ThemedSelect';

type WhatsAppMessage = {
  sender: 'lead' | 'amara' | 'you';
  text: string;
  time: string;
  confidence?: string;
};

type WhatsAppThread = {
  id: string;
  name: string;
  phone: string;
  dialect: string;
  subAccount: string;
  status: 'Active' | 'Resolved' | 'Escalated';
  outcome: 'Qualified' | 'Booked' | 'Pending';
  handoffMode: 'Amara Auto' | 'Human Takeover';
  lastTime: string;
  messages: WhatsAppMessage[];
};

const INITIAL_THREADS: WhatsAppThread[] = [
  {
    id: 'wa-1',
    name: 'Tunde Bakare',
    phone: '+234 809 555 0142',
    dialect: 'Nigerian Pidgin',
    subAccount: 'Northstar Studio',
    status: 'Active',
    outcome: 'Qualified',
    handoffMode: 'Amara Auto',
    lastTime: '2m ago',
    messages: [
      { sender: 'lead', text: 'How far! Abeg how much be una brand identity package?', time: '11:48' },
      {
        sender: 'amara',
        text: 'Hello Tunde! Our brand identity package starts at ₦450,000. Would you like me to book a quick discovery call for tomorrow?',
        time: '11:48',
        confidence: '98.4%',
      },
      { sender: 'lead', text: 'Yes please, 2 PM tomorrow works.', time: '11:50' },
    ],
  },
  {
    id: 'wa-2',
    name: 'Kemi Adeyemi',
    phone: '+234 803 555 0118',
    dialect: 'English (NG)',
    subAccount: 'Main Workspace',
    status: 'Escalated',
    outcome: 'Pending',
    handoffMode: 'Human Takeover',
    lastTime: '18m ago',
    messages: [
      { sender: 'lead', text: 'Can we get a 15% discount for an annual multi-seat plan?', time: '11:32' },
      {
        sender: 'amara',
        text: 'Thanks Kemi! I have routed your 15% annual request to our Decision Queue and will confirm shortly.',
        time: '11:32',
        confidence: '96.1%',
      },
    ],
  },
  {
    id: 'wa-3',
    name: 'Zainab Bello',
    phone: '+44 7700 900412',
    dialect: 'English (UK)',
    subAccount: 'Main Workspace',
    status: 'Resolved',
    outcome: 'Booked',
    handoffMode: 'Amara Auto',
    lastTime: '1h ago',
    messages: [
      { sender: 'lead', text: 'Please confirm my Thursday 14:00 consultation.', time: '10:40' },
      {
        sender: 'amara',
        text: 'Confirmed! Your calendar invite for Thursday at 14:00 WAT has been sent.',
        time: '10:40',
        confidence: '99.2%',
      },
    ],
  },
];

export function WhatsAppChatsScreen() {
  const [threads, setThreads] = useState<WhatsAppThread[]>(INITIAL_THREADS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_THREADS[0].id);
  const [reply, setReply] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('Status');
  const [outcome, setOutcome] = useState('Outcome');

  const clearFilters = () => {
    setSearch('');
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
    return matchesQuery && matchesStatus && matchesOutcome;
  });

  const activeThread = filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? null;

  const toggleHandoff = (id: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, handoffMode: t.handoffMode === 'Amara Auto' ? 'Human Takeover' : 'Amara Auto' }
          : t
      )
    );
  };

  const sendReply = () => {
    const trimmed = reply.trim();
    if (!trimmed || !activeThread) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastTime: 'Just now',
              handoffMode: 'Human Takeover',
              messages: [...t.messages, { sender: 'you', text: trimmed, time: 'Now' }],
            }
          : t
      )
    );
    setReply('');
  };

  return (
    <div className="pb-16" data-node-id="wa:chats-history">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
              WHATSAPP BUSINESS API · LIVE SYNC
            </span>
          </div>
          <h1 className="font-display mt-2.5 text-[30px] font-bold tracking-tight text-[#041e42] sm:text-[34px]">
            WhatsApp Inbox
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Multilingual WhatsApp threads handled by Amara with instant human takeover.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="ai-glass-card flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-semibold text-[#041e42]">
            <AiWaveform active bars={5} colorClass="bg-emerald-500" heightClass="h-3" />
            <span>{threads.length} Live Threads</span>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            aria-label="Refresh WhatsApp threads"
            className="ai-glass-card flex size-[38px] cursor-pointer items-center justify-center rounded-[12px] hover:border-[#2563eb]/40"
          >
            <img alt="" className="size-[16px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, or message…"
          className="h-[40px] w-full max-w-[280px] rounded-[12px] border border-[#dbe4f0] bg-white/85 px-3.5 text-[13.5px] text-[#041e42] outline-none backdrop-blur-sm focus:border-[#2563eb]"
        />
        <ThemedSelect
          value={status}
          onChange={setStatus}
          options={['Status', 'Active', 'Escalated', 'Resolved']}
          className="w-[140px]"
        />
        <ThemedSelect
          value={outcome}
          onChange={setOutcome}
          options={['Outcome', 'Qualified', 'Booked', 'Pending']}
          className="w-[145px]"
        />
      </div>

      {/* Split Spatial Inbox */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Thread Rail */}
        <div className="ai-glass-card flex flex-col overflow-hidden rounded-[22px] lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#dbe4f0]/80 px-4 py-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">
              CONVERSATIONS ({filtered.length})
            </span>
            <span className="text-[11px] font-semibold text-emerald-600">● Connected</span>
          </div>

          <div className="divide-y divide-[#dbe4f0]/70">
            {filtered.map((t) => {
              const selected = activeThread?.id === t.id;
              const lastMsg = t.messages[t.messages.length - 1];
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  className={`flex w-full cursor-pointer flex-col gap-1.5 px-4 py-3.5 text-left transition-colors ${
                    selected ? 'bg-[#2563eb]/10' : 'hover:bg-[#eff6ff]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-bold text-[#041e42]">{t.name}</span>
                    <span className="font-mono text-[10.5px] text-[#5a708c]">{t.lastTime}</span>
                  </div>
                  <p className="truncate text-[12.5px] text-[#4b5e76]">{lastMsg?.text}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                        t.status === 'Escalated'
                          ? 'bg-rose-500/15 text-rose-700'
                          : t.status === 'Resolved'
                            ? 'bg-emerald-500/15 text-emerald-700'
                            : 'bg-[#2563eb]/12 text-[#1d4ed8]'
                      }`}
                    >
                      {t.status}
                    </span>
                    <span className="rounded-full border border-[#dbe4f0] px-2 py-0.5 text-[10px] font-medium text-[#4b5e76]">
                      {t.dialect}
                    </span>
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="p-8 text-center text-[13px] text-[#5a708c]">No matching WhatsApp threads.</div>
            )}
          </div>
        </div>

        {/* Right Live Thread */}
        <div className="ai-glass-card flex min-h-[520px] flex-col overflow-hidden rounded-[22px] lg:col-span-8">
          {activeThread ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dbe4f0]/80 px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#2563eb]/12 font-display text-[14px] font-bold text-[#1d4ed8]">
                    {activeThread.name
                      .split(' ')
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="text-[15.5px] font-bold text-[#041e42]">{activeThread.name}</h2>
                    <p className="font-mono text-[11.5px] text-[#5a708c]">
                      {activeThread.phone} · {activeThread.dialect}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleHandoff(activeThread.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                    activeThread.handoffMode === 'Amara Auto'
                      ? 'bg-[#041e42] text-white'
                      : 'border border-amber-400/50 bg-amber-500/15 text-amber-800'
                  }`}
                >
                  {activeThread.handoffMode === 'Amara Auto' ? '● Amara Auto (Take over)' : '✋ Human Takeover (Resume AI)'}
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto p-5">
                {activeThread.messages.map((m, i) => {
                  const isLead = m.sender === 'lead';
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${isLead ? 'items-start' : 'items-end'}`}
                    >
                      <div
                        className={`max-w-[78%] rounded-[18px] px-4 py-3 text-[13.5px] leading-[1.45] ${
                          isLead
                            ? 'border border-[#dbe4f0] bg-white/90 text-[#041e42]'
                            : m.sender === 'amara'
                              ? 'ai-obsidian-panel text-white'
                              : 'bg-[#2563eb] text-white'
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between gap-3">
                          <span className="font-mono text-[10px] font-bold uppercase opacity-75">
                            {isLead ? activeThread.name : m.sender === 'amara' ? 'Amara AI' : 'You'}
                          </span>
                          {m.confidence && (
                            <span className="rounded-full bg-emerald-400/20 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-emerald-300">
                              {m.confidence}
                            </span>
                          )}
                        </div>
                        <p>{m.text}</p>
                      </div>
                      <span className="mt-1 px-1 font-mono text-[10px] text-[#5a708c]">{m.time}</span>
                    </motion.div>
                  );
                })}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendReply();
                }}
                className="flex items-center gap-2.5 border-t border-[#dbe4f0]/80 p-4"
              >
                <div className="size-8 shrink-0">
                  <OrbitGraphic state={activeThread.handoffMode === 'Amara Auto' ? 'listening' : 'idle'} />
                </div>
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Type a WhatsApp reply to step in manually…"
                  className="h-[44px] flex-1 rounded-[12px] border border-[#dbe4f0] bg-white/85 px-4 text-[13.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
                />
                <button
                  type="submit"
                  className="flex h-[44px] cursor-pointer items-center gap-2 rounded-[12px] bg-[#041e42] px-4 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <span>Send</span>
                  <img alt="" className="size-3.5 brightness-0 invert" src={imgSendIcon} />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-10 text-center">
              <img alt="" className="size-10 opacity-40" src={imgConversationIcon} />
              <p className="mt-3 text-[14px] font-medium text-[#5a708c]">Select a WhatsApp conversation to inspect.</p>
            </div>
          )}
        </div>
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
