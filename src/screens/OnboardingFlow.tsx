import { useEffect, useState, type ReactNode } from 'react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { AiNeuralPipeline, AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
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
    { num: 1, label: 'Tell Amara' },
    { num: 2, label: 'Amara synthesizes' },
    { num: 3, label: 'Verify & approve' },
  ] as const;

  return (
    <div className="ai-aurora ai-grid-bg relative min-h-screen w-full overflow-x-clip bg-white text-[#041e42]">
      <SubtleConnectionBackdrop />
      <header className="relative z-10 w-full border-b border-[#dbe4f0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[84px] max-w-[1320px] items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-3">
            <button type="button" onClick={onSaveExit} className="relative h-[46px] w-[132px] shrink-0 cursor-pointer">
              <img alt="Solve AI" className="h-full w-full object-contain" src={imgOfficialSolveAiLogo} />
            </button>
            <span className="hidden rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1 text-[11px] font-bold tracking-wider text-[#1d4ed8] sm:inline-flex">
              ONBOARDING STUDIO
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

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 pb-16 pt-[28px] md:px-10">
        {/* Stepper & Live Telemetry */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#dbe4f0] bg-white/90 px-5 py-3.5 shadow-xs backdrop-blur-xs">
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
          <AiTelemetryStrip model="Amara-Core v2.4" latency="310ms" confidence="98.1%" guardrails="Active" />
        </div>

        <div className="mt-[28px]">{children}</div>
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

const VOICE_OPTIONS = ['Adaeze (Igbo)', 'Tunde (Yoruba)', 'Amina (Hausa)', 'Chidi (Pidgin)', 'River (US)', 'Heath (UK)'];
const AUTONOMY_MODES = [
  { id: 'Supervised', desc: 'Approve every booking & reply' },
  { id: 'Balanced', desc: 'Auto-qualify; approve VIPs & pricing' },
  { id: 'Autonomous', desc: 'End-to-end execution within hours' },
] as const;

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
  const [selectedVoice, setSelectedVoice] = useState(VOICE_OPTIONS[0]);
  const [autonomyMode, setAutonomyMode] = useState<'Supervised' | 'Balanced' | 'Autonomous'>('Balanced');
  const [playingGreeting, setPlayingGreeting] = useState(false);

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
      `Hello! This is Amara speaking for ${profile.name}. I can answer enquiries about ${profile.services} and help schedule your consultation within ${profile.hours}.`
    );
    u.rate = 1;
    u.pitch = 1.05;
    u.onend = () => setPlayingGreeting(false);
    u.onerror = () => setPlayingGreeting(false);
    setPlayingGreeting(true);
    window.speechSynthesis.speak(u);
  };

  if (screen === 'onboarding-tell') {
    return (
      <OnboardingShell activeStep={1} onSaveExit={() => onNavigate('home')}>
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12" data-node-id="1:1438">
          <form
            className="ai-glass-card flex flex-col items-start rounded-[22px] p-7 sm:p-9 lg:col-span-7"
            onSubmit={(e) => {
              e.preventDefault();
              onNavigate('onboarding-prepare');
            }}
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
              STEP 01 · BUSINESS CONTEXT &amp; PERSONA
            </p>
            <h1 className="font-display mt-2 text-[32px] font-bold leading-[1.15] text-[#041e42] sm:text-[38px]">
              Tell Amara about your business.
            </h1>
            <p className="mt-2 text-[15.5px] text-[#4b5e76]">
              Share your context, choose Amara’s voice and autonomy posture, and watch her assemble your workspace live.
            </p>

            <div className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-[#041e42]">Business name</span>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => onUpdateProfile({ name: e.target.value })}
                  className="h-[46px] rounded-[10px] border border-[#dbe4f0] bg-white px-3.5 text-[14.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-[#041e42]">Website · optional</span>
                <input
                  type="text"
                  value={profile.website}
                  onChange={(e) => onUpdateProfile({ website: e.target.value })}
                  placeholder="northstar.studio"
                  className="h-[46px] rounded-[10px] border border-[#dbe4f0] bg-white px-3.5 text-[14.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
                />
              </label>
            </div>

            <label className="mt-4 flex w-full flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#041e42]">What does your business do?</span>
              <textarea
                rows={3}
                required
                value={profile.about}
                onChange={(e) => onUpdateProfile({ about: e.target.value })}
                className="rounded-[10px] border border-[#dbe4f0] bg-white p-3.5 text-[14px] leading-[1.45] text-[#041e42] outline-none focus:border-[#2563eb]"
              />
            </label>

            <label className="mt-4 flex w-full flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[#041e42]">What should Amara handle first?</span>
              <textarea
                rows={2}
                required
                value={profile.goals}
                onChange={(e) => onUpdateProfile({ goals: e.target.value })}
                className="rounded-[10px] border border-[#dbe4f0] bg-white p-3.5 text-[14px] leading-[1.45] text-[#041e42] outline-none focus:border-[#2563eb]"
              />
            </label>

            {/* Voice & Autonomy Selectors */}
            <div className="mt-5 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[12.5px] font-semibold text-[#041e42]">Preferred voice accent</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {VOICE_OPTIONS.slice(0, 4).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVoice(v)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all ${
                        selectedVoice === v
                          ? 'bg-[#041e42] text-white'
                          : 'border border-[#dbe4f0] bg-white text-[#4b5e76] hover:text-[#041e42]'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[12.5px] font-semibold text-[#041e42]">Starting autonomy mode</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {AUTONOMY_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setAutonomyMode(m.id)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition-all ${
                        autonomyMode === m.id
                          ? 'bg-[#2563eb] text-white'
                          : 'border border-[#dbe4f0] bg-white text-[#4b5e76] hover:text-[#041e42]'
                      }`}
                    >
                      {m.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ActionButton type="submit" label="Synthesize my Amara" arrow="↗" variant="navy" />
              <span className="text-[12.5px] text-[#4b5e76]">Nothing goes live without your approval.</span>
            </div>
          </form>

          {/* Right: Live Amara Synthesis Card */}
          <div className="flex flex-col justify-between rounded-[22px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-7 text-white shadow-[0_24px_60px_-20px_rgba(4,30,66,0.35)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
                  LIVE SYNTHESIS PREVIEW
                </span>
                <AiWaveform active bars={14} colorClass="bg-[#34d399]" heightClass="h-4" />
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="size-[84px] shrink-0">
                  <OrbitGraphic maskSize="68px 68px" maskPosition="-7px -10px" />
                </div>
                <div>
                  <p className="font-display text-[22px] font-bold leading-tight text-white">
                    Amara for {profile.name || 'Your Business'}
                  </p>
                  <p className="mt-1 font-mono text-[11.5px] text-[#bfdbfe]">
                    {selectedVoice} · {autonomyMode}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-[14px] border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#93c5fd]">
                  DRAFT CALL GREETING
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-white/90">
                  “Hello! Thanks for reaching out to {profile.name || 'us'}. I’m Amara—I can help with{' '}
                  {profile.goals ? profile.goals.toLowerCase().slice(0, 72) : 'your enquiry'} and check our availability.”
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[14px] border border-white/15 bg-[#041633]/60 p-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#93c5fd]">
                AUTONOMOUS PIPELINE
              </p>
              <div className="mt-3 flex flex-col gap-2 text-[13px] text-white/85">
                <p>01 · Extract services, hours &amp; FAQs</p>
                <p>02 · Calibrate voice &amp; {autonomyMode.toLowerCase()} guardrails</p>
                <p>03 · Present blueprint for your 1-click sign-off</p>
              </div>
            </div>
          </div>
        </div>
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
        title: 'Voice, hours & approval gates',
        desc: `Calibrated ${selectedVoice} under ${autonomyMode} mode.`,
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
              Connecting your business context, qualification logic, and human-in-the-loop boundaries.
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
                  You can adjust hours, voice, personality, and approval rules on the next screen.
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
          {profile.hoursVerified
            ? 'All 6 details are verified. Hear Amara’s greeting or activate your workspace.'
            : 'Review the extracted business details and confirm your opening hours below.'}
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

            {/* Opening hours verification row */}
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

          {/* Right: Voice Preview + Amara Execution Plan */}
          <div className="flex flex-col justify-between gap-5 rounded-[20px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] p-7 text-white shadow-[0_24px_60px_-20px_rgba(4,30,66,0.35)] lg:col-span-5">
            <div>
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
                AMARA EXECUTION PLAN
              </p>
              <h2 className="font-display mt-2 text-[24px] font-bold">Ready to operate for {profile.name}</h2>

              {/* Audio Preview Card */}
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
                    <p className="font-mono text-[11px] text-[#bfdbfe]">{selectedVoice}</p>
                  </div>
                </div>
                <AiWaveform active={playingGreeting} bars={10} colorClass="bg-[#60a5fa]" heightClass="h-4" />
              </div>

              <div className="mt-5 flex flex-col gap-3 text-[13.5px] text-white/90">
                <div className="rounded-[10px] bg-white/8 px-3.5 py-2.5">
                  ✓ Answer calls &amp; WhatsApp using your verified profile
                </div>
                <div className="rounded-[10px] bg-white/8 px-3.5 py-2.5">
                  ✓ Qualify leads on scope, budget &amp; timeline
                </div>
                <div className="rounded-[10px] bg-white/8 px-3.5 py-2.5">
                  ✓ {profile.directionApplied ? 'Ask before booking discovery calls' : 'Book within confirmed hours'}
                </div>
              </div>
            </div>

            <div className="rounded-[12px] border border-white/15 bg-[#041633]/65 p-4 text-[12.5px] text-white/80">
              <strong className="text-white">Human-in-the-loop:</strong> Pricing exceptions and VIP bookings always route to your Approvals queue.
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
