import { useState } from 'react';
import imgMicIcon from '../assets/icon-mic.svg';
import imgSpeakerIcon from '../assets/icon-speaker.svg';
import imgKeyboardIcon from '../assets/icon-keyboard.svg';
import imgEndIcon from '../assets/icon-end.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { AiNeuralPipeline, AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import type { RouteScreen } from '../types/app';
import type { SettingsSectionId } from './SettingsScreen';

const VOICES = [
  { name: 'Adaeze', flag: '🇳🇬', accent: 'Nigerian · Igbo', gender: 'Female' },
  { name: 'Tunde', flag: '🇳🇬', accent: 'Nigerian · Yoruba', gender: 'Male' },
  { name: 'Amina', flag: '🇳🇬', accent: 'Nigerian · Hausa', gender: 'Female' },
  { name: 'Chidi', flag: '🇳🇬', accent: 'Nigerian · Pidgin', gender: 'Male' },
  { name: 'River', flag: '🇺🇸', accent: 'American', gender: 'Male' },
  { name: 'Heath', flag: '🇬🇧', accent: 'British', gender: 'Male' },
];

const SAMPLE_TRANSCRIPT = [
  { speaker: 'Lead', text: 'Hi, it' },
  { speaker: 'Rep', text: 'Hi, it’s Victoria at the clinic. What can I do for you?' },
  { speaker: 'Lead', text: 'Hi' },
  { speaker: 'Rep', text: 'Hi.' },
  { speaker: 'Lead', text: 'Hello. I’m so sorry that I haven’t answered your calls' },
  { speaker: 'Rep', text: 'Oh, no worries at all.' },
  { speaker: 'Lead', text: 'I did it late at night. I was sat in the clinic waiting room and missed your call.' },
  { speaker: 'Rep', text: 'Oh, I’m so sorry to hear that. Let’s get you booked right now.' },
];

type ChatMsg = { sender: 'amara' | 'user'; text: string };

export function HomeConversationScreen({
  businessName,
  onNavigate,
  onOpenSettingsSection,
}: {
  businessName: string;
  onNavigate: (screen: RouteScreen) => void;
  onOpenSettingsSection?: (section: SettingsSectionId) => void;
}) {
  const [conversationOpen, setConversationOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      sender: 'amara',
      text: `Hey, great to meet you! I’m Amara, your AI sales manager for ${businessName}. Say where to go or what to find.`,
    },
  ]);
  const [composer, setComposer] = useState('');
  const [playingSample, setPlayingSample] = useState(false);
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);
  const [repStepsDone, setRepStepsDone] = useState<number[]>([0, 1, 2]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setConversationOpen(true);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      {
        sender: 'amara',
        text: `Got it — "${trimmed}". Let’s handle that right now or test it on a practice call.`,
      },
    ]);
    setComposer('');
  };

  const toggleRepStep = (idx: number) => {
    setRepStepsDone((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const toggleSampleAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setPlayingSample((p) => !p);
      return;
    }
    if (playingSample) {
      window.speechSynthesis.cancel();
      setPlayingSample(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      `Hi, this is Amara at ${businessName}. I have reviewed your enquiry and can hold a discovery slot for you.`
    );
    u.rate = 1;
    u.pitch = 1.05;
    u.onend = () => setPlayingSample(false);
    u.onerror = () => setPlayingSample(false);
    setPlayingSample(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="flex flex-col gap-5" data-node-id="1:2224">
      {/* Solve AI Amara Command Hero */}
      <div className="flex flex-col gap-4 rounded-[18px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-5 text-white shadow-[0_18px_44px_-16px_rgba(4,30,66,0.4)]">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 text-[10.5px] font-bold tracking-wider text-[#93c5fd]">
              <span className="size-2 animate-pulse rounded-full bg-[#34d399]" />
              AMARA WORKSPACE · {businessName.toUpperCase()}
            </div>
            <h1 className="font-display mt-2 text-[22px] font-bold leading-[1.2] sm:text-[26px]">
              Amara handles setup &amp; conversations. You hold approval.
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('dashboard-agents')}
              className="cursor-pointer rounded-[10px] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#041e42] shadow-xs hover:bg-[#eff6ff]"
            >
              Agent &amp; Training Studio ↗
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard-approvals')}
              className="cursor-pointer rounded-[10px] border border-white/20 bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-white/20"
            >
              Approvals Queue
            </button>
            <button
              type="button"
              onClick={() => onNavigate('welcome-solve')}
              className="cursor-pointer rounded-[10px] border border-white/15 px-3.5 py-2 text-[12px] font-medium text-[#bfdbfe] hover:text-white"
            >
              Welcome tour
            </button>
          </div>
        </div>

        <AiNeuralPipeline activeStage={1} />
        <AiTelemetryStrip dark />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      {/* Left Column */}
      <div className="flex flex-col gap-4 xl:col-span-3">
        <div className="flex flex-1 flex-col rounded-[14px] border border-[#dbe4f0] bg-white p-[18px] shadow-[0_8px_24px_-14px_rgba(4,30,66,0.1)]">
          <h2 className="text-[14px] font-semibold text-[#041e42]">Hear a real call</h2>
          <div className="mt-3 flex items-center gap-3 rounded-[10px] bg-[#f4f7fb] p-3">
            <button
              type="button"
              onClick={toggleSampleAudio}
              className="flex size-[32px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#041e42] text-[11px] text-white"
            >
              {playingSample ? '❚❚' : '▶'}
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-medium text-[#062f65]">Beauty clinic</span>
                <span className="text-[11px] text-[#536477]">2:55</span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="h-[3px] flex-1 overflow-hidden rounded bg-[#dde5ef]">
                  <div className={`h-full bg-[#2563eb] transition-all ${playingSample ? 'w-2/3' : 'w-1/4'}`} />
                </div>
                {playingSample && <AiWaveform active bars={8} colorClass="bg-[#2563eb]" heightClass="h-3.5" />}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-1 flex-col gap-3 overflow-y-auto pr-1 text-[12px]">
            {SAMPLE_TRANSCRIPT.map((line, i) => (
              <div key={i}>
                <p className="text-[11px] font-medium text-[#536477]">{line.speaker}</p>
                <p className="mt-0.5 leading-[1.45] text-[#062f65]">{line.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[18px]">
          <h2 className="text-[14px] font-medium text-[#062f65]">Try asking Amara</h2>
          <div className="mt-3 flex flex-col gap-2">
            {[
              { label: 'Open call history.', action: () => onNavigate('dashboard-calls') },
              { label: 'Build me a new rep.', action: () => onNavigate('dashboard-agents') },
              { label: 'How many minutes are left?', action: () => sendMessage('How many minutes are left?') },
            ].map((prompt) => (
              <button
                key={prompt.label}
                type="button"
                onClick={prompt.action}
                className="flex cursor-pointer items-center gap-2.5 rounded-[8px] px-2 py-2 text-left text-[13px] text-[#062f65] transition-colors hover:bg-[#f0f4f9]"
              >
                <img alt="" className="size-[15px] shrink-0 opacity-75" src={imgMicIcon} />
                <span>{prompt.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Center Column — Stage or Active Conversation */}
      <div className="flex min-h-[680px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white xl:col-span-6">
        {!conversationOpen ? (
          <div className="relative flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
            <h1 className="text-[28px] font-semibold tracking-tight text-[#062f65] sm:text-[32px]">
              Meet Amara, your AI sales manager
            </h1>
            <p className="mt-2 text-[14px] text-[#536477]">Say where to go or what to find.</p>

            {/* Concentric Orbit Stage */}
            <div className="relative my-10 flex size-[240px] items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-[#dde5ef]/60" />
              <span className="absolute inset-4 rounded-full border border-[#dde5ef]/75" />
              <span className="absolute inset-8 rounded-full border border-[#dde5ef]" />
              <div className="relative size-[128px]">
                <OrbitGraphic maskSize="96px 96px" maskPosition="-9px -14px" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConversationOpen(true)}
              className="cursor-pointer rounded-full border border-[#dde5ef] bg-[#062f65] px-6 py-2.5 text-[14px] font-medium text-white shadow-sm transition-transform hover:scale-[1.02]"
            >
              Talk to Amara
            </button>

            <div className="mt-6 w-full max-w-[340px] rounded-[12px] border border-[#dde5ef] bg-[#f8fafc] px-5 py-4">
              <p className="text-[13px] text-[#062f65]">
                Your setup for <span className="font-semibold">Amara</span> is saved.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('dashboard-agents')}
                className="mt-3 h-[34px] cursor-pointer rounded-[8px] bg-[#2563eb] px-4 text-[13px] font-medium text-white hover:bg-[#1d4ed8]"
              >
                Resume setup
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-[#dde5ef] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="size-[44px] shrink-0">
                  <OrbitGraphic maskSize="34px 34px" maskPosition="-3px -5px" />
                </div>
                <div>
                  <p className="text-[16px] font-medium text-[#062f65]">Amara</p>
                  <p className="text-[12px] text-[#536477]">Listening</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConversationOpen(false)}
                  className="mr-1 cursor-pointer rounded-[8px] border border-[#dde5ef] px-2.5 py-1 text-[12px] font-medium text-[#536477] hover:text-[#062f65]"
                >
                  ← Stage
                </button>
                {[
                  { icon: imgMicIcon, label: 'Mic', bg: 'bg-[#f0f4f9]' },
                  { icon: imgSpeakerIcon, label: 'Speaker', bg: 'bg-[#f0f4f9]' },
                  { icon: imgKeyboardIcon, label: 'Keyboard', bg: 'bg-[#f0f4f9]' },
                  { icon: imgEndIcon, label: 'End', bg: 'bg-[#fcebed]' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    aria-label={btn.label}
                    onClick={() => {
                      if (btn.label === 'End') setConversationOpen(false);
                    }}
                    className={`flex size-[32px] cursor-pointer items-center justify-center rounded-full ${btn.bg}`}
                  >
                    <img alt="" className="size-[16px]" src={btn.icon} />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-end gap-4 p-5">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-[12px] px-4 py-3 text-[14px] leading-[1.45] ${
                    m.sender === 'user'
                      ? 'self-end bg-[#062f65] text-white'
                      : 'self-start bg-[#f0f4f9] text-[#062f65]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <form
              className="m-4 flex h-[48px] items-center gap-3 rounded-[10px] border border-[#dde5ef] bg-white px-4"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(composer);
              }}
            >
              <input
                type="text"
                value={composer}
                onChange={(e) => setComposer(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 bg-transparent text-[14px] text-[#062f65] placeholder-[#536477] outline-none"
              />
              <button type="submit" aria-label="Send message" className="cursor-pointer">
                <img alt="" className="size-[20px]" src={imgSendIcon} />
              </button>
            </form>
          </>
        )}
      </div>

      {/* Right Column */}
      <div className="flex flex-col gap-4 xl:col-span-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Agents', icon: '⚡', color: 'text-[#eab308]', action: () => onNavigate('dashboard-agents') },
            { label: 'Roadmap', icon: '★', color: 'text-[#2563eb]', action: () => onNavigate('dashboard-roadmap') },
            {
              label: 'Refer & Earn',
              icon: '✦',
              color: 'text-[#16a34a]',
              action: () =>
                onOpenSettingsSection ? onOpenSettingsSection('refer-earn') : onNavigate('dashboard-settings'),
            },
            {
              label: 'API & MCP',
              icon: '◈',
              color: 'text-[#7c3aed]',
              action: () =>
                onOpenSettingsSection ? onOpenSettingsSection('api-mcp') : onNavigate('dashboard-settings'),
            },
            {
              label: 'Notifications',
              icon: '🔔',
              color: 'text-[#ec4899]',
              action: () =>
                onOpenSettingsSection ? onOpenSettingsSection('notifications') : onNavigate('dashboard-settings'),
            },
            {
              label: 'Connections',
              icon: '🔗',
              color: 'text-[#0ea5e9]',
              action: () =>
                onOpenSettingsSection ? onOpenSettingsSection('connections') : onNavigate('dashboard-settings'),
            },
            { label: 'Docs', icon: '▤', color: 'text-[#3b82f6]', action: () => onNavigate('dashboard-guide') },
          ].map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={link.action}
              className="flex h-[36px] cursor-pointer items-center justify-between rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
            >
              <span className="flex items-center gap-1.5">
                <span className={`text-[12px] ${link.color}`}>{link.icon}</span>
                <span>{link.label}</span>
              </span>
              <span className="text-[#536477]">↗</span>
            </button>
          ))}
        </div>

        <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[18px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="size-[26px] shrink-0">
                <OrbitGraphic maskSize="20px 20px" maskPosition="-2px -3px" />
              </div>
              <h2 className="text-[14px] font-medium text-[#062f65]">Amara</h2>
            </div>
            <span className="text-[12px] text-[#536477]">{repStepsDone.length} of 4</span>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {[
              { label: 'You pick a voice', right: '' },
              { label: 'You name your rep', right: 'Amara' },
              { label: 'Amara writes the script', right: '' },
              { label: 'You try a practice call', sub: 'Talk to your rep before a lead does.', right: '' },
            ].map((step, idx) => {
              const done = repStepsDone.includes(idx);
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => toggleRepStep(idx)}
                  className="flex cursor-pointer items-start justify-between gap-2 text-left text-[13px] text-[#062f65]"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 flex size-[16px] shrink-0 items-center justify-center rounded-full border text-[10px] ${
                        done
                          ? 'border-[#16a34a] bg-[#16a34a] text-white'
                          : 'border-[#2563eb] text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                    <div>
                      <p className={done ? 'text-[#536477]' : 'font-medium text-[#062f65]'}>{step.label}</p>
                      {step.sub && <p className="mt-0.5 text-[11px] text-[#536477]">{step.sub}</p>}
                    </div>
                  </div>
                  {step.right && <span className="text-[12px] text-[#536477]">{step.right}</span>}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-agents')}
            className="mt-4 flex h-[36px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-gradient-to-r from-[#041e42] to-[#1d4ed8] text-[12px] font-semibold text-white hover:brightness-110"
          >
            Open Agent Creation &amp; Training Studio →
          </button>
        </div>

        <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[18px]">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-medium text-[#062f65]">Hear the voices</h2>
            <button
              type="button"
              onClick={() => onNavigate('dashboard-agents')}
              className="cursor-pointer text-[12px] font-medium text-[#536477] hover:text-[#062f65]"
            >
              All 36 voices ↗
            </button>
          </div>
          <div className="mt-3.5 flex flex-col gap-3">
            {VOICES.map((voice) => {
              const isPlaying = playingVoice === voice.name;
              return (
                <div key={voice.name} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="size-[32px] shrink-0">
                      <OrbitGraphic maskSize="24px 24px" maskPosition="-2px -4px" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#062f65]">{voice.name}</p>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#536477]">
                        <span>{voice.flag}</span>
                        <span>{voice.accent}</span>
                        <span className="rounded bg-[#f0f4f9] px-1.5 py-0.2 text-[10px] text-[#536477]">
                          {voice.gender}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlayingVoice(isPlaying ? null : voice.name)}
                    className="flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-[#f0f4f9] text-[10px] text-[#062f65]"
                  >
                    {isPlaying ? '❚❚' : '▶'}
                  </button>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard-agents')}
            className="mt-4 flex h-[36px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
          >
            <span>+ Create your own voice</span>
          </button>
        </div>

        <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[18px]">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#062f65]">Minutes left</span>
            <button
              type="button"
              onClick={() => onNavigate('dashboard-billing')}
              className="cursor-pointer rounded-[6px] border border-[#dde5ef] px-2.5 py-1 text-[11px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
            >
              Add minutes
            </button>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[26px] font-semibold text-[#062f65]">44</span>
            <span className="text-[13px] text-[#536477]">of 44</span>
          </div>
          <div className="mt-2 h-[5px] w-full rounded bg-[#2563eb]" />
        </div>
      </div>
    </div>
    </div>
  );
}
