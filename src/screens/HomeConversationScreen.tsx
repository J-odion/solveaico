import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import imgMicIcon from '../assets/icon-mic.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { AiNeuralPipeline, AiWaveform } from '../components/AiVisualPrimitives';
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
  'Create an outbound follow-up playbook',
  'Hold VIP bookings for my approval',
  'Open Persona Studio to train Amara',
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
  const [voiceActive, setVoiceActive] = useState(false);
  const [approvalResolved, setApprovalResolved] = useState<'pending' | 'approved' | 'manual'>('pending');
  const [drawerOverride, setDrawerOverride] = useState<boolean | null>(null);
  const [threads, setThreads] = useState<ChatThread[]>([
    {
      id: 'thread-today',
      title: 'Operations & Setup',
      date: 'Today',
      messages: [],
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
          text: 'Guardrail activated. Any lead quoting above ₦3M will be qualified first and queued in Decision Queue before confirming a slot.',
          time: '14:20',
          fn: {
            name: 'set_approval_guardrail',
            status: 'Needs Approval',
            summary: 'VIP threshold > ₦3M routed to Decision Queue',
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
          text: 'Created your 15-minute WhatsApp + SMS reminder template and attached it to your Discovery Call playbook.',
          time: '09:42',
          fn: {
            name: 'prepare_playbook',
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
  const isFullAutopilot = autonomyLevel >= 75;
  const tier = isFullAutopilot ? 'Autopilot' : autonomyLevel >= 35 ? 'Hybrid' : 'Co-Pilot';
  const showInspector = drawerOverride !== null ? drawerOverride : !isFullAutopilot;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeThread.messages.length, activeThreadId]);

  const createNewThread = () => {
    const id = `thread-${Date.now()}`;
    setThreads((prev) => [{ id, title: 'New Session', date: 'Now', messages: [] }, ...prev]);
    setActiveThreadId(id);
  };

  const triggerOrbVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceActive((p) => !p);
      return;
    }
    if (voiceActive) {
      window.speechSynthesis.cancel();
      setVoiceActive(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(`Amara here for ${businessName}. Ready.`);
    u.pitch = 1.06;
    u.onend = () => setVoiceActive(false);
    u.onerror = () => setVoiceActive(false);
    setVoiceActive(true);
    window.speechSynthesis.speak(u);
  };

  const sendPrompt = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let reply = `Applied "${text}" to ${businessName} and synced your workspace.`;
    let fn: ConsoleMsg['fn'] = {
      name: 'update_workspace_rule',
      status: 'Executed',
      summary: text,
      target: 'dashboard-settings',
    };

    if (lower.includes('report') || lower.includes('overview') || lower.includes('status')) {
      reply = `Live ${businessName} report: 2 active personas running in ${tier} (${autonomyLevel}%), 97.8% confidence, 310ms latency, and ${approvalResolved === 'pending' ? '1 VIP booking awaiting sign-off.' : '0 pending decisions.'}`;
      fn = {
        name: 'generate_operations_report',
        status: 'Report',
        summary: `${tier} (${autonomyLevel}%) · 310ms · 97.8% conf`,
        target: 'dashboard-analytics',
      };
    } else if (lower.includes('playbook') || lower.includes('sequence') || lower.includes('follow-up')) {
      reply = 'Prepared a 2-step Call + WhatsApp reminder playbook (15-min window) ready for up to 300 contacts.';
      fn = {
        name: 'prepare_playbook',
        status: 'Executed',
        summary: 'Call + WhatsApp reminder · 300 contact capacity',
        target: 'dashboard-sequences',
      };
    } else if (lower.includes('persona') || lower.includes('train') || lower.includes('voice') || lower.includes('agent')) {
      reply = 'Opening Persona Studio — configure voice quality, personality sliders, training docs, and test live.';
      fn = {
        name: 'open_persona_studio',
        status: 'Executed',
        summary: '5-stage voice & training studio',
        target: 'dashboard-agents',
      };
    } else if (lower.includes('vip') || lower.includes('approv') || lower.includes('hold')) {
      reply = 'Added a Decision Queue guardrail for VIP bookings and custom pricing exceptions.';
      fn = {
        name: 'set_approval_guardrail',
        status: 'Needs Approval',
        summary: 'VIP bookings & pricing routed to Decision Queue',
        target: 'dashboard-approvals',
      };
    }

    playSonicChime('shift');
    const userMsg: ConsoleMsg = { id: `u-${Date.now()}`, sender: 'user', text, time: now };
    const amaraMsg: ConsoleMsg = { id: `a-${Date.now() + 1}`, sender: 'amara', text: reply, time: now, fn };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              title: t.messages.length === 0 ? text.slice(0, 28) : t.title,
              date: 'Now',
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
    <div
      className="ai-aurora relative flex min-h-[calc(100vh-68px)] w-full flex-col lg:flex-row"
      data-node-id="1:2224"
    >
      {/* Left Translucent Session Rail */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-[#dbe4f0]/80 bg-white/65 p-4 backdrop-blur-md lg:w-[252px] lg:border-b-0 lg:border-r">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#4b5e76]">
              Sessions
            </span>
            <button
              type="button"
              onClick={createNewThread}
              className="cursor-pointer rounded-full bg-[#041e42] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              + New
            </button>
          </div>

          <div className="mt-3 flex flex-row gap-1.5 overflow-x-auto lg:flex-col">
            {threads.map((thread) => {
              const selected = thread.id === activeThread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => setActiveThreadId(thread.id)}
                  className={`min-w-[170px] shrink-0 cursor-pointer rounded-[12px] px-3 py-2.5 text-left transition-all lg:min-w-0 ${
                    selected
                      ? 'bg-white text-[#041e42] shadow-[0_4px_14px_-4px_rgba(4,30,66,0.12)] ring-1 ring-[#2563eb]/25'
                      : 'text-[#4b5e76] hover:bg-white/60 hover:text-[#041e42]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[12.5px] font-semibold">{thread.title}</span>
                    <span className="shrink-0 font-mono text-[9.5px] opacity-65">{thread.date}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Autopilot Dial Control */}
        <div className="mt-4 hidden rounded-[14px] bg-[#041e42] p-3.5 text-white shadow-md lg:block">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#93c5fd]">
              Autopilot Dial
            </span>
            <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold">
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
                setDrawerOverride(null);
              }
              onChangeAutonomy(next);
            }}
            aria-label="Autopilot dial"
            className="mt-2.5 w-full cursor-pointer accent-[#60a5fa]"
          />
          <div className="mt-1 flex justify-between font-mono text-[9px] text-[#bfdbfe]">
            <span>Co-Pilot</span>
            <span>Hybrid</span>
            <span>Autopilot</span>
          </div>
        </div>
      </aside>

      {/* Center Open Spatial AI Canvas (No Boxed Cards!) */}
      <div className="relative flex min-w-0 flex-1 flex-col justify-between px-5 pb-6 pt-5 sm:px-8">
        {/* Floating Minimal Top Bar */}
        <div className="mx-auto flex w-full max-w-[820px] flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dbe4f0] bg-white/85 px-3.5 py-1 font-mono text-[10.5px] font-semibold text-[#041e42] shadow-2xs backdrop-blur-md">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            <span>{businessName.toUpperCase()}</span>
            <span className="text-[#94a3b8]">·</span>
            <span className="text-[#2563eb]">{tier.toUpperCase()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('dashboard-agents')}
              className="cursor-pointer rounded-full border border-[#dbe4f0] bg-white/85 px-3.5 py-1.5 text-[12px] font-semibold text-[#041e42] backdrop-blur-md hover:border-[#2563eb]/40 hover:bg-white"
            >
              Persona Studio ↗
            </button>
            <button
              type="button"
              onClick={() => setDrawerOverride(!showInspector)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                showInspector
                  ? 'bg-[#041e42] text-white'
                  : 'border border-[#dbe4f0] bg-white/85 text-[#4b5e76] hover:text-[#041e42]'
              }`}
            >
              {showInspector ? 'Hide live controls' : 'Live controls'}
            </button>
          </div>
        </div>

        {/* Open Spatial Stage / Conversation Stream */}
        <div className="mx-auto my-auto flex w-full max-w-[760px] flex-1 flex-col justify-center py-8">
          {activeThread.messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center text-center"
            >
              <button
                type="button"
                onClick={triggerOrbVoice}
                aria-label="Speak with Amara"
                className="group relative flex size-[128px] cursor-pointer items-center justify-center transition-transform hover:scale-[1.04]"
              >
                <OrbitGraphic state={voiceActive || playingVoice ? 'speaking' : isFullAutopilot ? 'listening' : 'approval'} />
              </button>

              <div className="mt-4 flex h-5 items-center justify-center">
                <AiWaveform active={voiceActive || Boolean(playingVoice)} bars={16} colorClass="bg-[#2563eb]" heightClass="h-4" />
              </div>

              <h1 className="font-display mt-5 text-[30px] font-bold leading-[1.15] text-[#041e42] sm:text-[42px]">
                What shall we <span className="font-editorial font-normal text-[#2563eb]">orchestrate</span> today?
              </h1>
              <p className="mt-2.5 max-w-[500px] text-[15px] text-[#4b5e76]">
                Tap the orb to speak, or prompt Amara below to run reports, launch playbooks, or tune guardrails.
              </p>

              {/* Floating Quick Actions */}
              <div className="mt-7 flex flex-wrap justify-center gap-2">
                {QUICK_PROMPTS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendPrompt(chip)}
                    className="cursor-pointer rounded-full border border-[#dbe4f0] bg-white/90 px-4 py-2 text-[12.5px] font-medium text-[#041e42] shadow-2xs backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[#2563eb]/40 hover:bg-[#eff6ff]"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-5 pb-6">
              {activeThread.messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28 }}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-[18px] px-5 py-3.5 text-[14.5px] leading-[1.55] ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-[#041e42] to-[#1d4ed8] text-white shadow-md'
                        : 'border border-[#dbe4f0]/90 bg-white/95 text-[#041e42] shadow-[0_8px_24px_-12px_rgba(4,30,66,0.12)]'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.fn && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#dbe4f0] bg-[#f4f7fb] px-3.5 py-2 text-[12px]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-[#041e42]/8 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#041e42]">
                            {m.fn.name}()
                          </span>
                          <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1d4ed8]">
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
                  <span className="mt-1.5 px-1 font-mono text-[10px] text-[#4b5e76]">
                    {m.sender === 'user' ? 'You' : 'Amara'} · {m.time}
                  </span>
                </motion.div>
              ))}
              <div ref={endRef} />
            </div>
          )}
        </div>

        {/* Floating Glassmorphic Command Dock */}
        <div className="sticky bottom-4 z-20 mx-auto w-full max-w-[760px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(composer);
            }}
            className="flex items-center gap-2.5 rounded-[18px] border border-[#2563eb]/25 bg-white/92 p-2 shadow-[0_20px_50px_-16px_rgba(4,30,66,0.22)] backdrop-blur-xl focus-within:border-[#2563eb]"
          >
            <button
              type="button"
              onClick={triggerOrbVoice}
              aria-label="Voice prompt"
              className={`flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] transition-all ${
                voiceActive ? 'bg-[#2563eb] text-white' : 'bg-[#f4f7fb] text-[#041e42] hover:bg-[#eff6ff]'
              }`}
            >
              <img alt="" className={`size-[18px] ${voiceActive ? 'brightness-0 invert' : ''}`} src={imgMicIcon} />
            </button>

            <input
              type="text"
              value={composer}
              onChange={(e) => setComposer(e.target.value)}
              placeholder="Tell Amara what to orchestrate, report, or configure…"
              className="h-[42px] flex-1 bg-transparent px-2 text-[14.5px] text-[#041e42] placeholder-[#4b5e76] outline-none"
            />

            <button
              type="submit"
              className="inline-flex h-[42px] shrink-0 cursor-pointer items-center gap-2 rounded-[12px] bg-gradient-to-r from-[#041e42] to-[#1d4ed8] px-5 text-[13.5px] font-semibold text-white shadow-sm transition-all hover:brightness-110"
            >
              <span>Run</span>
              <img alt="" className="size-[13px] brightness-0 invert" src={imgSendIcon} />
            </button>
          </form>
        </div>
      </div>

      {/* Right Slide-Over Live Context Inspector (Opens automatically in Hybrid/Co-Pilot or via toggle) */}
      <AnimatePresence>
        {showInspector && (
          <motion.aside
            key="spatial-inspector"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.28 }}
            className="flex w-full shrink-0 flex-col gap-5 border-t border-[#dbe4f0]/80 bg-white/75 p-5 backdrop-blur-md lg:w-[330px] lg:border-l lg:border-t-0"
          >
            <AiNeuralPipeline activeStage={1} />

            {/* Decision Queue */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">
                  Decision Queue
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard-approvals')}
                  className="cursor-pointer text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                >
                  View all →
                </button>
              </div>

              {approvalResolved === 'pending' ? (
                <div className="mt-2.5 rounded-[14px] border border-[#2563eb]/25 bg-white p-4 shadow-xs">
                  <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1d4ed8]">
                    VIP BOOKING · 96%
                  </span>
                  <p className="mt-2 text-[14px] font-bold text-[#041e42]">Tunde Adeyemi</p>
                  <p className="mt-0.5 text-[12px] text-[#4b5e76]">Friday 11:00am WAT · Brand + Web</p>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playSonicChime('confirm');
                        setApprovalResolved('approved');
                      }}
                      className="flex-1 cursor-pointer rounded-[8px] bg-[#041e42] py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#1d4ed8]"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => setApprovalResolved('manual')}
                      className="cursor-pointer rounded-[8px] border border-[#dbe4f0] bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#041e42]"
                    >
                      Take over
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-2.5 rounded-[12px] border border-emerald-200 bg-emerald-50/80 p-3.5 text-[12.5px] font-medium text-emerald-800">
                  ✓ {approvalResolved === 'approved' ? 'Approved & invite sent.' : 'Switched to manual.'}
                </div>
              )}
            </div>

            {/* Compact Voice Switcher */}
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">
                  Voice Persona
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    onOpenSettingsSection ? onOpenSettingsSection('agents') : onNavigate('dashboard-agents')
                  }
                  className="cursor-pointer text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                >
                  Customize ↗
                </button>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {VOICES.map((v) => {
                  const isPlaying = playingVoice === v.name;
                  return (
                    <button
                      key={v.name}
                      type="button"
                      onClick={() => toggleVoice(v)}
                      className={`flex cursor-pointer items-center justify-between rounded-[10px] border px-2.5 py-2 text-left transition-all ${
                        isPlaying
                          ? 'border-[#2563eb] bg-[#eff6ff]'
                          : 'border-[#dbe4f0] bg-white hover:border-[#2563eb]/35'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-semibold text-[#041e42]">{v.name}</p>
                        <p className="truncate text-[10px] text-[#4b5e76]">{v.accent.split('·')[0]}</p>
                      </div>
                      <span className="text-[9.5px] font-bold text-[#2563eb]">{isPlaying ? '❚❚' : '▶'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
