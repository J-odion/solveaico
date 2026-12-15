import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import imgMicIcon from '../assets/icon-mic.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { AiNeuralPipeline, AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { playSonicChime } from '../utils/sonicChime';
import type { RouteScreen } from '../types/app';
import type { SettingsSectionId } from './SettingsScreen';

const VOICES = [
  { name: 'Adaeze', accent: 'Nigerian · Igbo', pitch: 1.08, sample: 'Hi, I am Amara. Ready to help.' },
  { name: 'Tunde', accent: 'Nigerian · Yoruba', pitch: 0.94, sample: 'Hello, I am Amara. Let us begin.' },
  { name: 'Amina', accent: 'Nigerian · Hausa', pitch: 1.06, sample: 'Hi, I am Amara. Ready to assist.' },
  { name: 'Chidi', accent: 'Nigerian · Pidgin', pitch: 0.96, sample: 'How far! Amara here. Ready.' },
  { name: 'Zuri', accent: 'Kenyan · Warm', pitch: 1.09, sample: 'Hello! Amara here. Ready.' },
  { name: 'Liam', accent: 'Australian · Friendly', pitch: 0.95, sample: 'Hey there, Amara here. Let us go.' },
];

type ConsoleMsg = {
  id: string;
  sender: 'user' | 'amara';
  text: string;
  time: string;
  fn?: { name: string; status: 'Executed' | 'Needs Approval' | 'Report'; summary: string; target?: RouteScreen };
};

type ChatThread = {
  id: string;
  title: string;
  date: string;
  messages: ConsoleMsg[];
};

const QUICK_PROMPTS = [
  'Give me today’s operations report',
  'Create an outbound follow-up sequence',
  'Hold VIP bookings for my approval',
  'Train Amara on new pricing FAQs',
];

export function HomeConversationScreen({
  businessName,
  autonomyLevel,
  onChangeAutonomy,
  onNavigate,
  onOpenSettingsSection,
}: {
  businessName: string;
  autonomyLevel: number;
  onChangeAutonomy: (val: number) => void;
  onNavigate: (screen: RouteScreen) => void;
  onOpenSettingsSection?: (section: SettingsSectionId) => void;
}) {
  const [composer, setComposer] = useState('');
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);
  const [approvalResolved, setApprovalResolved] = useState<'pending' | 'approved' | 'manual'>('pending');
  const [threads, setThreads] = useState<ChatThread[]>([
    {
      id: 'thread-today',
      title: 'Operations & Setup',
      date: 'Today',
      messages: [
        {
          id: 'init-1',
          sender: 'amara',
          text: `I’m online for ${businessName}. Prompt me to inspect reports, configure call/WhatsApp sequences, adjust autonomy, or open the Agent Training Studio.`,
          time: 'Just now',
          fn: {
            name: 'sync_workspace_context',
            status: 'Executed',
            summary: '2 active agents · 3 guardrails · Google & Apple Calendars ready',
            target: 'dashboard-analytics',
          },
        },
      ],
    },
    {
      id: 'thread-vip',
      title: 'VIP Lead Qualification',
      date: 'Yesterday',
      messages: [
        {
          id: 'vip-1',
          sender: 'user',
          text: 'Hold VIP bookings above ₦3M for my approval.',
          time: '14:20',
        },
        {
          id: 'vip-2',
          sender: 'amara',
          text: 'Guardrail activated. Any lead quoting above ₦3M will be qualified first and queued in Approvals before confirming a slot.',
          time: '14:20',
          fn: {
            name: 'set_approval_guardrail',
            status: 'Needs Approval',
            summary: 'VIP threshold > ₦3M routed to Approvals',
            target: 'dashboard-approvals',
          },
        },
      ],
    },
    {
      id: 'thread-wa',
      title: 'WhatsApp Follow-up Flow',
      date: 'Dec 5',
      messages: [
        {
          id: 'wa-1',
          sender: 'user',
          text: 'Draft a 15-minute WhatsApp reminder after outbound calls.',
          time: '09:42',
        },
        {
          id: 'wa-2',
          sender: 'amara',
          text: 'Created your 15-minute WhatsApp + SMS reminder template and attached it to your Discovery Call sequence.',
          time: '09:42',
          fn: {
            name: 'prepare_call_sequence',
            status: 'Executed',
            summary: '15-min WhatsApp reminder attached',
            target: 'dashboard-sequences',
          },
        },
      ],
    },
  ]);
  const [activeThreadId, setActiveThreadId] = useState<string>('thread-today');
  const endRef = useRef<HTMLDivElement | null>(null);

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeThread.messages.length, activeThreadId]);

  const tier = autonomyLevel >= 75 ? 'Autopilot' : autonomyLevel >= 35 ? 'Hybrid' : 'Co-Pilot';
  const isFullAutopilot = autonomyLevel >= 75;

  const createNewThread = () => {
    const id = `thread-${Date.now()}`;
    const newThread: ChatThread = {
      id,
      title: 'New Amara Session',
      date: 'Just now',
      messages: [
        {
          id: `welcome-${Date.now()}`,
          sender: 'amara',
          text: `New session started for ${businessName}. What would you like me to configure or report on?`,
          time: 'Now',
        },
      ],
    };
    setThreads((prev) => [newThread, ...prev]);
    setActiveThreadId(id);
  };

  const sendPrompt = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let reply = `Applied "${text}" to ${businessName} and logged the update.`;
    let fn: ConsoleMsg['fn'] = {
      name: 'update_workspace_rule',
      status: 'Executed',
      summary: text,
      target: 'dashboard-settings',
    };

    if (lower.includes('report') || lower.includes('overview') || lower.includes('status')) {
      reply = `Live ${businessName} report: 2 agents active at ${tier} (${autonomyLevel}%), 97.8% qualification confidence, 310ms avg voice latency, and ${approvalResolved === 'pending' ? '1 VIP booking awaiting your approval.' : '0 pending approvals.'}`;
      fn = {
        name: 'generate_operations_report',
        status: 'Report',
        summary: `Mode: ${tier} (${autonomyLevel}%) · Latency: 310ms`,
        target: 'dashboard-analytics',
      };
    } else if (lower.includes('sequence') || lower.includes('follow-up') || lower.includes('campaign')) {
      reply = 'Prepared a 2-step Call + WhatsApp reminder sequence (15-min window) ready for batch launch up to 300 contacts.';
      fn = {
        name: 'prepare_call_sequence',
        status: 'Executed',
        summary: 'Call + WhatsApp reminder · 300 contact capacity',
        target: 'dashboard-sequences',
      };
    } else if (lower.includes('train') || lower.includes('faq') || lower.includes('voice') || lower.includes('agent')) {
      reply = 'Ready to train Amara. Open the 5-step Agent Creation & Training Studio to upload docs, tune personality, and test voice playback.';
      fn = {
        name: 'open_training_studio',
        status: 'Executed',
        summary: '5-stage creation & training pipeline',
        target: 'dashboard-agents',
      };
    } else if (lower.includes('vip') || lower.includes('approv') || lower.includes('hold')) {
      reply = 'Added a human-in-the-loop approval gate for VIP bookings and custom pricing exceptions.';
      fn = {
        name: 'set_approval_guardrail',
        status: 'Needs Approval',
        summary: 'VIP bookings & pricing exceptions held for sign-off',
        target: 'dashboard-approvals',
      };
    }

    const userMsg: ConsoleMsg = { id: `u-${Date.now()}`, sender: 'user', text, time: now };
    const amaraMsg: ConsoleMsg = { id: `a-${Date.now() + 1}`, sender: 'amara', text: reply, time: now, fn };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              title: t.title === 'New Amara Session' ? text.slice(0, 28) : t.title,
              date: 'Just now',
              messages: [...t.messages, userMsg, amaraMsg],
            }
          : t
      )
    );
    setComposer('');
  };

  const toggleVoice = (v: (typeof VOICES)[number]) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (playingVoice === v.name) {
      window.speechSynthesis.cancel();
      setPlayingVoice(null);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(v.sample);
    u.pitch = v.pitch;
    u.onend = () => setPlayingVoice(null);
    u.onerror = () => setPlayingVoice(null);
    setPlayingVoice(v.name);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="flex flex-col gap-5" data-node-id="1:2224">
      {/* Solve AI Amara Command Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col gap-4 rounded-[20px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-5 text-white shadow-[0_20px_48px_-18px_rgba(4,30,66,0.45)] sm:p-6"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden size-[56px] shrink-0 sm:block">
              <OrbitGraphic state={playingVoice ? 'speaking' : isFullAutopilot ? 'listening' : 'approval'} />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 font-mono text-[10.5px] font-bold tracking-wider text-[#93c5fd]">
                <span className="size-2 animate-pulse rounded-full bg-[#34d399]" />
                AMARA DESK · {businessName.toUpperCase()}
              </div>
              <h1 className="font-display mt-2 text-[22px] font-bold leading-[1.2] sm:text-[28px]">
                Amara runs your operations. You hold the{' '}
                <span className="font-editorial font-normal text-[#93c5fd]">final say.</span>
              </h1>
            </div>
          </div>

          {/* Live Autopilot Dial — physically morphs the canvas & sidebar */}
          <div className="w-full shrink-0 rounded-[14px] border border-white/15 bg-white/10 p-3.5 backdrop-blur-md lg:w-[310px]">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-white">Autopilot Dial</span>
              <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#041e42]">
                {tier} · {autonomyLevel}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={autonomyLevel}
              onChange={(e) => {
                const next = Number(e.target.value);
                if ((autonomyLevel >= 75) !== (next >= 75)) {
                  playSonicChime('shift');
                }
                onChangeAutonomy(next);
              }}
              aria-label="Autopilot dial"
              className="mt-2.5 w-full cursor-pointer accent-[#60a5fa]"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-[#bfdbfe]">
              <span>Co-Pilot (All)</span>
              <span>Hybrid</span>
              <span>Autopilot (Calm)</span>
            </div>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {!isFullAutopilot && (
            <motion.div
              key="neural-pipeline-expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <AiNeuralPipeline activeStage={1} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <AiTelemetryStrip dark />
          <button
            type="button"
            onClick={() => onNavigate('dashboard-agents')}
            className="cursor-pointer rounded-[10px] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#041e42] shadow-xs hover:bg-[#eff6ff]"
          >
            Persona Studio ↗
          </button>
        </div>
      </motion.section>

      {/* Morphing Workspace Grid: Full-width calm console in Autopilot, split with Decision Queue + Voice Studio in Hybrid/Co-Pilot */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Interactive Amara Console WITH Chat History Pane */}
        <motion.div
          layout
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className={`ai-glass-card grid grid-cols-1 overflow-hidden rounded-[18px] md:grid-cols-12 ${
            isFullAutopilot ? 'xl:col-span-12' : 'xl:col-span-8'
          }`}
        >
          {/* Chat History Sidebar Pane */}
          <aside className="flex flex-col border-b border-[#dbe4f0] bg-[#f4f7fb]/90 p-4 md:col-span-4 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#4b5e76]">
                Chat History
              </span>
              <button
                type="button"
                onClick={createNewThread}
                className="cursor-pointer rounded-[7px] bg-[#041e42] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1d4ed8]"
              >
                + New chat
              </button>
            </div>

            <div className="mt-3 flex flex-row gap-1.5 overflow-x-auto md:flex-col">
              {threads.map((thread) => {
                const isSelected = thread.id === activeThread.id;
                const lastText = thread.messages[thread.messages.length - 1]?.text ?? '';
                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => setActiveThreadId(thread.id)}
                    className={`min-w-[180px] shrink-0 cursor-pointer rounded-[10px] border p-2.5 text-left transition-all md:min-w-0 ${
                      isSelected
                        ? 'border-[#2563eb]/40 bg-white shadow-xs'
                        : 'border-transparent bg-transparent hover:bg-white/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12.5px] font-semibold text-[#041e42]">
                        {thread.title}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#4b5e76]">{thread.date}</span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-[11px] text-[#4b5e76]">{lastText}</p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Conversation Pane */}
          <div className="flex flex-col justify-between p-5 md:col-span-8">
            <div>
              <div className="flex items-center justify-between border-b border-[#dbe4f0] pb-3">
                <div>
                  <h2 className="font-display text-[16px] font-bold text-[#041e42]">{activeThread.title}</h2>
                  <p className="text-[11.5px] text-[#4b5e76]">
                    Prompt Amara to inspect reports, configure rules, or launch workflows
                  </p>
                </div>
                <AiWaveform active bars={10} colorClass="bg-[#2563eb]" heightClass="h-4" />
              </div>

              <div className="mt-4 flex max-h-[320px] flex-col gap-3 overflow-y-auto pr-1">
                {activeThread.messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[92%] rounded-[14px] px-4 py-3 text-[13.5px] leading-[1.5] ${
                        m.sender === 'user'
                          ? 'bg-gradient-to-r from-[#041e42] to-[#1d4ed8] text-white'
                          : 'border border-[#dbe4f0] bg-white text-[#041e42] shadow-2xs'
                      }`}
                    >
                      <p>{m.text}</p>
                      {m.fn && (
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#dbe4f0] bg-[#f4f7fb] px-3 py-2 text-[11.5px]">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-[#041e42]/8 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#041e42]">
                              {m.fn.name}()
                            </span>
                            <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 text-[10px] font-bold text-[#1d4ed8]">
                              {m.fn.status}
                            </span>
                            <span className="text-[#4b5e76]">{m.fn.summary}</span>
                          </div>
                          {m.fn.target && (
                            <button
                              type="button"
                              onClick={() => onNavigate(m.fn!.target!)}
                              className="cursor-pointer font-semibold text-[#2563eb] hover:underline"
                            >
                              Open ↗
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    <span className="mt-1 px-1 font-mono text-[10px] text-[#4b5e76]">
                      {m.sender === 'user' ? 'You' : 'Amara'} · {m.time}
                    </span>
                  </motion.div>
                ))}
                <div ref={endRef} />
              </div>
            </div>

            <div className="mt-4 border-t border-[#dbe4f0] pt-4">
              <form
                className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(composer);
                }}
              >
                <div className="flex flex-1 items-center gap-2.5 rounded-[10px] border border-[#cfdbe9] bg-white px-3.5 py-2 focus-within:border-[#2563eb]">
                  <img alt="" className="size-[16px] shrink-0 opacity-70" src={imgMicIcon} />
                  <input
                    type="text"
                    value={composer}
                    onChange={(e) => setComposer(e.target.value)}
                    placeholder="Ask Amara to run a function, pull a report, or update a guardrail…"
                    className="w-full bg-transparent text-[13.5px] text-[#041e42] placeholder-[#4b5e76] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#041e42] to-[#1d4ed8] px-4 text-[13px] font-semibold text-white shadow-xs hover:brightness-110"
                >
                  <span>Run</span>
                  <img alt="" className="size-[13px] brightness-0 invert" src={imgSendIcon} />
                </button>
              </form>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendPrompt(chip)}
                    className="cursor-pointer rounded-full border border-[#dbe4f0] bg-white px-3 py-1 text-[11px] font-medium text-[#041e42] hover:border-[#2563eb]/40 hover:bg-[#eff6ff]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Decision Queue + Voice Studio (Revealed automatically when sliding below Autopilot) */}
        <AnimatePresence>
          {!isFullAutopilot && (
            <motion.div
              key="hybrid-controls-column"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 18 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-5 xl:col-span-4"
            >
              <div className="ai-glass-card rounded-[18px] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[16px] font-bold text-[#041e42]">Decision Queue</h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard-approvals')}
                    className="cursor-pointer text-[12px] font-semibold text-[#2563eb] hover:underline"
                  >
                    Open queue →
                  </button>
                </div>

                {approvalResolved === 'pending' ? (
                  <div className="mt-3 rounded-[12px] border border-[#2563eb]/25 bg-[#eff6ff]/70 p-4">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="rounded-full bg-[#2563eb] px-2.5 py-0.5 font-semibold text-white">
                        VIP Booking · 96% match
                      </span>
                      <span className="font-mono text-[#4b5e76]">4m ago</span>
                    </div>
                    <p className="mt-2 text-[14px] font-semibold text-[#041e42]">
                      Tunde Adeyemi — Friday 11:00am WAT
                    </p>
                    <p className="mt-1 text-[12.5px] leading-[1.45] text-[#4b5e76]">
                      Qualified on WhatsApp for brand + web scope. Held pending your sign-off under {tier} mode.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playSonicChime('confirm');
                          setApprovalResolved('approved');
                        }}
                        className="cursor-pointer rounded-[8px] bg-[#041e42] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#1d4ed8]"
                      >
                        Approve &amp; Send Invite
                      </button>
                      <button
                        type="button"
                        onClick={() => setApprovalResolved('manual')}
                        className="cursor-pointer rounded-[8px] border border-[#dbe4f0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#041e42] hover:bg-[#f4f7fb]"
                      >
                        Take over
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 rounded-[12px] border border-emerald-200 bg-emerald-50/70 p-4 text-[13px] font-medium text-emerald-800">
                    ✓ {approvalResolved === 'approved' ? 'Approved — calendar invite & WhatsApp confirmation dispatched.' : 'Switched Tunde Adeyemi to manual handling.'}
                  </div>
                )}
              </div>

              <div className="ai-glass-card rounded-[18px] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[16px] font-bold text-[#041e42]">Voice &amp; Accent Studio</h2>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSettingsSection ? onOpenSettingsSection('agents') : onNavigate('dashboard-agents')
                    }
                    className="cursor-pointer text-[12px] font-semibold text-[#2563eb] hover:underline"
                  >
                    Change voice ↗
                  </button>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  {VOICES.map((v) => {
                    const isPlaying = playingVoice === v.name;
                    return (
                      <div
                        key={v.name}
                        className={`flex items-center justify-between rounded-[10px] border px-3 py-2.5 transition-all ${
                          isPlaying ? 'border-[#2563eb] bg-[#eff6ff]' : 'border-[#dbe4f0] bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-[#041e42]">{v.name}</p>
                          <p className="text-[11px] text-[#4b5e76]">{v.accent}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleVoice(v)}
                          aria-label={`Preview ${v.name}`}
                          className={`flex size-[28px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[10px] ${
                            isPlaying ? 'bg-[#2563eb] text-white' : 'bg-[#f4f7fb] text-[#041e42]'
                          }`}
                        >
                          {isPlaying ? '❚❚' : '▶'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
