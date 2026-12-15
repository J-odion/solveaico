import { useState } from 'react';
import { motion } from 'motion/react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { FooterWordmark } from '../components/FooterWordmark';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import type { RouteScreen } from '../types/app';

type RoleCategory = 'All' | 'Telephony & SIP' | 'AI & Dialect ML' | 'Solutions & Ops';

const OPEN_ROLES: {
  id: string;
  title: string;
  category: Exclude<RoleCategory, 'All'>;
  location: string;
  comp: string;
  summary: string;
  tags: string[];
}[] = [
  {
    id: 'role-sip',
    title: 'Lead Telephony & SIP Protocol Architect',
    category: 'Telephony & SIP',
    location: 'Lagos or Remote · Full-time',
    comp: '$130,000 – $160,000 · Equity',
    summary:
      'Architect carrier-grade softswitches handling high-concurrency voice across MTN, Airtel, and regional SIP interconnects.',
    tags: ['Kamailio', 'FreeSWITCH', 'RTP / SRTP', 'Go / Rust'],
  },
  {
    id: 'role-ml',
    title: 'Senior Acoustic Model & Dialect ML Engineer',
    category: 'AI & Dialect ML',
    location: 'Nairobi, Lagos or Remote · Full-time',
    comp: '$120,000 – $150,000 · Equity',
    summary:
      'Train quantized streaming ASR/TTS models solving multilingual code-switching across Nigerian Pidgin, Yoruba, Hausa, and Igbo.',
    tags: ['PyTorch', 'Streaming VAD', 'TensorRT-LLM'],
  },
  {
    id: 'role-wa',
    title: 'WhatsApp Cloud API & Workflow Engineer',
    category: 'Solutions & Ops',
    location: 'Remote (Africa / GMT±1) · Full-time',
    comp: '$90,000 – $120,000 · Equity',
    summary:
      'Build zero-drop messaging pipelines processing voice notes, Paystack/Flutterwave checkouts, and live CRM webhooks.',
    tags: ['Meta Cloud API', 'TypeScript', 'Postgres'],
  },
  {
    id: 'role-ling',
    title: 'Linguistic Data Specialist (Pidgin, Yoruba, Hausa, Igbo)',
    category: 'AI & Dialect ML',
    location: 'Lagos or Remote · Full-time',
    comp: '$55,000 – $75,000 · Equity',
    summary:
      'Construct phonetic pronunciation lexicons and benchmark multi-dialect TTS models for natural Nigerian intonation and cadence.',
    tags: ['Phonology', 'Dialect QA', 'Voice Evaluation'],
  },
];

function SolveAiIconMark({ className = 'h-7' }: { className?: string }) {
  return (
    <span className={`inline-block aspect-[300/486] overflow-hidden ${className}`} aria-label="Solve AI">
      <img
        alt="Solve AI Icon"
        src={imgOfficialSolveAiLogo}
        className="h-full w-auto max-w-none select-none object-left"
      />
    </span>
  );
}

export function CareersScreen({
  isDark,
  onNavigate,
}: {
  isDark: boolean;
  onNavigate: (screen: RouteScreen) => void;
}) {
  const [category, setCategory] = useState<RoleCategory>('All');
  const [applyingRole, setApplyingRole] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantLink, setApplicantLink] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const filtered = OPEN_ROLES.filter((r) => category === 'All' || r.category === category);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((c) => (c === msg ? null : c)), 3200);
  };

  return (
    <div className={`relative min-h-screen w-full overflow-x-clip bg-white text-[#062f65] ${isDark ? 'theme-dark' : ''}`}>
      <SubtleConnectionBackdrop />
      {toast && (
        <div
          role="status"
          className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-[10px] border border-[#26734c]/30 bg-[#e8f4ed] px-4 py-2.5 text-[13px] font-medium text-[#14532d] shadow-lg"
        >
          ✓ {toast}
        </div>
      )}

      {/* Minimal Header */}
      <header className="w-full border-b border-[#dde5ef] bg-white">
        <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[80px]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="h-[48px] w-[132px] cursor-pointer"
          >
            <img alt="Solve AI" className="h-full w-full object-cover" src={imgOfficialSolveAiLogo} />
          </button>
          <ActionButton label="← Back to home" variant="outline" onClick={() => onNavigate('home')} />
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[1440px] px-6 py-[64px] md:px-12 lg:px-[80px]">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-[780px]"
        >
          <motion.p
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#dde5ef] bg-[#f8fafc] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#062f65]"
          >
            <span className="size-2 animate-pulse rounded-full bg-[#16a34a]" />
            CAREERS AT SOLVE AI
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 text-[40px] font-medium leading-[1.08] tracking-[-1.5px] text-[#062f65] sm:text-[54px]"
          >
            Build the voice infrastructure for African commerce.
          </motion.h1>
          <p className="mt-4 text-[18px] leading-[1.5] text-[#536477]">
            Direct carrier interconnects and sub-second conversational AI — engineered for Nigerian and pan-African businesses.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'HUBS', value: 'Lagos · Nairobi · Remote' },
            { label: 'TELEPHONY', value: 'Tier-1 Carrier SIP' },
            { label: 'COMPENSATION', value: 'USD + Equity' },
            { label: 'CULTURE', value: 'High-Agency Pods' },
          ].map((stat) => (
            <div key={stat.label} className="ai-glass-card rounded-[14px] p-5">
              <p className="text-[10px] font-bold tracking-wider text-[#536477]">{stat.label}</p>
              <p className="mt-1 text-[15px] font-semibold text-[#062f65]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Operating Principles */}
        <div className="mt-14">
          <p className="text-[11px] font-bold tracking-wider text-[#536477]">OPERATING PRINCIPLES</p>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              {
                num: '01',
                title: 'Boots-on-the-Ground Telephony',
                desc: 'We peer directly with local telco trunks and optimize for real-world street acoustics — not fragile lab demos.',
              },
              {
                num: '02',
                title: 'Dialect & Cultural Fidelity',
                desc: 'Nigerian Pidgin, Yoruba, Hausa, and Igbo are first-class citizens built into our streaming voice pipeline.',
              },
              {
                num: '03',
                title: 'Outcome-First Engineering',
                desc: 'Businesses shouldn’t wrestle with DIY workflow builders. We ship an assistant that simply works.',
              },
              {
                num: '04',
                title: 'Extreme Ownership',
                desc: 'Small, senior squads with direct autonomy from protocol layer to customer experience.',
              },
            ].map((item, idx) => {
              const iconOnly = idx % 2 === 0;
              return (
                <div key={item.num} className="ai-glass-card rounded-[16px] p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[12px] font-bold text-[#2563eb]">{item.num}</p>
                    {iconOnly ? (
                      <SolveAiIconMark className="h-5 opacity-90" />
                    ) : (
                      <img
                        alt="Solve AI"
                        src={imgOfficialSolveAiLogo}
                        className="h-5 w-auto object-contain opacity-85"
                      />
                    )}
                  </div>
                  <h2 className="mt-2 text-[20px] font-medium text-[#062f65]">{item.title}</h2>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#536477]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Open Roles */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[28px] font-medium text-[#062f65]">Open roles</h2>
              <p className="mt-1 text-[14px] text-[#536477]">{filtered.length} positions open</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Telephony & SIP', 'AI & Dialect ML', 'Solutions & Ops'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors ${
                    category === cat
                      ? 'bg-[#062f65] text-white'
                      : 'border border-[#dde5ef] bg-white text-[#062f65] hover:bg-[#f0f4f9]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            {filtered.map((role, idx) => {
              const iconOnly = idx % 2 === 0;
              return (
                <div
                  key={role.id}
                  className="ai-glass-card flex flex-col justify-between gap-4 rounded-[16px] p-6 md:flex-row md:items-center"
                >
                  <div className="max-w-[720px]">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#536477]">
                      {iconOnly ? (
                        <SolveAiIconMark className="mr-1 h-4" />
                      ) : (
                        <img
                          alt="Solve AI"
                          src={imgOfficialSolveAiLogo}
                          className="mr-1 h-4 w-auto object-contain opacity-85"
                        />
                      )}
                      <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 font-medium text-[#062f65]">
                        {role.category}
                      </span>
                      <span>{role.location}</span>
                      <span>·</span>
                      <span className="font-medium text-[#062f65]">{role.comp}</span>
                    </div>
                    <h3 className="mt-2 text-[20px] font-medium text-[#062f65]">{role.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-[1.5] text-[#536477]">{role.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[6px] bg-[#f0f4f9] px-2.5 py-1 text-[11px] font-medium text-[#062f65]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ActionButton
                    label="Apply now"
                    arrow="→"
                    variant="navy"
                    onClick={() => setApplyingRole(role.title)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Open Pitch */}
        <div className="ai-obsidian-panel mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[18px] p-8 text-white">
          <div>
            <div className="mb-2">
              <SolveAiIconMark className="h-5" />
            </div>
            <h2 className="text-[24px] font-medium text-white">Don’t see your exact role?</h2>
            <p className="mt-1 text-[14px] text-white/80">
              Send us a note on what you’ve built in telephony, speech ML, or workflow automation.
            </p>
          </div>
          <ActionButton
            label="Send open pitch"
            arrow="↗"
            variant="navy"
            className="!bg-[#2563eb] !text-white"
            onClick={() => setApplyingRole('General / Open Pitch')}
          />
        </div>
      </main>

      <footer className="relative z-10 w-full bg-white">
        <FooterWordmark />
      </footer>

      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setApplyingRole(null)}
        >
          <form
            className="w-full max-w-[460px] rounded-[14px] border border-[#dde5ef] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              flash(`Application submitted for ${applyingRole}`);
              setApplicantName('');
              setApplicantEmail('');
              setApplicantLink('');
              setApplyingRole(null);
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[#062f65]">Apply to Solve AI</h2>
                <p className="mt-1 text-[13px] text-[#536477]">{applyingRole}</p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9]"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 flex flex-col gap-3.5">
              <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                Full name
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                Email address
                <input
                  type="email"
                  required
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                LinkedIn / GitHub / Portfolio URL
                <input
                  type="url"
                  required
                  value={applicantLink}
                  onChange={(e) => setApplicantLink(e.target.value)}
                  placeholder="https://"
                  className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                className="h-[36px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-[36px] cursor-pointer rounded-[8px] bg-[#062f65] px-4 text-[13px] font-medium text-white hover:opacity-90"
              >
                Submit application
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
