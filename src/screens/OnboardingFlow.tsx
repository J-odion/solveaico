import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { AiNeuralPipeline, AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import { playSonicChime } from '../utils/sonicChime';
import type { BusinessProfile, RouteScreen } from '../types/app';

function OnboardingShell({
  activeStep,
  onSaveExit,
  children,
}: {
  activeStep: 1 | 2 | 3;
  onSaveExit: () => void;
  children: ReactNode;
}) {
  const steps = [
    { num: 1, label: 'Voice & Setup' },
    { num: 2, label: 'Amara synthesizes' },
    { num: 3, label: 'Verify & approve' },
  ] as const;

  return (
    <div className="ai-aurora ai-grid-bg relative min-h-screen w-full overflow-x-clip bg-white text-[#041e42]">
      <SubtleConnectionBackdrop />
      <header className="relative z-10 w-full border-b border-[#dbe4f0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-3">
            <button type="button" onClick={onSaveExit} className="relative h-[44px] w-[126px] shrink-0 cursor-pointer">
              <img alt="Solve AI" className="h-full w-full object-contain" src={imgOfficialSolveAiLogo} />
            </button>
            <span className="hidden rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#1d4ed8] sm:inline-flex">
              VOICE-LED ONBOARDING
            </span>
          </div>

          <button
            type="button"
            onClick={onSaveExit}
            className="cursor-pointer rounded-[8px] border border-[#dbe4f0] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#041e42] hover:bg-[#f4f7fb]"
          >
            Save &amp; exit
          </button>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-[24px] md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#dbe4f0] bg-white/90 px-5 py-3 shadow-xs backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {steps.map((step, idx) => {
              const isDone = step.num < activeStep;
              const isCurrent = step.num === activeStep;
              return (
                <div key={step.num} className="flex items-center gap-2.5">
                  <div
                    className={`flex size-[26px] items-center justify-center rounded-full font-mono text-[12px] font-bold ${
                      isDone
                        ? 'bg-emerald-500 text-white'
                        : isCurrent
                          ? 'bg-gradient-to-r from-[#041e42] to-[#2563eb] text-white shadow-xs'
                          : 'bg-[#f4f7fb] text-[#4b5e76]'
                    }`}
                  >
                    {isDone ? '✓' : `0${step.num}`}
                  </div>
                  <span
                    className={`text-[13.5px] ${
                      isCurrent ? 'font-bold text-[#041e42]' : 'font-medium text-[#4b5e76]'
                    }`}
                  >
                    {step.label}
                  </span>
                  {idx < steps.length - 1 && <div className="hidden h-px w-[32px] bg-[#dbe4f0] sm:block" />}
                </div>
              );
            })}
          </div>
          <AiTelemetryStrip model="Amara-Voice v2.4" latency="290ms" confidence="98.4%" guardrails="Active" />
        </div>

        <div className="mt-[26px]">{children}</div>
      </div>
    </div>
  );
}

type EditableRowKey = 'name' | 'website' | 'services' | 'location' | 'languages' | 'hours';

type OnboardingFlowProps = {
  screen: Extract<
    RouteScreen,
    'onboarding-tell' | 'onboarding-prepare' | 'onboarding-verify' | 'onboarding-redirect'
  >;
  profile: BusinessProfile;
  onUpdateProfile: (patch: Partial<BusinessProfile>) => void;
  onNavigate: (screen: RouteScreen) => void;
};

type VoiceChoice = {
  id: string;
  name: string;
  accent: string;
  pitch: number;
  sample: string;
};

const VOICE_CHOICES: VoiceChoice[] = [
  { id: 'adaeze', name: 'Adaeze', accent: 'Nigerian · Igbo', pitch: 1.08, sample: 'Hi, I am Amara. Ready when you are.' },
  { id: 'tunde', name: 'Tunde', accent: 'Nigerian · Yoruba', pitch: 0.94, sample: 'Hello, I am Amara. Let us begin.' },
  { id: 'amina', name: 'Amina', accent: 'Nigerian · Hausa', pitch: 1.06, sample: 'Hi, I am Amara. Ready to assist.' },
  { id: 'chidi', name: 'Chidi', accent: 'Nigerian · Pidgin', pitch: 0.96, sample: 'How far! Amara here. Let us start.' },
  { id: 'zuri', name: 'Zuri', accent: 'Kenyan · Warm', pitch: 1.09, sample: 'Hello! Amara here. Let us build your workspace.' },
  { id: 'liam', name: 'Liam', accent: 'Australian · Friendly', pitch: 0.95, sample: 'Hey there, Amara here. Ready when you are.' },
  { id: 'river', name: 'River', accent: 'American', pitch: 0.95, sample: 'Hi, I am Amara. Ready to set up.' },
  { id: 'heath', name: 'Heath', accent: 'British', pitch: 0.92, sample: 'Hello, I am Amara. Let us begin.' },
];

export function OnboardingFlow({
  screen,
  profile,
  onUpdateProfile,
  onNavigate,
}: OnboardingFlowProps) {
  const [prepStage, setPrepStage] = useState(2);
  const [editingRow, setEditingRow] = useState<EditableRowKey | null>(null);
  const [draftRowVal, setDraftRowVal] = useState('');
  const [redirectDraft, setRedirectDraft] = useState(profile.directionNote);

  // Voice-led onboarding states
  const [tellStage, setTellStage] = useState<'voice-select' | 'voice-confirmed' | 'magic-extract' | 'interview'>('voice-select');
  const [magicUrl, setMagicUrl] = useState(profile.website || 'northstar.studio');
  const [extractStep, setExtractStep] = useState(0);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>('adaeze');
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autonomyChoice, setAutonomyChoice] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = Number(window.localStorage.getItem('amara_autonomy_level'));
      if (!Number.isNaN(saved) && saved >= 0 && saved <= 100 && window.localStorage.getItem('amara_autonomy_level') !== null) {
        return saved;
      }
    }
    return 88;
  });
  const [playingGreeting, setPlayingGreeting] = useState(false);
  const fallbackTimerRef = useRef<number | null>(null);

  const selectedVoice = VOICE_CHOICES.find((v) => v.id === selectedVoiceId) ?? VOICE_CHOICES[0];

  const interviewSteps = [
    { id: 'name', label: 'Business Name', spoken: 'Hi, I am Amara. What is your business name?' },
    { id: 'about', label: 'About & Website', spoken: `Briefly, what does ${profile.name || 'your business'} do?` },
    { id: 'goals', label: 'Primary Focus', spoken: 'What should I handle first?' },
    { id: 'hours', label: 'Operating Hours', spoken: 'What are your operating hours?' },
    { id: 'autonomy', label: 'Autonomy Degree', spoken: 'Set your autonomy level.' },
  ];

  const stopSpeech = () => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakLine = (text: string, onDone?: () => void) => {
    stopSpeech();
    setIsSpeaking(true);

    // Safety fallback so input always unlocks even if browser blocks speech autoplay
    const estimatedMs = Math.min(7500, Math.max(2200, text.length * 48));
    fallbackTimerRef.current = window.setTimeout(() => {
      setIsSpeaking(false);
      onDone?.();
    }, estimatedMs);

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.02;
      u.pitch = selectedVoice.pitch;
      u.onend = () => {
        if (fallbackTimerRef.current) {
          window.clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        setIsSpeaking(false);
        onDone?.();
      };
      u.onerror = () => {
        if (fallbackTimerRef.current) {
          window.clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        setIsSpeaking(false);
        onDone?.();
      };
      window.speechSynthesis.speak(u);
    }
  };

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  // Trigger speech whenever entering a new interview question
  useEffect(() => {
    if (screen !== 'onboarding-tell' || tellStage !== 'interview') return;
    const current = interviewSteps[questionIdx];
    if (current) {
      speakLine(current.spoken);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, tellStage, questionIdx]);

  useEffect(() => {
    if (screen !== 'onboarding-prepare') return;
    setPrepStage(2);
    const t1 = setTimeout(() => setPrepStage(3), 1100);
    const t2 = setTimeout(() => setPrepStage(4), 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [screen]);

  const previewVoice = (voice: VoiceChoice) => {
    setSelectedVoiceId(voice.id);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(voice.sample);
    u.pitch = voice.pitch;
    u.onend = () => setPreviewingId(null);
    u.onerror = () => setPreviewingId(null);
    setPreviewingId(voice.id);
    window.speechSynthesis.speak(u);
  };

  const confirmVoiceSelection = () => {
    playSonicChime('confirm');
    setTellStage('voice-confirmed');
    speakLine(`That’s right. You can change this voice anytime in your dashboard or settings.`);
  };

  const runMagicUrlExtraction = (rawUrl: string) => {
    const clean = rawUrl.trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
    if (!clean) return;
    stopSpeech();
    playSonicChime('shift');
    const inferredName = clean
      .replace(/^@/, '')
      .split('.')[0]
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    onUpdateProfile({
      name: inferredName || profile.name,
      website: clean,
      hoursVerified: true,
    });
    setExtractStep(1);
    setTellStage('magic-extract');
    speakLine('Mapping your business now.');

    window.setTimeout(() => setExtractStep(2), 750);
    window.setTimeout(() => setExtractStep(3), 1500);
    window.setTimeout(() => {
      setExtractStep(4);
      playSonicChime('confirm');
      speakLine('Done. Confirm your blueprint.');
    }, 2250);
  };

  const handleAutonomySlide = (val: number) => {
    setAutonomyChoice(val);
    try {
      window.localStorage.setItem('amara_autonomy_level', String(val));
    } catch {
      // Ignore storage errors
    }
  };

  const toggleDraftGreeting = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setPlayingGreeting((p) => !p);
      return;
    }
    if (playingGreeting) {
      window.speechSynthesis.cancel();
      setPlayingGreeting(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      `Hello, I am Amara for ${profile.name}. Ready to handle your enquiries.`
    );
    u.pitch = selectedVoice.pitch;
    u.onend = () => setPlayingGreeting(false);
    u.onerror = () => setPlayingGreeting(false);
    setPlayingGreeting(true);
    window.speechSynthesis.speak(u);
  };

  if (screen === 'onboarding-tell') {
    const activeQuestion = interviewSteps[questionIdx];
    const autonomyTierLabel =
      autonomyChoice >= 75 ? 'Autonomous (Minimalist Sidebar)' : autonomyChoice >= 35 ? 'Hybrid (Balanced Controls)' : 'Manual / Supervised (Full Tools)';

    return (
      <OnboardingShell activeStep={1} onSaveExit={() => onNavigate('home')}>
        <AnimatePresence mode="wait">
          {/* PHASE 1: VOICE SELECTION */}
          {tellStage === 'voice-select' && (
            <motion.div
              key="stage-voice-select"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-[980px]"
            >
              <div className="rounded-[26px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-7 text-white shadow-[0_28px_64px_-20px_rgba(4,30,66,0.45)] sm:p-10">
                <div className="flex flex-col items-center text-center">
                  <div className="relative flex size-[104px] items-center justify-center">
                    <motion.span
                      animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.12, 0.35] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full border border-[#60a5fa]/40"
                    />
                    <OrbitGraphic maskSize="82px 82px" maskPosition="-7px -11px" />
                  </div>
                  <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                    ACCOUNT VERIFIED · CHOOSE AMARA’S VOICE
                  </p>
                  <h1 className="font-display mt-2 text-[30px] font-bold leading-[1.15] sm:text-[40px]">
                    How should Amara sound?
                  </h1>
                  <p className="mt-2 max-w-[540px] text-[15px] text-white/80">
                    Tap any voice profile below to hear Amara speak before we begin your voice-led onboarding.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {VOICE_CHOICES.map((voice) => {
                    const isSelected = selectedVoiceId === voice.id;
                    const isPlaying = previewingId === voice.id;
                    return (
                      <motion.button
                        key={voice.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => previewVoice(voice)}
                        className={`flex cursor-pointer flex-col justify-between rounded-[16px] border p-4 text-left transition-all ${
                          isSelected
                            ? 'border-[#60a5fa] bg-white/18 shadow-[0_0_24px_-6px_rgba(96,165,250,0.6)]'
                            : 'border-white/15 bg-white/8 hover:bg-white/12'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[15.5px] font-bold text-white">{voice.name}</p>
                            <p className="text-[12px] text-[#bfdbfe]">{voice.accent}</p>
                          </div>
                          <span
                            className={`flex size-[32px] items-center justify-center rounded-full text-[11px] font-bold ${
                              isPlaying ? 'bg-[#34d399] text-[#041e42]' : 'bg-white/15 text-white'
                            }`}
                          >
                            {isPlaying ? '❚❚' : '▶'}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-mono text-[10px] text-white/65">
                            {isSelected ? 'SELECTED' : 'TAP TO HEAR'}
                          </span>
                          <AiWaveform active={isPlaying} bars={10} colorClass="bg-[#60a5fa]" heightClass="h-3.5" />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                  <p className="text-[13px] text-[#bfdbfe]">
                    Selected: <strong className="text-white">{selectedVoice.name}</strong> ({selectedVoice.accent})
                  </p>
                  <button
                    type="button"
                    onClick={confirmVoiceSelection}
                    className="inline-flex h-[48px] cursor-pointer items-center gap-2 rounded-[12px] bg-white px-6 text-[14.5px] font-bold text-[#041e42] shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    <span>Continue with {selectedVoice.name}</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* PHASE 2: VOICE CONFIRMED ("That's right, you can always change this voice...") */}
          {tellStage === 'voice-confirmed' && (
            <motion.div
              key="stage-voice-confirmed"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-[720px] rounded-[26px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-9 text-center text-white shadow-[0_28px_64px_-20px_rgba(4,30,66,0.45)] sm:p-12"
            >
              <div className="mx-auto relative flex size-[128px] items-center justify-center">
                <motion.span
                  animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0.1, 0.45] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full border-2 border-[#60a5fa]/50"
                />
                <OrbitGraphic state={isSpeaking ? 'speaking' : 'listening'} />
              </div>

              <div className="mt-5 flex justify-center">
                <AiWaveform active={isSpeaking} bars={22} colorClass="bg-[#34d399]" heightClass="h-6" />
              </div>

              <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                AMARA · {selectedVoice.name.toUpperCase()}
              </p>

              {/* 1-URL Live Knowledge Graph Fast-Track */}
              <form
                className="mx-auto mt-7 flex max-w-[520px] flex-col gap-2.5 rounded-[16px] border border-white/15 bg-white/10 p-4 text-left backdrop-blur-md sm:flex-row sm:items-center"
                onSubmit={(e) => {
                  e.preventDefault();
                  runMagicUrlExtraction(magicUrl);
                }}
              >
                <input
                  type="text"
                  value={magicUrl}
                  onChange={(e) => setMagicUrl(e.target.value)}
                  placeholder="Paste website or @instagram handle…"
                  className="h-[42px] flex-1 rounded-[10px] border border-white/15 bg-[#041633]/70 px-3.5 text-[14px] text-white placeholder-white/50 outline-none focus:border-[#60a5fa]"
                />
                <button
                  type="submit"
                  className="h-[42px] shrink-0 cursor-pointer rounded-[10px] bg-white px-4 text-[13px] font-bold text-[#041e42] shadow-md transition-transform hover:scale-[1.02]"
                >
                  ⚡ Auto-map URL
                </button>
              </form>

              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setQuestionIdx(0);
                    setTellStage('interview');
                  }}
                  className="inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-[12px] border border-white/25 bg-white/10 px-6 text-[14px] font-semibold text-white hover:bg-white/20"
                >
                  <span>Or answer with voice</span>
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* PHASE 2B: LIVE KNOWLEDGE GRAPH EXTRACTION */}
          {tellStage === 'magic-extract' && (
            <motion.div
              key="stage-magic-extract"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-[820px] rounded-[26px] bg-gradient-to-br from-[#041226] via-[#07224d] to-[#1d4ed8] p-8 text-white shadow-[0_28px_64px_-20px_rgba(4,30,66,0.5)] sm:p-10"
            >
              <div className="flex flex-col items-center text-center">
                <div className="size-[110px]">
                  <OrbitGraphic state={extractStep >= 4 ? 'listening' : 'synthesizing'} />
                </div>
                <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#93c5fd]">
                  LIVE KNOWLEDGE GRAPH · {magicUrl.toUpperCase()}
                </p>
                <h2 className="font-display mt-2 text-[26px] font-bold sm:text-[32px]">
                  {extractStep >= 4 ? `${profile.name} mapped.` : 'Synthesizing your business…'}
                </h2>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { id: 1, tag: 'IDENTITY', title: profile.name, desc: magicUrl },
                  { id: 2, tag: 'SERVICES', title: 'Offerings', desc: 'Brand & Web' },
                  { id: 3, tag: 'HOURS', title: 'Availability', desc: profile.hours },
                  { id: 4, tag: 'GUARDRAILS', title: 'Approval Rules', desc: 'VIP & Pricing' },
                ].map((node) => {
                  const unlocked = extractStep >= node.id;
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0.35, y: 8 }}
                      animate={{ opacity: unlocked ? 1 : 0.35, y: unlocked ? 0 : 8 }}
                      className={`rounded-[14px] border p-4 transition-all ${
                        unlocked
                          ? 'border-[#60a5fa] bg-white/14 shadow-[0_0_24px_-8px_rgba(96,165,250,0.6)]'
                          : 'border-white/10 bg-white/5'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold text-[#93c5fd]">{node.tag}</span>
                      <p className="mt-1 truncate text-[14px] font-bold text-white">{node.title}</p>
                      <p className="mt-0.5 truncate text-[11.5px] text-white/75">{node.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              {extractStep >= 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 flex justify-center"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('onboarding-verify')}
                    className="inline-flex h-[48px] cursor-pointer items-center gap-2 rounded-[12px] bg-white px-7 text-[15px] font-bold text-[#041e42] shadow-lg transition-transform hover:scale-[1.03]"
                  >
                    <span>Review blueprint</span>
                    <span>↗</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* PHASE 3: INTERACTIVE ONE-BY-ONE VOICE-LED INTERVIEW */}
          {tellStage === 'interview' && (
            <motion.div
              key="stage-interview"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-[820px]"
            >
              <div className="overflow-hidden rounded-[26px] border border-[#dbe4f0] bg-white shadow-[0_28px_68px_-22px_rgba(4,30,66,0.18)]">
                {/* Top Amara Voice Stage */}
                <div className="relative bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] px-7 py-8 text-center text-white sm:px-10">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#93c5fd]">
                    <span>
                      QUESTION 0{questionIdx + 1} / 0{interviewSteps.length} · {activeQuestion.label.toUpperCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakLine(activeQuestion.spoken)}
                      className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-semibold text-white hover:bg-white/20"
                    >
                      ↻ Replay voice
                    </button>
                  </div>

                  {/* Animated Orb */}
                  <div className="mx-auto mt-6 relative flex size-[112px] items-center justify-center">
                    <motion.span
                      animate={
                        isSpeaking
                          ? { scale: [1, 1.26, 1], opacity: [0.55, 0.12, 0.55] }
                          : { scale: [1, 1.06, 1], opacity: [0.25, 0.15, 0.25] }
                      }
                      transition={{ duration: isSpeaking ? 1.3 : 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full border-2 border-[#60a5fa]/60"
                    />
                    <OrbitGraphic state={isSpeaking ? 'speaking' : 'listening'} />
                  </div>

                  <div className="mt-4 flex justify-center">
                    <AiWaveform active={isSpeaking} bars={24} colorClass="bg-[#60a5fa]" heightClass="h-6" />
                  </div>

                  {/* Progress Dots */}
                  <div className="mt-6 flex justify-center gap-2">
                    {interviewSteps.map((s, i) => (
                      <span
                        key={s.id}
                        className={`h-1.5 rounded-full transition-all ${
                          i === questionIdx ? 'w-8 bg-[#60a5fa]' : i < questionIdx ? 'w-4 bg-[#34d399]' : 'w-4 bg-white/25'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom Interactive Input Area — ONLY UNLOCKS AFTER AMARA FINISHES SPEAKING */}
                <div className="min-h-[210px] p-7 sm:p-9">
                  <AnimatePresence mode="wait">
                    {isSpeaking ? (
                      <motion.div
                        key="speaking-lock"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex min-h-[140px] flex-col items-center justify-center gap-3 text-center"
                      >
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-4 py-1.5 font-mono text-[12px] font-semibold text-[#1d4ed8]">
                          <span className="size-2 animate-ping rounded-full bg-[#2563eb]" />
                          Amara is speaking… input unlocks right after
                        </span>
                        <button
                          type="button"
                          onClick={stopSpeech}
                          className="cursor-pointer text-[12px] font-medium text-[#4b5e76] underline underline-offset-2 hover:text-[#041e42]"
                        >
                          Skip speech &amp; answer now
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key={`input-${activeQuestion.id}`}
                        initial={{ opacity: 0, y: 18, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="flex flex-col gap-4"
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (questionIdx < interviewSteps.length - 1) {
                            setQuestionIdx((idx) => idx + 1);
                          } else {
                            handleAutonomySlide(autonomyChoice);
                            onNavigate('onboarding-prepare');
                          }
                        }}
                      >
                        {activeQuestion.id === 'name' && (
                          <label className="flex flex-col gap-2">
                            <span className="text-[13px] font-semibold text-[#041e42]">Your business name</span>
                            <input
                              type="text"
                              required
                              autoFocus
                              value={profile.name}
                              onChange={(e) => onUpdateProfile({ name: e.target.value })}
                              placeholder="e.g. Northstar Studio"
                              className="h-[52px] rounded-[12px] border border-[#2563eb]/40 bg-[#f8fafd] px-4 text-[16px] font-medium text-[#041e42] outline-none focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                            />
                          </label>
                        )}

                        {activeQuestion.id === 'about' && (
                          <div className="grid grid-cols-1 gap-4">
                            <label className="flex flex-col gap-1.5">
                              <span className="text-[13px] font-semibold text-[#041e42]">What does {profile.name} do?</span>
                              <textarea
                                rows={3}
                                required
                                autoFocus
                                value={profile.about}
                                onChange={(e) => onUpdateProfile({ about: e.target.value })}
                                className="rounded-[12px] border border-[#2563eb]/40 bg-[#f8fafd] p-3.5 text-[14.5px] text-[#041e42] outline-none focus:border-[#2563eb] focus:bg-white"
                              />
                            </label>
                            <label className="flex flex-col gap-1.5">
                              <span className="text-[13px] font-semibold text-[#041e42]">Website · optional</span>
                              <input
                                type="text"
                                value={profile.website}
                                onChange={(e) => onUpdateProfile({ website: e.target.value })}
                                placeholder="northstar.studio"
                                className="h-[46px] rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] px-4 text-[14.5px] text-[#041e42] outline-none focus:border-[#2563eb] focus:bg-white"
                              />
                            </label>
                          </div>
                        )}

                        {activeQuestion.id === 'goals' && (
                          <label className="flex flex-col gap-2">
                            <span className="text-[13px] font-semibold text-[#041e42]">What should Amara handle first?</span>
                            <textarea
                              rows={3}
                              required
                              autoFocus
                              value={profile.goals}
                              onChange={(e) => onUpdateProfile({ goals: e.target.value })}
                              className="rounded-[12px] border border-[#2563eb]/40 bg-[#f8fafd] p-3.5 text-[15px] text-[#041e42] outline-none focus:border-[#2563eb] focus:bg-white"
                            />
                          </label>
                        )}

                        {activeQuestion.id === 'hours' && (
                          <label className="flex flex-col gap-2">
                            <span className="text-[13px] font-semibold text-[#041e42]">Operating hours</span>
                            <input
                              type="text"
                              required
                              autoFocus
                              value={profile.hours}
                              onChange={(e) => onUpdateProfile({ hours: e.target.value, hoursVerified: true })}
                              placeholder="Mon–Fri, 9:00am–5:00pm"
                              className="h-[52px] rounded-[12px] border border-[#2563eb]/40 bg-[#f8fafd] px-4 text-[16px] font-medium text-[#041e42] outline-none focus:border-[#2563eb] focus:bg-white"
                            />
                          </label>
                        )}

                        {activeQuestion.id === 'autonomy' && (
                          <div className="rounded-[14px] border border-[#dbe4f0] bg-[#f8fafd] p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[13.5px] font-bold text-[#041e42]">Autonomy Degree</span>
                              <span className="rounded-full bg-[#041e42] px-3 py-1 font-mono text-[11.5px] font-bold text-white">
                                {autonomyChoice}% · {autonomyTierLabel}
                              </span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={autonomyChoice}
                              onChange={(e) => handleAutonomySlide(Number(e.target.value))}
                              aria-label="Starting autonomy degree"
                              className="mt-4 w-full cursor-pointer accent-[#2563eb]"
                            />
                            <div className="mt-2 flex justify-between font-mono text-[11px] text-[#4b5e76]">
                              <span>Manual (Full menus)</span>
                              <span>Hybrid (Balanced)</span>
                              <span>Autonomous (3 core menus)</span>
                            </div>
                          </div>
                        )}

                        <div className="mt-2 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            disabled={questionIdx === 0}
                            onClick={() => setQuestionIdx((idx) => Math.max(0, idx - 1))}
                            className="cursor-pointer rounded-[10px] border border-[#dbe4f0] px-4 py-2.5 text-[13px] font-semibold text-[#041e42] disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            ← Back
                          </button>
                          <ActionButton
                            type="submit"
                            label={questionIdx < interviewSteps.length - 1 ? 'Next question' : 'Synthesize my Amara'}
                            arrow="↗"
                            variant="navy"
                          />
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </OnboardingShell>
    );
  }

  if (screen === 'onboarding-prepare') {
    const tasks = [
      {
        id: 1,
        title: 'Business profile & services',
        desc: `Indexed ${profile.name}${profile.website ? ` (${profile.website})` : ''} and core offerings.`,
      },
      {
        id: 2,
        title: 'Qualification & FAQ synthesis',
        desc: 'Generated conversational responses and objection guardrails.',
      },
      {
        id: 3,
        title: 'Voice, hours & autonomy workspace',
        desc: `Calibrated ${selectedVoice.name} at ${autonomyChoice}% autonomy.`,
      },
      {
        id: 4,
        title: 'Ready for your verification',
        desc: 'Review every detail and hear Amara’s greeting before launch.',
      },
    ];
    const progressPct = prepStage >= 4 ? '100%' : prepStage === 3 ? '78%' : '52%';

    return (
      <OnboardingShell activeStep={2} onSaveExit={() => onNavigate('home')}>
        <div className="flex flex-col gap-6" data-node-id="1:1486">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
              STEP 02 · NEURAL WORKSPACE SYNTHESIS
            </p>
            <h1 className="font-display mt-2 text-[32px] font-bold leading-[1.15] text-[#041e42] sm:text-[40px]">
              Building Amara for {profile.name}.
            </h1>
            <p className="mt-2 text-[16px] text-[#4b5e76]">
              Connecting your voice selection, business context, and autonomy posture.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="ai-glass-card flex flex-col justify-between rounded-[22px] p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[22px] font-bold text-[#041e42]">Synthesis progress</h2>
                  <span className="font-mono text-[13px] font-bold text-[#2563eb]">{progressPct}</span>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  {tasks.map((task) => {
                    const isDone = prepStage > task.id || prepStage === 4;
                    const isCurrent = prepStage === task.id && prepStage < 4;
                    return (
                      <div
                        key={task.id}
                        className={`flex items-center justify-between gap-4 rounded-[12px] border px-4 py-3.5 transition-all ${
                          isCurrent
                            ? 'border-[#2563eb] bg-[#eff6ff] shadow-xs'
                            : isDone
                              ? 'border-emerald-200 bg-emerald-50/60'
                              : 'border-[#dbe4f0] bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 flex size-[24px] shrink-0 items-center justify-center rounded-full font-mono text-[12px] font-bold ${
                              isDone
                                ? 'bg-emerald-500 text-white'
                                : isCurrent
                                  ? 'bg-[#2563eb] text-white'
                                  : 'bg-[#f4f7fb] text-[#4b5e76]'
                            }`}
                          >
                            {isDone ? '✓' : `0${task.id}`}
                          </span>
                          <div>
                            <p className="text-[15px] font-semibold text-[#041e42]">{task.title}</p>
                            <p className="mt-0.5 text-[12.5px] text-[#4b5e76]">{task.desc}</p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] font-semibold text-[#4b5e76]">
                          {isDone ? 'READY' : isCurrent ? 'RUNNING' : 'QUEUED'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#dbe4f0]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#041e42] via-[#2563eb] to-[#60a5fa] transition-all duration-700"
                    style={{ width: progressPct }}
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13px] text-[#4b5e76]">
                    Nothing is live yet—verify your blueprint next.
                  </p>
                  <ActionButton
                    label={prepStage >= 4 ? 'Review & verify blueprint' : 'Continue to review'}
                    arrow="↗"
                    variant="navy"
                    onClick={() => onNavigate('onboarding-verify')}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 rounded-[22px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1e40af] p-7 text-white shadow-[0_24px_60px_-20px_rgba(4,30,66,0.35)] lg:col-span-5">
              <div>
                <h2 className="font-display text-[26px] font-bold">I prepare. You decide.</h2>
                <p className="mt-2 text-[14.5px] leading-[1.5] text-white/80">
                  Amara builds your qualification flow, hours, and escalation guardrails—waiting for your approval before touching a single customer.
                </p>
              </div>
              <AiNeuralPipeline activeStage={prepStage >= 4 ? 3 : 1} />
              <div className="rounded-[14px] border border-white/15 bg-white/10 p-4">
                <p className="text-[14px] font-bold text-white">Zero unapproved outbound calls</p>
                <p className="mt-1 text-[12.5px] text-white/75">
                  You can adjust voice, personality, and autonomy level anytime inside Amara Hub.
                </p>
              </div>
            </div>
          </div>
        </div>
      </OnboardingShell>
    );
  }

  if (screen === 'onboarding-redirect') {
    return (
      <OnboardingShell activeStep={3} onSaveExit={() => onNavigate('home')}>
        <div data-node-id="1:1685">
          <button
            type="button"
            onClick={() => onNavigate('onboarding-verify')}
            className="cursor-pointer text-[14px] font-semibold text-[#2563eb] hover:underline"
          >
            ← Back to blueprint review
          </button>
          <h1 className="font-display mt-3 text-[32px] font-bold leading-[1.2] text-[#041e42] sm:text-[38px]">
            A different direction? Instruct Amara.
          </h1>
          <p className="mt-2 text-[16px] text-[#4b5e76]">
            Describe how Amara should qualify, book, or escalate in your own words.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="ai-glass-card flex flex-col justify-between rounded-[20px] p-6 sm:p-7 lg:col-span-7">
              <div>
                <h2 className="font-display text-[20px] font-bold text-[#041e42]">What should Amara do differently?</h2>
                <div className="mt-4 rounded-[10px] bg-[#eff6ff] px-4 py-3 text-[13.5px] font-semibold text-[#1d4ed8]">
                  Applies to: Discovery call bookings &amp; WhatsApp qualification
                </div>
                <textarea
                  rows={5}
                  value={redirectDraft}
                  onChange={(e) => setRedirectDraft(e.target.value)}
                  className="mt-4 w-full rounded-[12px] border border-[#2563eb]/40 bg-white p-4 text-[15px] leading-[1.5] text-[#041e42] outline-none focus:border-[#2563eb]"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ActionButton
                  label="Apply new direction"
                  arrow="↗"
                  variant="navy"
                  onClick={() => {
                    onUpdateProfile({ directionNote: redirectDraft, directionApplied: true });
                    onNavigate('onboarding-verify');
                  }}
                />
                <ActionButton
                  label="Cancel"
                  arrow="→"
                  variant="outline"
                  onClick={() => onNavigate('onboarding-verify')}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[20px] bg-gradient-to-br from-[#041e42] to-[#1d4ed8] p-7 text-white lg:col-span-5">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
                  UPDATED RULE PREVIEW
                </p>
                <h2 className="font-display mt-3 text-[24px] font-bold leading-[1.25]">
                  Qualify first. Ask before booking.
                </h2>
                <div className="mt-6 flex flex-col gap-4">
                  {[
                    { num: '01', title: 'New enquiry arrives', desc: 'Amara captures project scope, budget, and timeline.' },
                    { num: '02', title: 'Summary routed to you', desc: 'Appears in your Approvals queue before booking.' },
                    { num: '03', title: '1-click confirmation', desc: 'Approve to dispatch calendar invite & WhatsApp confirmation.' },
                  ].map((item) => (
                    <div key={item.num} className="rounded-[12px] border border-white/15 bg-white/10 p-3.5">
                      <span className="font-mono text-[10px] font-bold text-[#93c5fd]">{item.num}</span>
                      <p className="mt-0.5 text-[14px] font-semibold">{item.title}</p>
                      <p className="mt-0.5 text-[12px] text-white/75">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </OnboardingShell>
    );
  }

  // Verify & approve (onboarding-verify)
  const rows: { key: Exclude<EditableRowKey, 'hours'>; label: string; value: string; source: string }[] = [
    { key: 'name', label: 'Business name', value: profile.name, source: 'From your profile' },
    { key: 'website', label: 'Website', value: profile.website, source: 'Synced source' },
    { key: 'services', label: 'Services', value: profile.services, source: 'Extracted offerings' },
    { key: 'location', label: 'Region & timezone', value: profile.location, source: 'Detected' },
    { key: 'languages', label: 'Languages', value: profile.languages, source: 'Voice & WhatsApp' },
  ];

  const startEditRow = (key: EditableRowKey, currentVal: string) => {
    setEditingRow(key);
    setDraftRowVal(currentVal);
  };

  const saveEditRow = () => {
    if (!editingRow) return;
    const trimmed = draftRowVal.trim();
    if (trimmed) {
      if (editingRow === 'hours') {
        onUpdateProfile({ hours: trimmed, hoursVerified: true });
      } else {
        onUpdateProfile({ [editingRow]: trimmed });
      }
    }
    setEditingRow(null);
  };

  return (
    <OnboardingShell activeStep={3} onSaveExit={() => onNavigate('home')}>
      <div data-node-id="1:1563">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
          STEP 03 · VERIFY &amp; APPROVE BLUEPRINT
        </p>
        <h1 className="font-display mt-2 text-[32px] font-bold leading-[1.2] text-[#041e42] sm:text-[38px]">
          {profile.hoursVerified ? 'Blueprint verified. Ready to launch Amara.' : 'Confirm your Amara blueprint.'}
        </h1>
        <p className="mt-2 text-[16px] text-[#4b5e76]">
          Review your business details, hear Amara’s greeting, and activate your workspace.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12">
          <div className="ai-glass-card rounded-[20px] p-6 lg:col-span-7">
            <div className="flex items-center justify-between pb-4">
              <h2 className="font-display text-[20px] font-bold text-[#041e42]">Synthesized Business Profile</h2>
              <span className="rounded-full bg-[#eff6ff] px-3 py-1 font-mono text-[11.5px] font-semibold text-[#1d4ed8]">
                {profile.hoursVerified ? '6 / 6 VERIFIED' : '5 / 6 VERIFIED'}
              </span>
            </div>

            <div className="divide-y divide-[#dbe4f0] border-t border-[#dbe4f0]">
              {rows.map((row) => (
                <div key={row.key} className="flex items-start justify-between gap-4 py-3.5">
                  <span className="w-[140px] shrink-0 text-[12px] font-medium text-[#4b5e76] sm:w-[170px]">
                    {row.label}
                  </span>
                  <div className="min-w-0 flex-1">
                    {editingRow === row.key ? (
                      <input
                        type="text"
                        value={draftRowVal}
                        onChange={(e) => setDraftRowVal(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && saveEditRow()}
                        autoFocus
                        className="w-full rounded-[8px] border border-[#2563eb] px-3 py-1.5 text-[14px] text-[#041e42] outline-none"
                      />
                    ) : (
                      <>
                        <p className="text-[14.5px] font-semibold text-[#041e42]">{row.value}</p>
                        <p className="mt-0.5 text-[11px] text-[#4b5e76]">{row.source}</p>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      editingRow === row.key ? saveEditRow() : startEditRow(row.key, row.value)
                    }
                    className="cursor-pointer shrink-0 text-[12.5px] font-semibold text-[#2563eb] hover:underline"
                  >
                    {editingRow === row.key ? 'Save' : 'Edit'}
                  </button>
                </div>
              ))}
            </div>

            <div
              className={`mt-3 flex items-center justify-between gap-4 rounded-[12px] border p-4 ${
                profile.hoursVerified
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-[#2563eb]/30 bg-[#eff6ff]'
              }`}
            >
              <span className="w-[130px] shrink-0 text-[12.5px] font-bold text-[#041e42] sm:w-[160px]">
                Opening hours
              </span>
              <div className="min-w-0 flex-1">
                {editingRow === 'hours' ? (
                  <input
                    type="text"
                    value={draftRowVal}
                    onChange={(e) => setDraftRowVal(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveEditRow()}
                    autoFocus
                    className="w-full rounded-[8px] border border-[#2563eb] bg-white px-3 py-1.5 text-[14px] text-[#041e42] outline-none"
                  />
                ) : (
                  <>
                    <p className="text-[15px] font-semibold text-[#041e42]">{profile.hours}</p>
                    <p className="mt-0.5 text-[12px] text-[#4b5e76]">
                      {profile.hoursVerified
                        ? '✓ Verified by you'
                        : 'Confirm your operating hours before launching.'}
                    </p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  editingRow === 'hours'
                    ? saveEditRow()
                    : startEditRow('hours', profile.hoursVerified ? profile.hours : 'Mon–Fri, 9:00am–5:00pm')
                }
                className="cursor-pointer shrink-0 text-[12.5px] font-bold text-[#2563eb] hover:underline"
              >
                {editingRow === 'hours' ? 'Save' : 'Edit'}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-[20px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-7 text-white shadow-[0_24px_60px_-20px_rgba(4,30,66,0.35)] lg:col-span-5">
            <div>
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
                AMARA EXECUTION PLAN
              </p>
              <h2 className="font-display mt-2 text-[24px] font-bold">Ready to operate for {profile.name}</h2>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-[14px] border border-white/15 bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleDraftGreeting}
                    className="flex size-[38px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[12px] font-bold text-[#041e42] shadow-xs"
                  >
                    {playingGreeting ? '❚❚' : '▶'}
                  </button>
                  <div>
                    <p className="text-[13.5px] font-semibold text-white">Hear Amara’s greeting</p>
                    <p className="font-mono text-[11px] text-[#bfdbfe]">{selectedVoice.name} · {selectedVoice.accent}</p>
                  </div>
                </div>
                <AiWaveform active={playingGreeting} bars={10} colorClass="bg-[#60a5fa]" heightClass="h-4" />
              </div>

              <div className="mt-5 flex flex-col gap-3 text-[13.5px] text-white/90">
                <div className="rounded-[10px] bg-white/8 px-3.5 py-2.5">
                  ✓ Answer calls &amp; WhatsApp using your verified profile
                </div>
                <div className="rounded-[10px] bg-white/8 px-3.5 py-2.5">
                  ✓ Starting autonomy: <strong>{autonomyChoice}%</strong> (adjustable anytime)
                </div>
                <div className="rounded-[10px] bg-white/8 px-3.5 py-2.5">
                  ✓ {profile.directionApplied ? 'Ask before booking discovery calls' : 'Book within confirmed hours'}
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-white/15 bg-[#041633]/65 p-4 text-[12.5px] text-white/80">
              <strong className="text-white">Minimal by default:</strong> Your sidebar stays clean at high autonomy and expands automatically when you slide toward Hybrid or Manual.
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {profile.hoursVerified ? (
              <ActionButton
                label="Approve & activate Amara"
                arrow="↗"
                variant="navy"
                onClick={() => onNavigate('onboarding-activating')}
              />
            ) : (
              <ActionButton
                label="Verify opening hours"
                arrow="↗"
                variant="navy"
                onClick={() => {
                  onUpdateProfile({ hours: 'Mon–Fri, 9:00am–5:00pm', hoursVerified: true });
                }}
              />
            )}
            <ActionButton
              label="Redirect Amara"
              arrow="→"
              variant="outline"
              onClick={() => onNavigate('onboarding-redirect')}
            />
          </div>
          <p className="text-[13px] text-[#4b5e76]">
            {profile.hoursVerified
              ? 'Next: Workspace activation & Welcome to Solve AI.'
              : 'Verify hours above to unlock activation.'}
          </p>
        </div>
      </div>
    </OnboardingShell>
  );
}
