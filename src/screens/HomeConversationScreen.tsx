import { useEffect, useRef, useState } from 'react';
import imgMicIcon from '../assets/icon-mic.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { useWorkspace } from '../context/WorkspaceContext';
import { playVoicePreview, stopVoicePreview } from '../utils/audioPreview';
import type { RouteScreen } from '../types/app';
import type { SettingsSectionId } from './SettingsScreen';

const VOICES = [
  {
    name: 'Adaeze',
    flag: '🇳🇬',
    accent: 'Nigerian · Igbo',
    gender: 'Female',
    sample: 'Hello, this is Amara calling from Northstar Studio. I would love to help schedule your brand discovery call.',
  },
  {
    name: 'Tunde',
    flag: '🇳🇬',
    accent: 'Nigerian · Yoruba',
    gender: 'Male',
    sample: 'Good morning! I am following up on your website enquiry and checking which time works best for you.',
  },
  {
    name: 'Amina',
    flag: '🇳🇬',
    accent: 'Nigerian · Hausa',
    gender: 'Female',
    sample: 'Hi there, thank you for reaching out. Let me confirm your project goals and hold a calendar slot for you.',
  },
  {
    name: 'Chidi',
    flag: '🇳🇬',
    accent: 'Nigerian · Pidgin',
    gender: 'Male',
    sample: 'How far! Amara here from Northstar Studio. Make we lock in your consultation time for this week.',
  },
  {
    name: 'River',
    flag: '🇺🇸',
    accent: 'American',
    gender: 'Male',
    sample: 'Hi, thanks for reaching out. I have qualified your project timeline and prepared two calendar options.',
  },
  {
    name: 'Heath',
    flag: '🇬🇧',
    accent: 'British',
    gender: 'Male',
    sample: 'Good afternoon. I am coordinating your enquiry and awaiting your manager’s confirmation on the retainer.',
  },
];

const QUICK_PROMPTS = [
  'Give me today’s report',
  'Add contact Adaobi Nwosu',
  'Launch follow-up sequence',
  'Approve pending VIP booking',
  'Set autonomy to Supervised',
];

export function HomeConversationScreen({
  businessName,
  onNavigate,
  onOpenSettingsSection,
}: {
  businessName: string;
  onNavigate: (screen: RouteScreen) => void;
  onOpenSettingsSection?: (section: SettingsSectionId) => void;
}) {
  const {
    autonomyLevel,
    autonomyTier,
    setAutonomyLevel,
    approvals,
    pendingApprovalsCount,
    resolveApproval,
    feed,
    conversation,
    clearConversation,
    runAmaraInstruction,
    agents,
    contacts,
  } = useWorkspace();

  const [instruction, setInstruction] = useState('');
  const [playingSample, setPlayingSample] = useState(false);
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => stopVoicePreview();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [conversation.length]);

  const handleInstruction = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    runAmaraInstruction(trimmed);
    setInstruction('');
  };

  const toggleCallPreview = () => {
    if (playingSample) {
      stopVoicePreview();
      setPlayingSample(false);
      return;
    }
    setPlayingVoice(null);
    setPlayingSample(true);
    playVoicePreview(
      `Hi, this is Amara at ${businessName}. Thanks for submitting your enquiry. Before I lock in Friday at 11am, could you share your target launch window?`,
      () => setPlayingSample(false)
    );
  };

  const toggleVoiceSample = (voice: (typeof VOICES)[number]) => {
    if (playingVoice === voice.name) {
      stopVoicePreview();
      setPlayingVoice(null);
      return;
    }
    setPlayingSample(false);
    setPlayingVoice(voice.name);
    playVoicePreview(voice.sample, () => setPlayingVoice(null), {
      pitch: voice.gender === 'Female' ? 1.1 : 0.92,
    });
  };

  const pendingItems = approvals.filter((a) => a.status === 'pending');

  const modeBadgeClass = (mode: 'Autonomous' | 'Needs Approval' | 'Manual Override') => {
    if (mode === 'Autonomous') {
      return 'border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] text-[var(--amara-auto-text)]';
    }
    if (mode === 'Needs Approval') {
      return 'border border-[var(--amara-approval-border)] bg-[var(--amara-approval-bg)] text-[var(--amara-approval-text)]';
    }
    return 'border border-[var(--amara-manual-border)] bg-[var(--amara-manual-bg)] text-[var(--amara-manual-text)]';
  };

  return (
    <div className="flex flex-col gap-5" data-node-id="1:2224">
      {/* Top Hero: Amara Command & Autonomy Hub */}
      <section className="rounded-[16px] border border-[#dde5ef] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="hidden size-[48px] shrink-0 sm:block">
              <OrbitGraphic maskSize="40px 40px" maskPosition="-2px -4px" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--amara-auto-text)]">
                  <span className="amara-pulse inline-block size-[6px] rounded-full bg-emerald-500" />
                  Amara Operating · {businessName}
                </span>
                <span className="rounded-full bg-[#f0f4f9] px-2.5 py-0.5 text-[11px] font-medium text-[#536477]">
                  {agents.filter((a) => a.enabled).length} active agents · {contacts.length} contacts synced
                </span>
              </div>
              <h1 className="mt-2 text-[24px] font-medium leading-[1.25] text-[#062f65] sm:text-[28px]">
                Prompt Amara to run functions. Approve what matters.
              </h1>
              <p className="mt-1 text-[13.5px] text-[#536477]">
                Converse with Amara to inspect reports, add contacts, launch sequences, or tune autonomy in real time.
              </p>
            </div>
          </div>

          {/* Live Autonomy Dial */}
          <div className="w-full shrink-0 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9]/70 p-4 lg:w-[320px]">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#062f65]">Autonomy Level</span>
              <span className="rounded-full bg-[#062f65] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                {autonomyTier} · {autonomyLevel}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={autonomyLevel}
              onChange={(e) => setAutonomyLevel(Number(e.target.value))}
              aria-label="Autonomy level"
              className="mt-3 w-full cursor-pointer accent-[#062f65]"
            />
            <div className="mt-1 flex justify-between text-[10.5px] font-medium text-[#536477]">
              <span>Supervised</span>
              <span>Balanced</span>
              <span>Autonomous</span>
            </div>
          </div>
        </div>

        {/* Conversational Agent Prompting Thread */}
        <div className="mt-5 rounded-[14px] border border-[#dde5ef] bg-[#f8fafc] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[12px] font-semibold text-[#062f65]">
              Amara Function Console ({conversation.length} messages)
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dashboard-analytics')}
                className="cursor-pointer text-[12px] font-medium text-[#062f65] hover:underline"
              >
                Open full report →
              </button>
              <button
                type="button"
                onClick={clearConversation}
                className="cursor-pointer text-[11.5px] text-[#536477] hover:text-[#062f65]"
              >
                Reset thread
              </button>
            </div>
          </div>

          <div className="flex max-h-[270px] flex-col gap-3 overflow-y-auto pr-1">
            {conversation.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-[12px] px-4 py-2.5 text-[13.5px] leading-[1.45] ${
                    msg.sender === 'user'
                      ? 'bg-[#062f65] text-white'
                      : 'border border-[#dde5ef] bg-white text-[#062f65]'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.functionCall && (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[#dde5ef] bg-[#f0f4f9]/70 px-3 py-2 text-[11.5px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#062f65]/10 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#062f65]">
                          {msg.functionCall.name}()
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            msg.functionCall.status === 'Needs Approval'
                              ? 'bg-[var(--amara-approval-bg)] text-[var(--amara-approval-text)]'
                              : 'bg-[var(--amara-auto-bg)] text-[var(--amara-auto-text)]'
                          }`}
                        >
                          {msg.functionCall.status}
                        </span>
                        <span className="text-[#536477]">{msg.functionCall.summary}</span>
                      </div>
                      {msg.functionCall.targetScreen && (
                        <button
                          type="button"
                          onClick={() => onNavigate(msg.functionCall!.targetScreen!)}
                          className="cursor-pointer font-semibold text-[#062f65] hover:underline"
                        >
                          Inspect ↗
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <span className="mt-1 px-1 text-[10.5px] text-[#536477]">
                  {msg.sender === 'user' ? 'You' : 'Amara'} · {msg.timestamp}
                </span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Prompt Composer */}
          <form
            className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center"
            onSubmit={(e) => {
              e.preventDefault();
              handleInstruction(instruction);
            }}
          >
            <div className="flex flex-1 items-center gap-3 rounded-[10px] border border-[#c7d3e3] bg-white px-3.5 py-2 focus-within:border-[#062f65]">
              <img alt="" className="size-[17px] shrink-0 opacity-75" src={imgMicIcon} />
              <input
                type="text"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="Prompt Amara (e.g. “Give me today’s report”, “Add contact Chidi”, “Launch sequence”)…"
                className="w-full bg-transparent text-[13.5px] text-[#062f65] placeholder-[#536477] outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#062f65] px-5 text-[13px] font-medium text-white hover:opacity-90"
            >
              <span>Run with Amara</span>
              <img alt="" className="size-[13px] brightness-0 invert" src={imgSendIcon} />
            </button>
          </form>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-[#536477]">Quick prompts:</span>
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleInstruction(chip)}
                className="cursor-pointer rounded-full border border-[#dde5ef] bg-white px-3 py-1 text-[11px] text-[#062f65] hover:bg-[#f0f4f9]"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main 3-Column Operational Grid */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Needs Approval Queue */}
        <div className="flex flex-col gap-4 xl:col-span-5">
          <div className="flex flex-1 flex-col rounded-[14px] border border-[#dde5ef] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[16px] font-medium text-[#062f65]">Needs your approval</h2>
                <p className="text-[12px] text-[#536477]">
                  Exceptions paused by your {autonomyTier} rule
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dashboard-approvals')}
                className="cursor-pointer text-[12px] font-medium text-[#062f65] underline underline-offset-2 hover:opacity-75"
              >
                Open queue ({pendingApprovalsCount})
              </button>
            </div>

            {pendingItems.length === 0 ? (
              <div className="mt-4 rounded-[12px] border border-[var(--amara-auto-border)] bg-[var(--amara-auto-bg)] p-4 text-[13px] text-[var(--amara-auto-text)]">
                All caught up — Amara has no blocked actions waiting for your sign-off.
              </div>
            ) : (
              <div className="mt-4 flex flex-col gap-3">
                {pendingItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[12px] border border-[var(--amara-approval-border)] bg-[var(--amara-approval-bg)]/45 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--amara-approval-border)] bg-[var(--amara-approval-bg)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--amara-approval-text)]">
                        {item.channel} · Needs Approval
                      </span>
                      <span className="text-[11px] text-[#536477]">{item.requestedAt}</span>
                    </div>
                    <p className="mt-2 text-[14px] font-medium text-[#062f65]">{item.title}</p>
                    <p className="mt-1 text-[12.5px] leading-[1.45] text-[#536477]">{item.summary}</p>
                    <p className="mt-2 text-[11.5px] font-medium text-[#062f65]">
                      Proposed: {item.proposedAction}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => resolveApproval(item.id, 'approved')}
                        className="cursor-pointer rounded-[8px] bg-[#062f65] px-3 py-1.5 text-[12px] font-medium text-white hover:opacity-90"
                      >
                        Approve &amp; Execute
                      </button>
                      <button
                        type="button"
                        onClick={() => resolveApproval(item.id, 'manual')}
                        className="cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-3 py-1.5 text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                      >
                        Take over manually
                      </button>
                      <button
                        type="button"
                        onClick={() => resolveApproval(item.id, 'hold')}
                        className="cursor-pointer rounded-[8px] px-2.5 py-1.5 text-[12px] text-[#536477] hover:text-[#062f65]"
                      >
                        Hold
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Live Autonomous Feed */}
        <div className="flex flex-col gap-4 xl:col-span-4">
          <div className="flex flex-1 flex-col rounded-[14px] border border-[#dde5ef] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[16px] font-medium text-[#062f65]">Handled by Amara</h2>
                <p className="text-[12px] text-[#536477]">Recent setup &amp; autonomous actions</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dashboard-analytics')}
                className="cursor-pointer text-[12px] font-medium text-[#062f65] underline underline-offset-2 hover:opacity-75"
              >
                Insights
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              {feed.slice(0, 5).map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-[10px] border border-[#dde5ef] bg-[#f8fafc]/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${modeBadgeClass(entry.mode)}`}>
                      {entry.mode}
                    </span>
                    <span className="text-[11px] text-[#536477]">{entry.timestamp}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-medium text-[#062f65]">{entry.title}</p>
                  <p className="mt-0.5 text-[12px] text-[#536477]">{entry.detail}</p>
                  {entry.targetScreen && (
                    <button
                      type="button"
                      onClick={() => onNavigate(entry.targetScreen!)}
                      className="mt-2 cursor-pointer text-[11.5px] font-medium text-[#062f65] hover:underline"
                    >
                      Inspect →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Voice & Channel Readiness */}
        <div className="flex flex-col gap-4 xl:col-span-3">
          <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
            <h2 className="text-[15px] font-medium text-[#062f65]">Hear Amara in action</h2>
            <div className="mt-3 flex items-center gap-3 rounded-[10px] bg-[#f0f4f9] p-3">
              <button
                type="button"
                onClick={toggleCallPreview}
                aria-label={playingSample ? 'Pause call preview' : 'Play call preview'}
                className="flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#062f65] text-[11px] text-white"
              >
                {playingSample ? '❚❚' : '▶'}
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-[#062f65]">Discovery qualification</span>
                  <span className="text-[11px] text-[#536477]">{playingSample ? 'Playing' : '0:12'}</span>
                </div>
                <div className="mt-2 h-[3px] w-full overflow-hidden rounded bg-[#dde5ef]">
                  <div className={`h-full bg-[#062f65] transition-all ${playingSample ? 'w-3/4' : 'w-1/4'}`} />
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-[13px] font-medium text-[#062f65]">Voice profiles</p>
              <button
                type="button"
                onClick={() => onOpenSettingsSection?.('agents')}
                className="cursor-pointer text-[11.5px] text-[#536477] hover:text-[#062f65]"
              >
                Configure →
              </button>
            </div>
            <div className="mt-2.5 flex flex-col gap-1.5">
              {VOICES.map((voice) => {
                const isPlaying = playingVoice === voice.name;
                return (
                  <div
                    key={voice.name}
                    className="flex items-center justify-between rounded-[8px] border border-[#dde5ef] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-medium text-[#062f65]">
                        {voice.flag} {voice.name}
                      </p>
                      <p className="text-[10.5px] text-[#536477]">{voice.accent}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleVoiceSample(voice)}
                      aria-label={isPlaying ? `Stop ${voice.name}` : `Preview ${voice.name}`}
                      className={`flex size-[26px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[10px] ${
                        isPlaying ? 'bg-[#062f65] text-white' : 'bg-[#f0f4f9] text-[#062f65]'
                      }`}
                    >
                      {isPlaying ? '❚❚' : '▶'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[14px] border border-[#dde5ef] bg-white p-5">
            <h2 className="text-[15px] font-medium text-[#062f65]">Quick channel jump</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { label: 'WhatsApp', screen: 'dashboard-whatsapp' as RouteScreen },
                { label: 'Call logs', screen: 'dashboard-calls' as RouteScreen },
                { label: 'Calendars', screen: 'dashboard-calendars' as RouteScreen },
                { label: 'Sequences', screen: 'dashboard-sequences' as RouteScreen },
              ].map((btn) => (
                <button
                  key={btn.screen}
                  type="button"
                  onClick={() => onNavigate(btn.screen)}
                  className="cursor-pointer rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] px-3 py-2 text-left text-[12.5px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                >
                  {btn.label} ↗
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
