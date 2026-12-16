import { useState } from 'react';
import { motion } from 'motion/react';
import imgCallsIcon from '../assets/icon-calls.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import { AiWaveform } from '../components/AiVisualPrimitives';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';

type CallRecord = {
  id: string;
  contact: string;
  phone: string;
  direction: 'Inbound' | 'Outbound';
  status: 'Completed' | 'Missed';
  outcome: 'Booked' | 'Qualified' | 'Pending';
  duration: string;
  time: string;
  confidence: string;
  voiceUsed: string;
  summary: string;
  nextStep: string;
  audioSample: string;
};

const INITIAL_CALLS: CallRecord[] = [
  {
    id: 'CALL-8421',
    contact: 'Chidi Okafor',
    phone: '+234 803 412 8890',
    direction: 'Inbound',
    status: 'Completed',
    outcome: 'Booked',
    duration: '2:18',
    time: 'Today, 09:14',
    confidence: '98.2%',
    voiceUsed: 'Adaeze · Studio HD',
    summary: 'Qualified brand identity + web scope (₦2.8M budget, 4-week timeline) and confirmed tomorrow 10:00am WAT.',
    nextStep: 'Google Calendar invite & WhatsApp reminder scheduled',
    audioSample: 'Hello Chidi, your discovery call is confirmed for tomorrow at 10 AM.',
  },
  {
    id: 'CALL-8420',
    contact: 'Zainab Bello',
    phone: '+44 7700 900412',
    direction: 'Outbound',
    status: 'Completed',
    outcome: 'Qualified',
    duration: '3:04',
    time: 'Today, 08:42',
    confidence: '96.5%',
    voiceUsed: 'Tunde · Low-Latency',
    summary: 'Followed up on website redesign enquiry. Requested multi-page deliverables PDF before locking Friday slot.',
    nextStep: 'Follow-up WhatsApp message queued for 15 mins',
    audioSample: 'Good morning Zainab, following up on your website redesign enquiry.',
  },
  {
    id: 'CALL-8419',
    contact: 'Tunde Adeyemi',
    phone: '+234 812 554 0091',
    direction: 'Inbound',
    status: 'Completed',
    outcome: 'Pending',
    duration: '1:52',
    time: 'Yesterday, 17:20',
    confidence: '94.8%',
    voiceUsed: 'Adaeze · Studio HD',
    summary: 'VIP enterprise retainer enquiry (₦4.5M). Held Friday 11:00am WAT and routed to Approvals per pricing rule.',
    nextStep: 'Awaiting your 1-click sign-off in Approvals',
    audioSample: 'Thank you Tunde. I have held Friday at 11 AM pending quick confirmation.',
  },
  {
    id: 'CALL-8418',
    contact: 'Kemi Adeyemi',
    phone: '+234 809 555 0118',
    direction: 'Outbound',
    status: 'Missed',
    outcome: 'Pending',
    duration: '0:00',
    time: 'Yesterday, 14:05',
    confidence: '—',
    voiceUsed: 'Chidi · Low-Latency',
    summary: 'No answer on first attempt. Amara automatically sent a polite WhatsApp check-in with booking options.',
    nextStep: 'Retry scheduled for tomorrow 11:00am WAT',
    audioSample: 'Missed call retry queued with WhatsApp check-in.',
  },
];

export function CallHistoryScreen() {
  const [search, setSearch] = useState('');
  const [direction, setDirection] = useState('All directions');
  const [status, setStatus] = useState('All statuses');
  const [outcome, setOutcome] = useState('All outcomes');
  const [selectedId, setSelectedId] = useState<string>(INITIAL_CALLS[0].id);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const clearFilters = () => {
    setSearch('');
    setDirection('All directions');
    setStatus('All statuses');
    setOutcome('All outcomes');
  };

  const filtered = INITIAL_CALLS.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.contact.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q);
    const matchesDir = direction === 'All directions' || c.direction === direction;
    const matchesStatus = status === 'All statuses' || c.status === status;
    const matchesOutcome = outcome === 'All outcomes' || c.outcome === outcome;
    return matchesSearch && matchesDir && matchesStatus && matchesOutcome;
  });

  const activeCall = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const togglePlayback = (call: CallRecord) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (playingId === call.id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(call.audioSample);
    u.rate = 1.02;
    u.onend = () => setPlayingId(null);
    u.onerror = () => setPlayingId(null);
    setPlayingId(call.id);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="pb-24" data-node-id="1:2943">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
            VOICE TELEMETRY &amp; RECORDINGS
          </p>
          <h1 className="font-display mt-1 text-[30px] font-bold leading-[1.2] text-[#041e42]">
            Call History
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Inspect live AI call summaries, outcomes, confidence scores, and audio playback.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-[10px] border border-[#dbe4f0] bg-white px-3.5 py-2">
            <span className="font-mono text-[10.5px] text-[#4b5e76]">RATE </span>
            <span className="font-mono text-[14px] font-bold text-[#041e42]">$0.37/min</span>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            aria-label="Reset call filters"
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[10px] border border-[#dbe4f0] bg-white hover:bg-[#eff6ff]"
          >
            <img alt="" className="size-[17px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by contact, phone, or call ID…"
          className="h-[38px] w-full rounded-[10px] border border-[#dbe4f0] bg-white px-3.5 text-[13px] text-[#041e42] placeholder-[#4b5e76] outline-none focus:border-[#2563eb] sm:w-[270px]"
        />
        <ThemedSelect
          ariaLabel="Direction"
          value={direction}
          options={['All directions', 'Inbound', 'Outbound']}
          onChange={setDirection}
        />
        <ThemedSelect
          ariaLabel="Status"
          value={status}
          options={['All statuses', 'Completed', 'Missed']}
          onChange={setStatus}
        />
        <ThemedSelect
          ariaLabel="Outcome"
          value={outcome}
          options={['All outcomes', 'Booked', 'Qualified', 'Pending']}
          onChange={setOutcome}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="ai-glass-card mt-6 flex min-h-[240px] flex-col items-center justify-center rounded-[18px] p-8 text-center">
          <div className="flex size-[56px] items-center justify-center rounded-full bg-[#eff6ff]">
            <img alt="" className="size-[26px]" src={imgCallsIcon} />
          </div>
          <h2 className="font-display mt-4 text-[20px] font-bold text-[#041e42]">No matching calls</h2>
          <p className="mt-1 text-[13.5px] text-[#4b5e76]">Try clearing your filters to view recent calls.</p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Call List */}
          <div className="ai-glass-card flex flex-col divide-y divide-[#dbe4f0] overflow-hidden rounded-[18px] lg:col-span-6">
            {filtered.map((call) => {
              const selected = activeCall?.id === call.id;
              return (
                <button
                  key={call.id}
                  type="button"
                  onClick={() => setSelectedId(call.id)}
                  className={`flex cursor-pointer flex-col gap-1.5 p-4 text-left transition-colors ${
                    selected ? 'bg-[#eff6ff]' : 'bg-white/60 hover:bg-[#f4f7fb]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[14.5px] font-bold text-[#041e42]">{call.contact}</span>
                      <span className="font-mono text-[10.5px] text-[#4b5e76]">{call.id}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#4b5e76]">{call.time}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#4b5e76]">
                    <span>{call.phone} · {call.direction} ({call.duration})</span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          call.outcome === 'Booked'
                            ? 'bg-emerald-50 text-emerald-700'
                            : call.outcome === 'Qualified'
                              ? 'bg-[#eff6ff] text-[#1d4ed8]'
                              : 'bg-[#f4f7fb] text-[#4b5e76]'
                        }`}
                      >
                        {call.outcome}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right AI Call Inspector */}
          {activeCall && (
            <motion.div
              key={activeCall.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="ai-glass-card flex flex-col justify-between gap-5 rounded-[18px] p-6 lg:col-span-6"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dbe4f0] pb-4">
                  <div>
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2563eb]">
                      {activeCall.direction} · {activeCall.id}
                    </p>
                    <h2 className="font-display mt-1 text-[22px] font-bold text-[#041e42]">
                      {activeCall.contact}
                    </h2>
                    <p className="text-[13px] text-[#4b5e76]">{activeCall.phone}</p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-[#eff6ff] px-3 py-1 font-mono text-[11px] font-bold text-[#1d4ed8]">
                      {activeCall.outcome}
                    </span>
                    <p className="mt-1.5 font-mono text-[11px] text-[#4b5e76]">
                      Confidence: {activeCall.confidence}
                    </p>
                  </div>
                </div>

                {/* Audio Player */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-gradient-to-r from-[#041e42] to-[#1d4ed8] p-4 text-white">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => togglePlayback(activeCall)}
                      aria-label="Play call recording"
                      className="flex size-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[12px] font-bold text-[#041e42]"
                    >
                      {playingId === activeCall.id ? '❚❚' : '▶'}
                    </button>
                    <div>
                      <p className="text-[13px] font-semibold">Call Recording ({activeCall.duration})</p>
                      <p className="font-mono text-[10.5px] text-[#bfdbfe]">{activeCall.voiceUsed}</p>
                    </div>
                  </div>
                  <AiWaveform active={playingId === activeCall.id} bars={12} colorClass="bg-[#60a5fa]" heightClass="h-4" />
                </div>

                {/* AI Summary & Next Step */}
                <div className="mt-4 flex flex-col gap-3">
                  <div className="rounded-[12px] border border-[#dbe4f0] bg-white p-4">
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#4b5e76]">
                      AMARA CALL SUMMARY
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#041e42]">{activeCall.summary}</p>
                  </div>
                  <div className="rounded-[12px] border border-[#2563eb]/20 bg-[#eff6ff]/70 p-4">
                    <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                      AUTOMATED NEXT STEP
                    </p>
                    <p className="mt-1 text-[13.5px] font-medium text-[#041e42]">{activeCall.nextStep}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      <AmaraLiveWidget />
    </div>
  );
}
