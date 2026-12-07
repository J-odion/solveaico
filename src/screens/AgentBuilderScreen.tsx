import { useState } from 'react';
import imgAgentsIcon from '../assets/icon-agents.svg';
import imgCallsIcon from '../assets/icon-calls.svg';
import { ActionButton } from '../components/ActionButton';
import { AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { ThemedSelect } from '../components/ThemedSelect';

type AgentRow = {
  id: string;
  name: string;
  badge?: string;
  type: 'Outbound' | 'Inbound' | 'Hybrid';
  voice: string;
  quality: string;
  personality: string;
  trainingSources: number;
  enabled: boolean;
  subAccount: string;
  created: string;
};

type VoiceProfile = {
  id: string;
  name: string;
  accent: string;
  sample: string;
  pitch: number;
};

const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: 'adaeze',
    name: 'Adaeze',
    accent: 'Nigerian · Igbo (Warm)',
    sample: 'Hello, this is Amara calling from your studio. Let me help qualify your project and find a great time.',
    pitch: 1.08,
  },
  {
    id: 'tunde',
    name: 'Tunde',
    accent: 'Nigerian · Yoruba (Assured)',
    sample: 'Good morning! I am following up on your website enquiry and checking which time works best for you.',
    pitch: 0.94,
  },
  {
    id: 'amina',
    name: 'Amina',
    accent: 'Nigerian · Hausa (Clear)',
    sample: 'Hi there, thank you for reaching out. Let me confirm your goals and hold a calendar slot for you.',
    pitch: 1.06,
  },
  {
    id: 'chidi',
    name: 'Chidi',
    accent: 'Nigerian · Pidgin (Friendly)',
    sample: 'How far! Amara desk here. Make we lock in your consultation time for this week.',
    pitch: 0.96,
  },
  {
    id: 'river',
    name: 'River',
    accent: 'American (Executive)',
    sample: 'Hi, thanks for reaching out. I have reviewed your request and prepared two calendar options.',
    pitch: 0.95,
  },
  {
    id: 'heath',
    name: 'Heath',
    accent: 'British (Polished)',
    sample: 'Good afternoon. I am coordinating your enquiry and confirming your preferred consultation window.',
    pitch: 0.92,
  },
];

const STUDIO_STEPS = [
  { id: 1, title: 'Identity & Role' },
  { id: 2, title: 'Voice & Quality' },
  { id: 3, title: 'Personality & Rules' },
  { id: 4, title: 'Training & Knowledge' },
  { id: 5, title: 'Test & Launch' },
];

export function AgentBuilderScreen({ businessName }: { businessName: string }) {
  const [agents, setAgents] = useState<AgentRow[]>([
    {
      id: 'agent-amara-inbound',
      name: 'Amara Inbound',
      badge: 'Primary',
      type: 'Inbound',
      voice: 'Adaeze · Studio HD',
      quality: 'Studio HD',
      personality: 'Warm & Concise',
      trainingSources: 3,
      enabled: true,
      subAccount: businessName,
      created: 'Nov 27, 2026',
    },
    {
      id: 'agent-amara-outbound',
      name: 'Amara Follow-Up',
      badge: 'Adaptive',
      type: 'Outbound',
      voice: 'Tunde · Low-Latency',
      quality: 'Low-Latency',
      personality: 'Proactive & Polite',
      trainingSources: 2,
      enabled: true,
      subAccount: businessName,
      created: 'Dec 1, 2026',
    },
  ]);

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [workspaceFilter, setWorkspaceFilter] = useState('All workspaces');

  // 5-Step Agent Creation & Training Studio state
  const [studioOpen, setStudioOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [newName, setNewName] = useState('Amara Concierge');
  const [newType, setNewType] = useState<'Outbound' | 'Inbound' | 'Hybrid'>('Inbound');
  const [agentGoal, setAgentGoal] = useState(
    'Qualify inbound enquiries, capture budget and timeline, and book discovery calls within approved hours.'
  );

  // Voice & Quality
  const [selectedVoice, setSelectedVoice] = useState<string>('adaeze');
  const [voiceQuality, setVoiceQuality] = useState<'Studio HD' | 'Low-Latency'>('Studio HD');
  const [voiceSpeed, setVoiceSpeed] = useState(1.0);
  const [expressiveness, setExpressiveness] = useState(72);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  // Personality & Guardrails
  const [warmth, setWarmth] = useState(75);
  const [conciseness, setConciseness] = useState(65);
  const [holdVipBookings, setHoldVipBookings] = useState(true);
  const [escalatePricing, setEscalatePricing] = useState(true);
  const [allowTakeover, setAllowTakeover] = useState(true);

  // Training & Knowledge
  const [websiteUrl, setWebsiteUrl] = useState('https://northstar.studio');
  const [knowledgeNotes, setKnowledgeNotes] = useState(
    'We design brand identities and websites for growing businesses. Standard discovery calls run 20 minutes Mon–Sat.'
  );
  const [faqInput, setFaqInput] = useState('');
  const [trainingItems, setTrainingItems] = useState<string[]>([
    'Website: northstar.studio (services & pricing)',
    'FAQ: Turnaround time is 3–5 weeks for brand + web',
    'Guardrail: Never quote custom multi-brand discounts without approval',
  ]);

  const trainingRequirements = [
    {
      label: 'Business profile & services',
      required: true,
      met: knowledgeNotes.trim().length > 20,
    },
    {
      label: 'Website or knowledge source',
      required: true,
      met: Boolean(websiteUrl.trim()) || trainingItems.length > 0,
    },
    {
      label: 'Escalation & approval rules',
      required: true,
      met: holdVipBookings || escalatePricing,
    },
    {
      label: 'FAQ / objection playbook (2+ items)',
      required: false,
      met: trainingItems.length >= 2,
    },
  ];
  const readinessPct = Math.round(
    (trainingRequirements.filter((r) => r.met).length / trainingRequirements.length) * 100
  );

  // Test & Launch
  const [testPrompt, setTestPrompt] = useState('Hi, how much does a brand identity and website take?');
  const [testReply, setTestReply] = useState<string | null>(null);

  const filtered = agents.filter((a) => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || a.type === typeFilter;
    const matchesWs = workspaceFilter === 'All workspaces' || a.subAccount === workspaceFilter;
    return matchesSearch && matchesType && matchesWs;
  });

  const activeVoice = VOICE_PROFILES.find((v) => v.id === selectedVoice) ?? VOICE_PROFILES[0];

  const previewVoice = (voice: VoiceProfile) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (playingVoiceId === voice.id) {
      window.speechSynthesis.cancel();
      setPlayingVoiceId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(voice.sample);
    u.rate = voiceSpeed;
    u.pitch = voice.pitch;
    u.onend = () => setPlayingVoiceId(null);
    u.onerror = () => setPlayingVoiceId(null);
    setPlayingVoiceId(voice.id);
    window.speechSynthesis.speak(u);
  };

  const personalityLabel = `${warmth >= 60 ? 'Warm' : 'Formal'} & ${conciseness >= 60 ? 'Concise' : 'Detailed'}`;

  const runSimulation = () => {
    const tonePrefix =
      warmth >= 60
        ? `Thanks so much for reaching out to ${businessName}! `
        : `Good day, thank you for contacting ${businessName}. `;
    const approvalNote = escalatePricing
      ? 'Since you asked about custom pricing, I am queuing your exact scope for our team’s quick approval and can hold a 20-minute discovery slot.'
      : 'Our standard packages start with a 20-minute discovery call—would tomorrow at 10:00am work for you?';
    const full = `${tonePrefix}${approvalNote}`;
    setTestReply(full);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(full);
      u.rate = voiceSpeed;
      u.pitch = activeVoice.pitch;
      window.speechSynthesis.speak(u);
    }
  };

  const launchAgent = () => {
    if (!newName.trim()) return;
    setAgents((prev) => [
      {
        id: `agent-${Date.now()}`,
        name: newName.trim(),
        badge: 'Trained',
        type: newType,
        voice: `${activeVoice.name} · ${voiceQuality}`,
        quality: voiceQuality,
        personality: personalityLabel,
        trainingSources: trainingItems.length + (websiteUrl.trim() ? 1 : 0),
        enabled: true,
        subAccount: businessName,
        created: 'Just now',
      },
      ...prev,
    ]);
    setStudioOpen(false);
    setStep(1);
    setTestReply(null);
  };

  return (
    <div data-node-id="1:3503">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">
            Agent Creation &amp; Training Studio
          </p>
          <h1 className="font-display mt-1 text-[30px] font-bold leading-[1.25] text-[#041e42]">
            Agent Builder
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Create, train, configure voice &amp; personality, and test your Amara agents before going live.
          </p>
        </div>
        <ActionButton
          label={studioOpen ? 'Close studio' : 'Create & train agent'}
          arrow="↗"
          variant="navy"
          onClick={() => {
            setStudioOpen((prev) => !prev);
            setStep(1);
          }}
        />
      </div>

      {/* Always-visible Creation & Training Pipeline Overview */}
      <div className="mt-5 rounded-[14px] border border-[#dbe4f0] bg-gradient-to-r from-[#f8fafd] via-white to-[#eff6ff] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#2563eb]">
              Guided Creation &amp; Training Flow
            </p>
            <p className="text-[13px] text-[#4b5e76]">
              Click any stage to configure voice, personality, training requirements, or run a live simulation.
            </p>
          </div>
          <span className="rounded-full bg-[#e8f4ed] px-3 py-1 text-[11.5px] font-semibold text-[#26734c]">
            Training Readiness: {readinessPct}%
          </span>
        </div>
        <div className="mt-3">
          <AiTelemetryStrip
            model="Amara-Voice v2.4"
            latency={voiceQuality === 'Low-Latency' ? '260ms' : '340ms'}
            confidence={`${Math.max(85, readinessPct)}%`}
            guardrails={`${[holdVipBookings, escalatePricing, allowTakeover].filter(Boolean).length} Active`}
          />
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {STUDIO_STEPS.map((s) => {
            const active = studioOpen && step === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setStudioOpen(true);
                  setStep(s.id);
                }}
                className={`cursor-pointer rounded-[10px] border p-3 text-left transition-all ${
                  active
                    ? 'border-[#2563eb] bg-[#eff6ff] shadow-xs'
                    : 'border-[#dbe4f0] bg-white hover:border-[#2563eb]/40 hover:bg-[#f8fafd]'
                }`}
              >
                <span className="font-mono text-[10.5px] font-bold text-[#2563eb]">0{s.id}</span>
                <p className="mt-0.5 text-[12.5px] font-semibold text-[#041e42]">{s.title}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5-Step Agent Creation, Voice, Personality & Training Studio */}
      {studioOpen && (
        <section className="mt-6 rounded-[16px] border border-[#2563eb]/25 bg-white p-5 shadow-[0_12px_32px_-12px_rgba(4,30,66,0.12)] sm:p-6">
          {/* Stepper Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dbe4f0] pb-4">
            <div className="flex flex-wrap gap-2">
              {STUDIO_STEPS.map((s) => {
                const active = step === s.id;
                const done = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                      active
                        ? 'bg-[#041e42] text-white shadow-xs'
                        : done
                          ? 'bg-[#2563eb]/10 text-[#1d4ed8]'
                          : 'bg-[#f4f7fb] text-[#4b5e76] hover:text-[#041e42]'
                    }`}
                  >
                    {done ? '✓ ' : `${s.id}. `}
                    {s.title}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11.5px] font-medium text-[#4b5e76]">
              Step {step} / 5
            </span>
          </div>

          {/* Step 1: Identity & Role */}
          {step === 1 && (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-[#041e42]">
                Agent name
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Amara Concierge"
                  className="h-[42px] rounded-[10px] border border-[#dbe4f0] bg-[#f8fafd] px-3.5 text-[14px] font-normal outline-none focus:border-[#2563eb] focus:bg-white"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-[#041e42]">
                Agent channel role
                <ThemedSelect
                  value={newType}
                  options={['Inbound', 'Outbound', 'Hybrid']}
                  onChange={(val) => setNewType(val as 'Outbound' | 'Inbound' | 'Hybrid')}
                />
              </label>

              <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-[#041e42] md:col-span-2">
                Primary mission &amp; qualification goal
                <textarea
                  rows={3}
                  value={agentGoal}
                  onChange={(e) => setAgentGoal(e.target.value)}
                  className="w-full rounded-[10px] border border-[#dbe4f0] bg-[#f8fafd] p-3.5 text-[13.5px] font-normal outline-none focus:border-[#2563eb] focus:bg-white"
                />
              </label>
            </div>
          )}

          {/* Step 2: Voice Selection & Quality */}
          {step === 2 && (
            <div className="mt-5 flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {VOICE_PROFILES.map((voice) => {
                  const isSelected = selectedVoice === voice.id;
                  const isPlaying = playingVoiceId === voice.id;
                  return (
                    <div
                      key={voice.id}
                      onClick={() => setSelectedVoice(voice.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-[12px] border p-3.5 transition-all ${
                        isSelected
                          ? 'border-[#2563eb] bg-[#eff6ff]'
                          : 'border-[#dbe4f0] bg-white hover:bg-[#f8fafd]'
                      }`}
                    >
                      <div>
                        <p className="text-[14px] font-semibold text-[#041e42]">{voice.name}</p>
                        <p className="text-[12px] text-[#4b5e76]">{voice.accent}</p>
                        {isPlaying && (
                          <div className="mt-1.5">
                            <AiWaveform active bars={12} colorClass="bg-[#2563eb]" heightClass="h-3.5" />
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          previewVoice(voice);
                        }}
                        aria-label={`Preview ${voice.name}`}
                        className={`flex size-[32px] cursor-pointer items-center justify-center rounded-full text-[11px] ${
                          isPlaying ? 'bg-[#2563eb] text-white' : 'bg-[#f4f7fb] text-[#041e42]'
                        }`}
                      >
                        {isPlaying ? '❚❚' : '▶'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] p-4 md:grid-cols-3">
                <div>
                  <p className="text-[12px] font-semibold text-[#041e42]">Voice quality tier</p>
                  <div className="mt-2 flex gap-2">
                    {(['Studio HD', 'Low-Latency'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setVoiceQuality(tier)}
                        className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-semibold ${
                          voiceQuality === tier
                            ? 'bg-[#041e42] text-white'
                            : 'border border-[#dbe4f0] bg-white text-[#4b5e76]'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[12px] font-semibold text-[#041e42]">
                    <span>Speaking pace</span>
                    <span className="font-mono">{voiceSpeed.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.85}
                    max={1.2}
                    step={0.05}
                    value={voiceSpeed}
                    onChange={(e) => setVoiceSpeed(Number(e.target.value))}
                    className="mt-3 w-full cursor-pointer accent-[#2563eb]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[12px] font-semibold text-[#041e42]">
                    <span>Expressiveness &amp; clarity</span>
                    <span className="font-mono">{expressiveness}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={expressiveness}
                    onChange={(e) => setExpressiveness(Number(e.target.value))}
                    className="mt-3 w-full cursor-pointer accent-[#2563eb]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Personality & Guardrails */}
          {step === 3 && (
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-4 rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] p-4">
                <p className="text-[13px] font-bold text-[#041e42]">Personality Calibration</p>
                <div>
                  <div className="flex justify-between text-[12px] font-medium text-[#041e42]">
                    <span>Formal</span>
                    <span className="font-semibold text-[#2563eb]">Warmth: {warmth}%</span>
                    <span>Warm &amp; Conversational</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={warmth}
                    onChange={(e) => setWarmth(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer accent-[#2563eb]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[12px] font-medium text-[#041e42]">
                    <span>Detailed</span>
                    <span className="font-semibold text-[#2563eb]">Conciseness: {conciseness}%</span>
                    <span>Direct &amp; Crisp</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={conciseness}
                    onChange={(e) => setConciseness(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer accent-[#2563eb]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-[12px] border border-[#dbe4f0] bg-white p-4">
                <p className="text-[13px] font-bold text-[#041e42]">Human Approval Guardrails</p>
                {[
                  {
                    label: 'Hold VIP discovery bookings for human sign-off',
                    checked: holdVipBookings,
                    toggle: () => setHoldVipBookings((v) => !v),
                  },
                  {
                    label: 'Escalate custom pricing & discount requests',
                    checked: escalatePricing,
                    toggle: () => setEscalatePricing((v) => !v),
                  },
                  {
                    label: 'Allow instant human takeover mid-conversation',
                    checked: allowTakeover,
                    toggle: () => setAllowTakeover((v) => !v),
                  },
                ].map((rule) => (
                  <label
                    key={rule.label}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-[8px] border border-[#dbe4f0] px-3 py-2.5 text-[12.5px] text-[#041e42]"
                  >
                    <span>{rule.label}</span>
                    <input
                      type="checkbox"
                      checked={rule.checked}
                      onChange={rule.toggle}
                      className="size-4 accent-[#2563eb]"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Training & Knowledge */}
          {step === 4 && (
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-[#041e42]">
                  Website URL to sync
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="h-[40px] rounded-[10px] border border-[#dbe4f0] bg-[#f8fafd] px-3.5 text-[13.5px] font-normal outline-none focus:border-[#2563eb] focus:bg-white"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-[#041e42]">
                  Business context &amp; objection handling
                  <textarea
                    rows={4}
                    value={knowledgeNotes}
                    onChange={(e) => setKnowledgeNotes(e.target.value)}
                    className="w-full rounded-[10px] border border-[#dbe4f0] bg-[#f8fafd] p-3 text-[13px] font-normal outline-none focus:border-[#2563eb] focus:bg-white"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-3 rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-bold text-[#041e42]">
                    Training Requirements &amp; Sources ({trainingItems.length})
                  </p>
                  <span className="font-mono text-[11.5px] font-semibold text-[#2563eb]">
                    {readinessPct}% ready
                  </span>
                </div>

                {/* Required vs Recommended Checklist */}
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {trainingRequirements.map((req) => (
                    <div
                      key={req.label}
                      className={`flex items-center justify-between rounded-[8px] border px-2.5 py-1.5 text-[11.5px] ${
                        req.met
                          ? 'border-[#26734c]/25 bg-[#e8f4ed] text-[#14532d]'
                          : 'border-[#dbe4f0] bg-white text-[#4b5e76]'
                      }`}
                    >
                      <span>{req.met ? '✓ ' : '○ '}{req.label}</span>
                      <span className="text-[10px] font-semibold uppercase">
                        {req.required ? 'Req' : 'Opt'}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={faqInput}
                    onChange={(e) => setFaqInput(e.target.value)}
                    placeholder="Add FAQ, script line, or policy…"
                    className="h-[38px] min-w-[180px] flex-1 rounded-[8px] border border-[#dbe4f0] bg-white px-3 text-[13px] outline-none focus:border-[#2563eb]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!faqInput.trim()) return;
                      setTrainingItems((prev) => [`Custom rule: ${faqInput.trim()}`, ...prev]);
                      setFaqInput('');
                    }}
                    className="h-[38px] cursor-pointer rounded-[8px] bg-[#041e42] px-3.5 text-[12.5px] font-semibold text-white"
                  >
                    + Add
                  </button>
                  <label className="inline-flex h-[38px] cursor-pointer items-center rounded-[8px] border border-[#dbe4f0] bg-white px-3 text-[12px] font-semibold text-[#041e42] hover:bg-[#f4f7fb]">
                    Upload doc
                    <input
                      type="file"
                      accept=".pdf,.txt,.doc,.docx,.csv"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setTrainingItems((prev) => [`Document: ${file.name}`, ...prev]);
                          e.target.value = '';
                        }
                      }}
                    />
                  </label>
                </div>
                <ul className="flex flex-col gap-2 text-[12.5px] text-[#041e42]">
                  {trainingItems.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-center justify-between rounded-[8px] border border-[#dbe4f0] bg-white px-3 py-2"
                    >
                      <span>✓ {item}</span>
                      <button
                        type="button"
                        onClick={() => setTrainingItems((prev) => prev.filter((_, i) => i !== idx))}
                        className="cursor-pointer text-[11px] text-[#4b5e76] hover:text-red-600"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Step 5: Test & Launch */}
          {step === 5 && (
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] p-4 md:col-span-5">
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#2563eb]">
                  Agent Configuration Summary
                </p>
                <dl className="mt-3 flex flex-col gap-2 text-[13px]">
                  <div className="flex justify-between">
                    <dt className="text-[#4b5e76]">Name</dt>
                    <dd className="font-semibold text-[#041e42]">{newName}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4b5e76]">Role</dt>
                    <dd className="font-semibold text-[#041e42]">{newType}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4b5e76]">Voice</dt>
                    <dd className="font-semibold text-[#041e42]">
                      {activeVoice.name} ({voiceQuality})
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4b5e76]">Personality</dt>
                    <dd className="font-semibold text-[#041e42]">{personalityLabel}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4b5e76]">Training Sources</dt>
                    <dd className="font-semibold text-[#041e42]">{trainingItems.length + 1} synced</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col gap-3 rounded-[12px] border border-[#dbe4f0] bg-white p-4 md:col-span-7">
                <p className="text-[13px] font-bold text-[#041e42]">Test Before Launching</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testPrompt}
                    onChange={(e) => setTestPrompt(e.target.value)}
                    className="h-[40px] flex-1 rounded-[8px] border border-[#dbe4f0] bg-[#f8fafd] px-3 text-[13px] outline-none focus:border-[#2563eb]"
                  />
                  <button
                    type="button"
                    onClick={runSimulation}
                    className="cursor-pointer rounded-[8px] bg-[#2563eb] px-4 text-[12.5px] font-semibold text-white hover:bg-[#1d4ed8]"
                  >
                    Simulate &amp; Speak
                  </button>
                </div>
                {testReply && (
                  <div className="rounded-[10px] border border-[#2563eb]/20 bg-[#eff6ff] p-3.5 text-[13px] leading-[1.5] text-[#041e42]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                      {newName} ({activeVoice.name})
                    </p>
                    <p className="mt-1">{testReply}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer Stepper Controls */}
          <div className="mt-6 flex items-center justify-between border-t border-[#dbe4f0] pt-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="cursor-pointer rounded-[8px] border border-[#dbe4f0] px-4 py-2 text-[13px] font-medium text-[#041e42] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Previous
            </button>
            {step < 5 ? (
              <ActionButton
                label="Next step"
                arrow="→"
                variant="navy"
                onClick={() => setStep((s) => Math.min(5, s + 1))}
              />
            ) : (
              <ActionButton
                label="Launch trained agent"
                arrow="↗"
                variant="navy"
                onClick={launchAgent}
              />
            )}
          </div>
        </section>
      )}

      {/* Search & Filter Bar */}
      <div className="mt-[24px] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-[12px]">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search agents…"
            className="h-[38px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#041e42] placeholder-[#4b5e76] outline-none focus:border-[#2563eb] sm:w-[310px]"
          />
          <ThemedSelect
            ariaLabel="Filter by type"
            value={typeFilter === 'All' ? 'Type' : typeFilter}
            options={['Type', 'Outbound', 'Inbound', 'Hybrid']}
            onChange={(val) => setTypeFilter(val === 'Type' ? 'All' : val)}
          />
          <ThemedSelect
            ariaLabel="Workspace"
            value={workspaceFilter}
            options={['All workspaces', businessName]}
            onChange={setWorkspaceFilter}
          />
        </div>
        <span className="text-[13px] text-[#4b5e76]">
          {filtered.length} {filtered.length === 1 ? 'agent' : 'agents'}
        </span>
      </div>

      {/* Agents Table */}
      <div className="mt-[22px] overflow-x-auto rounded-[12px] border border-[#dde5ef] bg-white">
        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-[#dde5ef] bg-[#f4f7fb] text-[12px] font-semibold text-[#4b5e76]">
            <tr>
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Role</th>
              <th className="px-6 py-3.5">Voice &amp; Personality</th>
              <th className="px-6 py-3.5">Training</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dde5ef]">
            {filtered.map((agent) => (
              <tr key={agent.id}>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <img alt="" className="size-[24px]" src={imgAgentsIcon} />
                    <span className="text-[15.5px] font-semibold text-[#041e42]">{agent.name}</span>
                    {agent.badge && (
                      <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
                        {agent.badge}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-[#041e42]">
                    <img alt="" className="size-[16px]" src={imgCallsIcon} />
                    <span>{agent.type}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <p className="text-[13px] font-medium text-[#041e42]">{agent.voice}</p>
                  <p className="text-[11.5px] text-[#4b5e76]">{agent.personality}</p>
                </td>
                <td className="px-6 py-5 text-[13px] text-[#4b5e76]">
                  {agent.trainingSources} sources
                </td>
                <td className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() =>
                      setAgents((prev) =>
                        prev.map((a) => (a.id === agent.id ? { ...a, enabled: !a.enabled } : a))
                      )
                    }
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold ${
                      agent.enabled
                        ? 'bg-[#e8f4ed] text-[#26734c]'
                        : 'bg-[#f4f7fb] text-[#4b5e76]'
                    }`}
                  >
                    {agent.enabled ? '● Active' : 'Ⅱ Paused'}
                  </button>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3 text-[13px] font-medium text-[#041e42]">
                    <button
                      type="button"
                      onClick={() => {
                        setNewName(agent.name);
                        setStudioOpen(true);
                        setStep(2);
                      }}
                      className="cursor-pointer text-[#2563eb] hover:underline"
                    >
                      Configure
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAgents((prev) =>
                          prev.map((a) => (a.id === agent.id ? { ...a, enabled: !a.enabled } : a))
                        )
                      }
                      className="cursor-pointer hover:underline"
                    >
                      {agent.enabled ? 'Pause' : 'Launch'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAgents((prev) => prev.filter((a) => a.id !== agent.id))}
                      className="cursor-pointer text-[#4b5e76] hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
