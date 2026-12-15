import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import imgOfficialSolveAiLogo from './assets/solve-ai-logo.png';
import imgConversation from './assets/icon-conversation.svg';
import imgWorkflow from './assets/icon-workflow.svg';
import imgApproval from './assets/icon-approval.svg';
import { ActionButton } from './components/ActionButton';
import { AiTelemetryStrip, AiWaveform } from './components/AiVisualPrimitives';
import { FooterWordmark } from './components/FooterWordmark';
import { HeroScene } from './components/HeroScene';
import { LiveCallSimulatorModal } from './components/LiveCallSimulatorModal';
import { ReviewExampleCard } from './components/ReviewExampleCard';
import { SubtleConnectionBackdrop } from './components/SubtleConnectionBackdrop';
import { AmaraActivationScreen } from './screens/AmaraActivationScreen';
import { WelcomeSolveScreen } from './screens/WelcomeSolveScreen';
import {
  INITIAL_BUSINESS_PROFILE,
  type BusinessProfile,
  type BusinessSizeId,
  type ConnectionsState,
  type RouteScreen,
  type ServiceFocusId,
  type ThemeMode,
} from './types/app';

const FindMyFitFlow = lazy(() => import('./screens/FindMyFitFlow').then((m) => ({ default: m.FindMyFitFlow })));
const OnboardingFlow = lazy(() => import('./screens/OnboardingFlow').then((m) => ({ default: m.OnboardingFlow })));
const CareersScreen = lazy(() => import('./screens/CareersScreen').then((m) => ({ default: m.CareersScreen })));
const LegalScreen = lazy(() => import('./screens/LegalScreen').then((m) => ({ default: m.LegalScreen })));
const WorkspaceDashboard = lazy(() =>
  import('./screens/WorkspaceDashboard').then((m) => ({ default: m.WorkspaceDashboard }))
);

const CAPABILITIES = [
  {
    nodeId: '1:205',
    title: 'Conversations, covered.',
    description: 'Amara answers enquiries, follows up and keeps your customer conversations moving.',
    icon: imgConversation,
    iconInset: 'inset-[17.87%_14%]',
    imgInset: 'inset-[-3.01%_-2.69%]',
  },
  {
    nodeId: '1:209',
    title: 'The next step, handled.',
    description: 'From appointments to follow-ups, Amara keeps the work moving without the busywork.',
    icon: imgWorkflow,
    iconInset: 'inset-[15.94%_14%]',
    imgInset: 'inset-[-2.84%_-2.69%]',
  },
  {
    nodeId: '1:213',
    title: 'The final say, yours.',
    description: 'Review important decisions. Approve what looks right, or redirect what needs to change.',
    icon: imgApproval,
    iconInset: 'inset-[14%_18.29%]',
    imgInset: 'inset-[-2.98%_-3.38%]',
  },
];

const SETUP_STEPS = [
  {
    nodeId: '1:222',
    num: '01',
    title: 'Tell us about your business',
    description: 'Share what you do and what you need help with. Add your website if you have one.',
  },
  {
    nodeId: '1:226',
    num: '02',
    title: 'Amara does the heavy lifting',
    description: 'Amara uses your information to prepare your business details and next steps.',
  },
  {
    nodeId: '1:230',
    num: '03',
    title: 'Verify, approve or redirect',
    description: 'Check the details. Edit any field that is wrong, then approve when you’re happy.',
  },
];

const CONTROL_POINTS = [
  { nodeId: '1:239', text: '01   Approve what looks right.' },
  { nodeId: '1:240', text: '02   Redirect when the plan needs a change.' },
  { nodeId: '1:241', text: '03   Edit any incorrect field yourself.' },
];

const PRICING_POINTS = [
  {
    nodeId: '3:3870',
    title: '01   Your business size',
    description: 'A solo business and a growing team have different needs.',
  },
  {
    nodeId: '3:3873',
    title: '02   The services you need',
    description: 'Conversations, follow-up, or both. You choose the focus.',
  },
  {
    nodeId: '3:3876',
    title: '03   Your recommendation + other options',
    description: 'See a suggested starting budget. Compare before you decide.',
  },
];

const VALID_SCREENS = new Set<RouteScreen>([
  'home',
  'careers',
  'terms',
  'privacy',
  'sign-in',
  'fit-size',
  'fit-services',
  'fit-recommendation',
  'fit-options',
  'create-workspace',
  'talk-to-solve',
  'onboarding-tell',
  'onboarding-prepare',
  'onboarding-verify',
  'onboarding-redirect',
  'onboarding-activating',
  'welcome-solve',
  'dashboard-home',
  'dashboard-analytics',
  'dashboard-approvals',
  'dashboard-billing',
  'dashboard-calls',
  'dashboard-whatsapp',
  'dashboard-sequences',
  'dashboard-contacts',
  'dashboard-subaccounts',
  'dashboard-agents',
  'dashboard-calendars',
  'dashboard-numbers',
  'dashboard-guide',
  'dashboard-settings',
]);

const LIVE_DEMOS = [
  {
    id: 'call',
    label: 'Inbound Call',
    channel: 'Voice · 0.8s pickup',
    lead: '“Hi, do you have any consultation slots open tomorrow afternoon?”',
    amara: '“Yes — 2:00 PM and 3:30 PM WAT are open. Shall I lock in 2:00 PM and send your calendar invite?”',
    outcome: 'Booked on Consultations calendar',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Lead',
    channel: 'WhatsApp · Nigerian Pidgin',
    lead: '“Abeg how much be una annual plan for 5 staff?”',
    amara: '“Our Starter annual plan covers 5 seats with 20% off. Want me to send the breakdown link now?”',
    outcome: 'Qualified & tagged hot_lead',
  },
  {
    id: 'booking',
    label: 'Calendar Booking',
    channel: 'Scheduling · Zero back-and-forth',
    lead: '“Can we move Thursday’s call to Friday morning instead?”',
    amara: '“Done! Moved to Friday at 10:00 AM WAT and updated both invites automatically.”',
    outcome: 'Rescheduled in Cal.com',
  },
  {
    id: 'approval',
    label: 'Approval Escalation',
    channel: 'Actions Hub · Human in control',
    lead: '“We can sign today if you approve a 15% annual discount.”',
    amara: '“Discount exceeds your 10% policy. Escalated to Actions Hub with drafted reply ready for your approval.”',
    outcome: 'Waiting on your 1-click approval',
  },
];

const LANGUAGE_GREETINGS: Record<string, { display: string; speech: string }> = {
  English: {
    display: '“Good afternoon! Welcome to Solve AI. How may Amara assist you today?”',
    speech: 'Good afternoon! Welcome to Solve AI. How may Amara assist you today?',
  },
  'Nigerian Pidgin': {
    display: '“How far! Amara dey here — wetin we fit arrange for you today?”',
    speech: 'How far! Amara day here. Wetin we fit arrange for you today?',
  },
  Yoruba: {
    display: '“Ẹ káàsán! Báwo ni Amara ṣe lè ràn yín lọ́wọ́ lónìí?”',
    speech: 'Eh kah-san! Bah-wo nee Amara shay lay rahn yeen loh-woh loh-nee?',
  },
  Hausa: {
    display: '“Barka da rana! Ta yaya Amara za ta taimaka muku yau?”',
    speech: 'Barka da rah-nah! Ta yah-yah Amara zah ta tay-mah-kah moo-koo yau?',
  },
  Igbo: {
    display: '“Ehihie ọma! Kedu ka Amara ga-esi nyere gị aka taa?”',
    speech: 'Eh-hee-hee oh-mah! Keh-doo ka Amara gah-eh-see nyeh-reh gee ah-kah tah?',
  },
};

const CALL_PROCESS_STAGES = [
  {
    step: '01',
    title: 'Instant Pickup',
    timing: '0.8s',
    badge: 'Incoming Call',
    caller: '“Hello, I’d like to book a consultation for our Lagos office.”',
    amaraAction: 'Answers in 0.8 seconds with your brand greeting and detects Nigerian English.',
    systemLog: 'Caller matched in Contacts · Sub-account: Main Workspace',
  },
  {
    step: '02',
    title: 'Natural Conversation',
    timing: '12s',
    badge: 'Live Dialogue',
    caller: '“Do you have any slot open tomorrow around 2 PM?”',
    amaraAction: 'Checks live calendar availability and confirms 2:00 PM WAT without putting caller on hold.',
    systemLog: 'Calendar queried · 3 open slots found',
  },
  {
    step: '03',
    title: 'Qualify & Book',
    timing: '28s',
    badge: 'Booking Confirmed',
    caller: '“Yes, 2 PM works. Please send the invite to my email.”',
    amaraAction: 'Books the appointment, tags the lead as qualified, and dispatches WhatsApp & email confirmation.',
    systemLog: 'Booked: Wed 14:00 WAT · Tag applied: appointment_set',
  },
  {
    step: '04',
    title: 'Summary & Handoff',
    timing: '34s',
    badge: 'Owner Oversight',
    caller: '“Also, can your manager confirm our 15% annual discount?”',
    amaraAction: 'Logs full transcript + recording and routes the discount exception to your Actions Hub.',
    systemLog: 'Escalated to Actions Hub · Ready for your 1-click approval',
  },
];

const INDUSTRY_USE_CASES = [
  {
    id: 'real-estate',
    label: 'Real Estate',
    metric: '< 5s Lead Response',
    headline: 'Qualify property buyers and book site inspections automatically.',
    bullets: ['Instant WhatsApp & call follow-up on listing enquiries', 'Syncs viewing slots directly to agent calendars'],
  },
  {
    id: 'healthcare',
    label: 'Healthcare & Clinics',
    metric: '84% Booking Conversion',
    headline: 'Answer patient calls 24/7 and reduce missed consultations.',
    bullets: ['Triage routine enquiries and confirm appointment slots', 'Automatic reminders and zero-hold rescheduling'],
  },
  {
    id: 'logistics',
    label: 'Logistics & Dispatch',
    metric: '80%+ Auto-Resolved',
    headline: 'Handle delivery status calls, pin locations, and rider updates.',
    bullets: ['Captures voice notes and resolves order tracking calls', 'Escalates urgent dispatch exceptions to operations'],
  },
  {
    id: 'finance',
    label: 'Financial Services',
    metric: '100% Policy Guardrails',
    headline: 'Keep high-trust customer conversations accurate and auditable.',
    bullets: ['Strict approval boundaries for sensitive account requests', 'Full transcript and action log for compliance'],
  },
];

const COMPARISON_ROWS = [
  { label: 'Time to Launch', solve: 'Seconds (Turnkey with Amara)', diy: '3–6 Months of setup' },
  { label: 'Dialect & Accent Accuracy', solve: 'Nigerian English, Pidgin, Yoruba, Hausa, Igbo', diy: 'Generic foreign-trained ASR' },
  { label: 'Oversight & Control', solve: 'Actions Hub for human approvals', diy: 'Brittle flowcharts & silent drops' },
  { label: 'Telecom Infrastructure', solve: 'Local carrier routing (<1s pickup)', diy: 'DIY webhooks & external trunks' },
];

function readScreenFromHash(): RouteScreen {
  const raw = window.location.hash.replace(/^#\/?/, '') as RouteScreen;
  return VALID_SCREENS.has(raw) ? raw : 'home';
}

export default function App() {
  const [screen, setScreen] = useState<RouteScreen>(() => readScreenFromHash());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDemoId, setActiveDemoId] = useState(LIVE_DEMOS[0].id);
  const [activeLang, setActiveLang] = useState<string>('Nigerian Pidgin');
  const [isPlayingSample, setIsPlayingSample] = useState(false);
  const [simCallOpen, setSimCallOpen] = useState(false);
  const [callStageIdx, setCallStageIdx] = useState(0);
  const [autoPlayCall, setAutoPlayCall] = useState(false);
  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRY_USE_CASES[0].id);
  const activeIndustry = INDUSTRY_USE_CASES.find((i) => i.id === activeIndustryId) ?? INDUSTRY_USE_CASES[0];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24, restDelta: 0.001 });
  const activeDemo = LIVE_DEMOS.find((d) => d.id === activeDemoId) ?? LIVE_DEMOS[0];
  const activeCallStage = CALL_PROCESS_STAGES[callStageIdx] ?? CALL_PROCESS_STAGES[0];

  useEffect(() => {
    if (!autoPlayCall) return;
    const id = window.setInterval(() => {
      setCallStageIdx((prev) => (prev + 1) % CALL_PROCESS_STAGES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [autoPlayCall]);

  const toggleVoiceSample = (lang: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsPlayingSample((p) => !p);
      return;
    }
    if (isPlayingSample) {
      window.speechSynthesis.cancel();
      setIsPlayingSample(false);
      return;
    }
    const text = (LANGUAGE_GREETINGS[lang] ?? LANGUAGE_GREETINGS.English).speech;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-NG';
    utterance.rate = 0.86;
    utterance.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase().includes('ng') && /female|ezinne|ada|amina/i.test(v.name)) ??
      voices.find((v) => v.lang.toLowerCase().includes('ng')) ??
      voices.find((v) => /female|samantha|victoria|karen/i.test(v.name) && v.lang.startsWith('en'));
    if (preferred) utterance.voice = preferred;
    utterance.onend = () => setIsPlayingSample(false);
    utterance.onerror = () => setIsPlayingSample(false);
    setIsPlayingSample(true);
    window.speechSynthesis.speak(utterance);
  };
  const [businessSize, setBusinessSize] = useState<BusinessSizeId>('small');
  const [serviceFocus, setServiceFocus] = useState<ServiceFocusId>('conversations');
  const [profile, setProfile] = useState<BusinessProfile>(INITIAL_BUSINESS_PROFILE);
  const [connections, setConnections] = useState<ConnectionsState>({
    email: false,
    phone: false,
    whatsapp: false,
    calendar: false,
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = window.localStorage.getItem('solve_theme') as ThemeMode | null;
    return saved === 'Dark' || saved === 'Solar' || saved === 'System' || saved === 'Light' ? saved : 'Light';
  });
  const [osDark, setOsDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setOsDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isDark = theme === 'Dark' || (theme === 'System' && osDark);
  const isSolar = theme === 'Solar';

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', isDark);
    document.documentElement.classList.toggle('theme-solar', isSolar);
  }, [isDark, isSolar]);

  const handleChangeTheme = (mode: ThemeMode) => {
    setTheme(mode);
    window.localStorage.setItem('solve_theme', mode);
  };

  useEffect(() => {
    const onHashChange = () => setScreen(readScreenFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: RouteScreen) => {
    setScreen(next);
    window.location.hash = next === 'home' ? '' : `#/${next}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const updateProfile = (patch: Partial<BusinessProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const toggleConnection = (channel: keyof ConnectionsState) => {
    setConnections((prev) => ({ ...prev, [channel]: !prev[channel] }));
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const routeFallback = (
    <div className="flex min-h-screen items-center justify-center bg-[#fafbfd]">
      <AiWaveform active bars={8} colorClass="bg-[#2563eb]" heightClass="h-6" />
    </div>
  );

  if (screen === 'careers') {
    return (
      <Suspense fallback={routeFallback}>
        <CareersScreen isDark={isDark} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (screen === 'terms' || screen === 'privacy') {
    return (
      <Suspense fallback={routeFallback}>
        <LegalScreen mode={screen} isDark={isDark} onNavigate={navigate} />
      </Suspense>
    );
  }

  if (
    screen === 'sign-in' ||
    screen === 'fit-size' ||
    screen === 'fit-services' ||
    screen === 'fit-recommendation' ||
    screen === 'fit-options' ||
    screen === 'create-workspace' ||
    screen === 'talk-to-solve'
  ) {
    return (
      <Suspense fallback={routeFallback}>
        <FindMyFitFlow
          screen={screen}
          businessSize={businessSize}
          serviceFocus={serviceFocus}
          onSelectSize={setBusinessSize}
          onSelectService={setServiceFocus}
          onNavigate={navigate}
          onWorkspaceCreated={() => navigate('onboarding-tell')}
        />
      </Suspense>
    );
  }

  if (
    screen === 'onboarding-tell' ||
    screen === 'onboarding-prepare' ||
    screen === 'onboarding-verify' ||
    screen === 'onboarding-redirect'
  ) {
    return (
      <Suspense fallback={routeFallback}>
        <OnboardingFlow
          screen={screen}
          profile={profile}
          onUpdateProfile={updateProfile}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  if (screen === 'onboarding-activating') {
    return (
      <AmaraActivationScreen
        businessName={profile.name}
        isDark={isDark}
        onComplete={() => navigate('welcome-solve')}
      />
    );
  }

  if (screen === 'welcome-solve') {
    return (
      <WelcomeSolveScreen
        profile={profile}
        isDark={isDark}
        onNavigate={navigate}
      />
    );
  }

  if (
    screen === 'dashboard-home' ||
    screen === 'dashboard-analytics' ||
    screen === 'dashboard-approvals' ||
    screen === 'dashboard-billing' ||
    screen === 'dashboard-calls' ||
    screen === 'dashboard-whatsapp' ||
    screen === 'dashboard-sequences' ||
    screen === 'dashboard-contacts' ||
    screen === 'dashboard-subaccounts' ||
    screen === 'dashboard-agents' ||
    screen === 'dashboard-calendars' ||
    screen === 'dashboard-numbers' ||
    screen === 'dashboard-guide' ||
    screen === 'dashboard-settings'
  ) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#fafbfd]">
            <AiWaveform active bars={8} colorClass="bg-[#2563eb]" heightClass="h-6" />
          </div>
        }
      >
        <WorkspaceDashboard
          screen={screen}
          profile={profile}
          connections={connections}
          theme={theme}
          isDark={isDark}
          onChangeTheme={handleChangeTheme}
          onUpdateProfile={updateProfile}
          onToggleConnection={toggleConnection}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white text-[#062f65]" data-node-id="1:165">
      <SubtleConnectionBackdrop />
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] bg-linear-to-r from-[#041e42] via-[#2563eb] to-[#60a5fa]"
      />
      {/* Navigation */}
      <header className="relative z-20 w-full bg-white" data-node-id="1:166">
        <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[80px]">
          <a href="#top" className="relative h-[52px] w-[142px] shrink-0" data-node-id="1:167">
            <img
              alt="Solve AI"
              className="h-full w-full object-cover"
              src={imgOfficialSolveAiLogo}
            />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-[36px] text-[14px] font-medium text-[#062f65] md:flex"
            data-node-id="1:168"
          >
            <button
              type="button"
              onClick={() => scrollTo('meet-amara')}
              className="cursor-pointer leading-[1.45] whitespace-nowrap hover:opacity-75"
              data-node-id="1:169"
            >
              Meet Amara
            </button>
            <button
              type="button"
              onClick={() => scrollTo('how-it-works')}
              className="cursor-pointer leading-[1.45] whitespace-nowrap hover:opacity-75"
              data-node-id="1:170"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => scrollTo('your-control')}
              className="cursor-pointer leading-[1.45] whitespace-nowrap hover:opacity-75"
              data-node-id="1:171"
            >
              Your control
            </button>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('pricing');
              }}
              className="leading-[1.2] whitespace-nowrap hover:opacity-75"
              data-node-id="3:3919"
            >
              Pricing
            </a>
          </nav>

          <div className="hidden items-center gap-[24px] whitespace-nowrap md:flex" data-node-id="1:172">
            <button
              type="button"
              onClick={() => navigate('sign-in')}
              className="cursor-pointer text-[14px] font-medium leading-[1.45] text-[#062f65] hover:opacity-75"
              data-node-id="1:173"
            >
              Sign in
            </button>
            <ActionButton
              label="Create account"
              arrow="↗"
              variant="navy"
              onClick={() => navigate('create-workspace')}
              data-node-id="1:174"
            />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex size-[40px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[18px] text-[#062f65] md:hidden"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu Dropdown (3:6813) */}
        {mobileMenuOpen && (
          <div className="absolute inset-x-0 top-[88px] z-40 border-b border-[#dde5ef] bg-white px-6 py-5 shadow-lg md:hidden">
            <div className="flex flex-col gap-3 text-[15px] font-medium text-[#062f65]">
              {[
                { label: 'Meet Amara', id: 'meet-amara' },
                { label: 'How it works', id: 'how-it-works' },
                { label: 'Your control', id: 'your-control' },
                { label: 'Pricing', id: 'pricing' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollTo(link.id);
                  }}
                  className="cursor-pointer rounded-[8px] px-3 py-2.5 text-left hover:bg-[#f0f4f9]"
                >
                  {link.label}
                </button>
              ))}
              <div className="my-1 h-px bg-[#dde5ef]" />
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('sign-in');
                }}
                className="cursor-pointer rounded-[8px] px-3 py-2.5 text-left hover:bg-[#f0f4f9]"
              >
                Sign in
              </button>
              <ActionButton
                label="Create account"
                arrow="↗"
                variant="navy"
                className="w-full justify-center"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('create-workspace');
                }}
              />
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero — Meet Amara */}
        <section
          id="meet-amara"
          className="ai-aurora relative w-full overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-white"
          data-node-id="1:175"
        >
          {/* Animated connection network illustrating everything connects in Amara */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 640"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.72]"
            fill="none"
          >
            <motion.path
              d="M80 120 C 320 40, 560 220, 820 140 S 1220 260, 1380 120"
              stroke="#93b4de"
              strokeWidth="2"
              strokeDasharray="8 8"
              animate={{ strokeDashoffset: [0, -64] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M40 420 C 280 340, 520 520, 780 380 S 1180 460, 1400 340"
              stroke="#b0c7e6"
              strokeWidth="2"
              strokeDasharray="6 9"
              animate={{ strokeDashoffset: [0, 60] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M240 80 C 380 260, 620 240, 720 480 S 1060 540, 1260 200"
              stroke="#cbdcf1"
              strokeWidth="1.6"
              strokeDasharray="5 10"
              animate={{ strokeDashoffset: [0, -45] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            {[
              { cx: 80, cy: 120, delay: 0 },
              { cx: 520, cy: 145, delay: 0.6 },
              { cx: 820, cy: 140, delay: 1.2 },
              { cx: 280, cy: 385, delay: 0.3 },
              { cx: 780, cy: 380, delay: 0.9 },
              { cx: 1260, cy: 200, delay: 1.5 },
            ].map((node, i) => (
              <motion.circle
                key={i}
                cx={node.cx}
                cy={node.cy}
                r="5"
                fill="#2563eb"
                animate={{ opacity: [0.35, 0.95, 0.35], r: [4, 6.5, 4] }}
                transition={{ duration: 2.8, delay: node.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </svg>
          <div className="relative mx-auto flex max-w-[1440px] flex-col items-center gap-[40px] px-6 pb-[88px] pt-[60px] md:px-12 lg:flex-row lg:px-[80px] lg:pt-[76px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="flex w-full max-w-[620px] shrink-0 flex-col items-start gap-[24px]"
              data-node-id="1:176"
            >
              <motion.p
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#1d4ed8]"
                data-node-id="1:177"
              >
                <span className="size-2 animate-pulse rounded-full bg-[#2563eb]" />
                SOLVE AI PRESENTS AMARA
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="font-display font-bold leading-[1.03] tracking-[-2px] text-[#041e42] lg:tracking-[-3px]"
                data-node-id="1:178"
              >
                <span className="block text-[52px] sm:text-[72px] lg:text-[100px]">Meet Amara.</span>
                <span className="block bg-gradient-to-r from-[#041e42] via-[#0a3673] to-[#2563eb] bg-clip-text text-[40px] text-transparent sm:text-[56px] lg:text-[77px]">
                  Your <span className="font-editorial font-normal">personalised</span>
                </span>
                <span className="block bg-gradient-to-r from-[#041e42] via-[#0a3673] to-[#2563eb] bg-clip-text text-[40px] text-transparent sm:text-[56px] lg:text-[77px]">
                  assistant.
                </span>
              </motion.h1>
              <div className="max-w-[560px] text-[19px] font-normal leading-[1.5] text-[#4b5e76] sm:text-[22px]" data-node-id="1:179">
                <p>Amara configures, qualifies, and coordinates across calls, WhatsApp, and calendars.</p>
                <p className="mt-1 font-medium text-[#041e42]">You simply approve or redirect.</p>
              </div>
              <div className="flex flex-wrap items-start gap-[12px]" data-node-id="1:180">
                <ActionButton
                  label="Find my fit"
                  arrow="↗"
                  variant="navy"
                  onClick={() => navigate('fit-size')}
                  data-node-id="1:181"
                />
                <ActionButton
                  label="See how it works"
                  arrow="→"
                  variant="outline"
                  onClick={() => scrollTo('how-it-works')}
                  data-node-id="1:182"
                />
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSimCallOpen(true)}
                  className="inline-flex h-[48px] cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#2563eb]/25 bg-[#eff6ff] px-4 text-[13.5px] font-semibold text-[#041e42] shadow-2xs transition-colors hover:border-[#2563eb]/50"
                >
                  <span className="flex size-[24px] items-center justify-center rounded-full bg-[#2563eb] text-[10px] text-white">
                    ▶
                  </span>
                  <span>Simulate Live Call</span>
                  <AiWaveform active bars={6} colorClass="bg-[#2563eb]" heightClass="h-3.5" />
                </motion.button>
              </div>
              <p className="text-[14px] font-normal leading-[1.45] text-[#536477]" data-node-id="1:183">
                Find your starting plan in two questions. Then meet Amara.
              </p>
              <AiTelemetryStrip />
            </motion.div>

            <HeroScene />
          </div>
        </section>

        {/* One assistant, not more software + Live Interactive AI Console */}
        <section className="ai-obsidian-panel relative w-full overflow-hidden border-x-0" data-node-id="1:196">
          <motion.div
            animate={{ opacity: [0.15, 0.3, 0.15], scale: [1, 1.08, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-24 -top-24 size-[360px] rounded-full bg-[#2563eb] blur-3xl"
          />
          <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-[72px] md:px-12 lg:px-[80px]">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-[100px]">
              <motion.h2
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
                className="w-full max-w-[560px] shrink-0 text-[34px] font-medium leading-[1.06] text-white sm:text-[42px]"
                data-node-id="1:197"
              >
                <span className="block">One assistant.</span>
                <span className="block text-[#60a5fa]">Less on your plate.</span>
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="flex w-full max-w-[600px] flex-col items-start gap-[14px] leading-[1.45]"
                data-node-id="1:198"
              >
                <p className="text-[22px] font-medium text-white sm:text-[24px]" data-node-id="1:199">
                  Meet Amara. Leave the busywork behind.
                </p>
                <p className="text-[17px] font-normal text-[#dce6f4] sm:text-[18px]" data-node-id="1:200">
                  No teams of agents to manage. No complicated workflows to build. Just tell Amara what matters to your business.
                </p>
              </motion.div>
            </div>

            {/* Interactive Live AI Simulation with one-time disruptive entrance + circulating linear border glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.91, y: 28, filter: 'brightness(1.45)' }}
              whileInView={{ opacity: 1, scale: [0.91, 1.02, 1], y: 0, filter: 'brightness(1)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[18px] p-[1.5px] shadow-2xl"
            >
              {/* Circulating linear border glow */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#2563eb_305deg,#60a5fa_340deg,transparent_360deg)]"
              />
              {/* One-time disruptive light sweep across the card */}
              <motion.div
                initial={{ x: '-120%', opacity: 0.85 }}
                whileInView={{ x: '160%', opacity: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.95, delay: 0.15, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-y-0 z-20 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/25 to-transparent"
              />

              <div className="relative z-10 rounded-[16px] bg-[#0a234d]/95 p-5 backdrop-blur-md sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="relative flex size-3.5 items-center justify-center">
                      <motion.span
                        animate={{ scale: [1, 2.4, 1], opacity: [0.85, 0, 0.85] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-[#cde85a]"
                      />
                      <span className="relative size-2.5 rounded-full bg-[#cde85a] shadow-[0_0_12px_#cde85a]" />
                    </span>
                    <motion.span
                      animate={{ opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="text-[12px] font-bold tracking-wider text-[#cde85a]"
                    >
                      LIVE AI EXECUTION PREVIEW
                    </motion.span>
                  </div>
                <div className="flex flex-wrap gap-2">
                  {LIVE_DEMOS.map((demo) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setActiveDemoId(demo.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all ${
                        activeDemo.id === demo.id
                          ? 'bg-[#2563eb] text-white shadow-sm'
                          : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                      }`}
                    >
                      {demo.label}
                    </button>
                  ))}
                </div>
              </div>

              <div key={activeDemo.id} className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0 }}
                  className="rounded-[12px] bg-white/10 p-4 lg:col-span-5"
                >
                  <p className="text-[11px] font-bold tracking-wider text-[#dce6f4]">CUSTOMER · {activeDemo.channel}</p>
                  <p className="mt-2 text-[15px] leading-[1.45] text-white">{activeDemo.lead}</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.22 }}
                  className="rounded-[12px] bg-white p-4 text-[#062f65] lg:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold tracking-wider text-[#536477]">AMARA RESPONSE</p>
                    <div className="flex items-center gap-1">
                      {[8, 14, 10, 16, 9].map((h, i) => (
                        <span
                          key={i}
                          className="w-[2.5px] animate-pulse rounded-full bg-[#2563eb]"
                          style={{ height: `${h}px`, animationDelay: `${i * 100}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-[15px] font-medium leading-[1.45] text-[#062f65]">{activeDemo.amara}</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.44 }}
                  className="flex flex-col justify-between rounded-[12px] border border-[#cde85a]/40 bg-[#cde85a]/10 p-4 lg:col-span-2"
                >
                  <p className="text-[11px] font-bold tracking-wider text-[#cde85a]">OUTCOME</p>
                  <p className="mt-2 text-[14px] font-medium text-white">{activeDemo.outcome}</p>
                </motion.div>
              </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* What Amara handles */}
        <section className="w-full bg-white" data-node-id="1:201">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[28px] px-6 py-[88px] md:px-12 lg:px-[80px]">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="text-[12px] font-bold leading-[1.45] text-[#062f65]"
              data-node-id="1:202"
            >
              YOUR BUSINESS, MOVING FORWARD
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-[38px] font-medium leading-[1.06] text-[#062f65] sm:text-[50px]"
              data-node-id="1:203"
            >
              <span className="block">From first hello</span>
              <span className="block">to next opportunity.</span>
            </motion.h2>
            <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3" data-node-id="1:204">
              {CAPABILITIES.map((cap, idx) => (
                <motion.div
                  key={cap.nodeId}
                  data-node-id={cap.nodeId}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.12 }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="ai-glass-card flex flex-col items-start gap-[18px] rounded-[18px] p-[28px]"
                >
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative size-[40px] shrink-0"
                  >
                    <div className={`absolute ${cap.iconInset}`}>
                      <div className={`absolute ${cap.imgInset}`}>
                        <img alt="" className="block size-full max-w-none" src={cap.icon} />
                      </div>
                    </div>
                  </motion.div>
                  <h3 className="text-[24px] font-medium leading-[1.45] text-[#062f65]">{cap.title}</h3>
                  <p className="text-[17px] font-normal leading-[1.45] text-[#536477]">{cap.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works — simple setup */}
        <section id="how-it-works" className="ai-grid-bg w-full border-y border-[#dbe4f0] bg-[#f4f7fc]" data-node-id="1:217">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[28px] px-6 py-[84px] md:px-12 lg:px-[80px]">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="text-[12px] font-bold leading-[1.45] text-[#062f65]"
              data-node-id="1:218"
            >
              A SIMPLE START
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="text-[38px] font-medium leading-[1.06] text-[#062f65] sm:text-[50px]"
              data-node-id="1:219"
            >
              <span className="block">Tell Amara once.</span>
              <span className="block">Let her take it from there.</span>
            </motion.h2>
            <p className="text-[18px] font-normal leading-[1.45] text-[#536477]" data-node-id="1:220">
              Create your account. Then just three simple steps.
            </p>
            <div className="grid w-full grid-cols-1 gap-[36px] leading-[1.45] md:grid-cols-3" data-node-id="1:221">
              {SETUP_STEPS.map((step, idx) => (
                <motion.div
                  key={step.nodeId}
                  data-node-id={step.nodeId}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.14 }}
                  whileHover={{ y: -6 }}
                  className="ai-glass-card flex flex-col items-start gap-[14px] rounded-[16px] p-6"
                >
                  <p className="text-[15px] font-bold text-[#062f65]">{step.num}</p>
                  <h3 className="text-[24px] font-medium text-[#062f65]">{step.title}</h3>
                  <p className="text-[17px] font-normal text-[#536477]">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Approval and manual correction */}
        <section id="your-control" className="w-full bg-white" data-node-id="1:234">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[48px] px-6 py-[96px] md:px-12 lg:flex-row lg:gap-[100px] lg:px-[80px]">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="flex w-full max-w-[560px] shrink-0 flex-col items-start gap-[24px]"
              data-node-id="1:235"
            >
              <p className="text-[12px] font-bold leading-[1.45] text-[#062f65]" data-node-id="1:236">
                AMARA PREPARES. YOU DECIDE.
              </p>
              <h2 className="text-[40px] font-medium leading-[1.06] text-[#062f65] sm:text-[52px]" data-node-id="1:237">
                <span className="block">Your business.</span>
                <span className="block">Your final say.</span>
              </h2>
              <p className="max-w-[520px] text-[19px] font-normal leading-[1.45] text-[#536477]" data-node-id="1:238">
                Nothing important gets lost in the background. Amara brings the details to you, ready to review.
              </p>
              {CONTROL_POINTS.map((point, idx) => (
                <motion.p
                  key={point.nodeId}
                  data-node-id={point.nodeId}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.1 }}
                  className="text-[18px] font-medium leading-[1.45] text-[#062f65] whitespace-pre-wrap"
                >
                  {point.text}
                </motion.p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="w-full"
            >
              <ReviewExampleCard />
            </motion.div>
          </div>
        </section>

        {/* Conversations that feel human — Interactive Nigerian Language & Voice Preview */}
        <section className="ai-obsidian-panel w-full border-x-0 text-white" data-node-id="1:262">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 py-[54px] leading-[1.45] md:px-12 lg:flex-row lg:items-center lg:gap-[60px] lg:px-[80px]">
            <div className="w-full max-w-[560px]">
              <p className="font-display text-[26px] font-bold text-white sm:text-[32px]" data-node-id="1:263">
                Your customers. <span className="font-editorial font-normal text-[#93c5fd]">Their own language.</span>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleVoiceSample(activeLang)}
                  className="inline-flex h-[40px] cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 text-[12.5px] font-semibold text-[#041e42] shadow-md transition-transform hover:scale-[1.03]"
                >
                  <span>{isPlayingSample ? '❚❚' : '▶'}</span>
                  <span>{isPlayingSample ? `Playing ${activeLang}…` : `Hear ${activeLang}`}</span>
                </button>
                <AiWaveform active={isPlayingSample} bars={12} colorClass="bg-[#60a5fa]" heightClass="h-4" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2" data-node-id="1:264">
              {Object.keys(LANGUAGE_GREETINGS).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                    setIsPlayingSample(false);
                    setActiveLang(lang);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                    activeLang === lang
                      ? 'bg-[#2563eb] text-white shadow-sm'
                      : 'border border-white/15 bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Amara Call Process Demo */}
        <section className="w-full bg-white" data-node-id="call-process-demo">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-[88px] md:px-12 lg:px-[80px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-bold tracking-wider text-[#062f65]">
                  AMARA CALL PROCESS DEMO
                </p>
                <h2 className="mt-2 text-[34px] font-medium leading-[1.1] text-[#062f65] sm:text-[44px]">
                  Every call, handled end to end.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAutoPlayCall((p) => !p)}
                className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#dde5ef] bg-[#f0f4f9] px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#e5edf7]"
              >
                <span>{autoPlayCall ? '❚❚ Pause walkthrough' : '▶ Auto-play call flow'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CALL_PROCESS_STAGES.map((stage, idx) => {
                const active = idx === callStageIdx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => {
                      setAutoPlayCall(false);
                      setCallStageIdx(idx);
                    }}
                    className={`cursor-pointer rounded-[12px] border p-4 text-left transition-all ${
                      active
                        ? 'border-[#062f65] bg-[#062f65] text-white shadow-md'
                        : 'border-[#dde5ef] bg-[#f8fafc] text-[#062f65] hover:bg-[#f0f4f9]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className={active ? 'text-[#60a5fa]' : 'text-[#536477]'}>{stage.step}</span>
                      <span className={active ? 'text-[#cde85a]' : 'text-[#536477]'}>{stage.timing}</span>
                    </div>
                    <p className="mt-2 text-[16px] font-medium">{stage.title}</p>
                  </button>
                );
              })}
            </div>

            <div
              key={activeCallStage.step}
              className="ai-glass-card grid grid-cols-1 gap-4 rounded-[20px] p-6 lg:grid-cols-12"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0 }}
                className="rounded-[12px] bg-white p-5 lg:col-span-4"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#536477]">
                  CALLER · {activeCallStage.badge.toUpperCase()}
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.5] text-[#062f65]">{activeCallStage.caller}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.22 }}
                className="rounded-[12px] bg-white p-5 lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold tracking-wider text-[#2563eb]">AMARA IN ACTION</p>
                  <div className="flex items-center gap-1">
                    {[7, 13, 9, 15, 8].map((h, i) => (
                      <span
                        key={i}
                        className="w-[2.5px] animate-pulse rounded-full bg-[#2563eb]"
                        style={{ height: `${h}px`, animationDelay: `${i * 90}ms` }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.5] text-[#062f65]">
                  {activeCallStage.amaraAction}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.44 }}
                className="flex flex-col justify-between rounded-[12px] bg-[#062f65] p-5 text-white lg:col-span-3"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#cde85a]">SYSTEM UPDATE</p>
                <p className="mt-2 text-[14px] leading-[1.45] text-[#dce6f4]">{activeCallStage.systemLog}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Cost of Silence + Regional Carrier Footprint + Industry Use-Cases */}
        <section className="ai-grid-bg w-full border-y border-[#dbe4f0] bg-[#f4f7fc]" data-node-id="cost-of-silence">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-[84px] md:px-12 lg:px-[80px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-[12px] font-bold tracking-wider text-[#062f65]">THE COST OF SILENCE</p>
                <h2 className="mt-2 text-[34px] font-medium leading-[1.1] text-[#062f65] sm:text-[42px]">
                  Customers are already reaching out. The real risk is silence.
                </h2>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-[12px] border border-[#062f65]/10 bg-white p-5">
                    <p className="text-[32px] font-semibold text-[#062f65]">47%</p>
                    <p className="mt-1 text-[13px] font-medium text-[#062f65]">Calls Unanswered</p>
                    <p className="mt-1 text-[12px] text-[#536477]">Missed during peak hours across busy hubs.</p>
                  </div>
                  <div className="rounded-[12px] border border-[#062f65]/10 bg-white p-5">
                    <p className="text-[32px] font-semibold text-[#062f65]">5 min</p>
                    <p className="mt-1 text-[13px] font-medium text-[#062f65]">Attention Window</p>
                    <p className="mt-1 text-[12px] text-[#536477]">Prospects move on before slow callbacks.</p>
                  </div>
                </div>
              </div>

              <div className="ai-glass-card rounded-[18px] p-6 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-bold tracking-wider text-[#536477]">REAL-TIME REVENUE LEAKS</p>
                  <span className="rounded-full bg-[#fef2f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#991b1b]">
                    Before Amara
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-2.5 text-[13px]">
                  {[
                    { title: 'Missed Call · +234 803 412 8800', right: '₦180,000 lost' },
                    { title: 'WhatsApp · “Available right now?”', right: 'Left on read 4h' },
                    { title: 'Overdue Follow-up · Mrs. Adeyemi', right: 'Overdue 3 days' },
                  ].map((leak) => (
                    <div
                      key={leak.title}
                      className="flex items-center justify-between rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] px-3.5 py-2.5"
                    >
                      <span className="font-medium text-[#062f65]">{leak.title}</span>
                      <span className="text-[12px] font-medium text-[#991b1b]">{leak.right}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
                  <span>Active across Nigeria · Ghana · Kenya · South Africa · Côte d&apos;Ivoire</span>
                  <span className="font-semibold text-[#26734c]">● &lt;1s response</span>
                </div>
              </div>
            </div>

            {/* Compact Industry Use-Case Switcher */}
            <div className="ai-glass-card rounded-[18px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#536477]">TAILORED BY INDUSTRY</p>
                  <h3 className="mt-1 text-[22px] font-medium text-[#062f65]">{activeIndustry.headline}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {INDUSTRY_USE_CASES.map((ind) => (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => setActiveIndustryId(ind.id)}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                        activeIndustry.id === ind.id
                          ? 'bg-[#062f65] text-white'
                          : 'border border-[#dde5ef] bg-[#f8fafc] text-[#062f65] hover:bg-[#f0f4f9]'
                      }`}
                    >
                      {ind.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#dde5ef] pt-4 text-[13px] text-[#536477]">
                <div className="flex flex-wrap gap-6">
                  {activeIndustry.bullets.map((b) => (
                    <span key={b}>✓ {b}</span>
                  ))}
                </div>
                <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[12px] font-semibold text-[#1d4ed8]">
                  {activeIndustry.metric}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing — Find your fit */}
        <section id="pricing" className="ai-aurora ai-grid-bg w-full border-t border-[#dbe4f0] bg-[#f4f7fc]" data-node-id="3:3859">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-[48px] px-6 py-[96px] md:px-12 lg:flex-row lg:gap-[80px] lg:px-[80px]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="flex w-full max-w-[600px] shrink-0 flex-col items-start gap-[22px]"
              data-node-id="3:3860"
            >
              <p className="text-[12px] font-bold leading-[1.2] text-[#062f65]" data-node-id="3:3861">
                PRICING, BUILT AROUND YOUR BUSINESS
              </p>
              <h2 className="text-[40px] font-medium leading-[1.2] text-[#062f65] sm:text-[52px]" data-node-id="3:3862">
                <span className="block">The right fit.</span>
                <span className="block">Not just a price tag.</span>
              </h2>
              <p className="text-[18px] font-normal leading-[1.2] text-[#546b8c] sm:text-[20px]" data-node-id="3:3863">
                Tell us your business size and the services you need. Get a starting recommendation, then explore the other pricing options.
              </p>
              <ActionButton
                label="Find my fit"
                arrow="↗"
                variant="forest"
                onClick={() => navigate('fit-size')}
              />
              <p className="text-[14px] font-normal leading-[1.2] text-[#546b8c]" data-node-id="3:3868">
                2 short questions · No card needed
              </p>
            </motion.div>

            <div className="flex w-full max-w-[600px] flex-col items-start gap-[24px] leading-[1.2] lg:pt-[16px]" data-node-id="3:3869">
              {PRICING_POINTS.map((point, idx) => (
                <motion.div
                  key={point.nodeId}
                  data-node-id={point.nodeId}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex flex-col items-start gap-[9px]"
                >
                  <p className="text-[21px] font-medium text-[#062f65] whitespace-pre-wrap">{point.title}</p>
                  <p className="text-[17px] font-normal text-[#546b8c]">{point.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Compact Comparison & Executive Proof */}
        <section className="w-full bg-white" data-node-id="comparison-proof">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-[84px] md:px-12 lg:flex-row lg:items-center lg:gap-12 lg:px-[80px]">
            <div className="ai-glass-card w-full overflow-hidden rounded-[18px] lg:w-7/12">
              <div className="grid grid-cols-3 border-b border-[#dbe4f0] bg-[#f4f7fb] px-5 py-3.5 font-mono text-[11px] font-bold tracking-wider text-[#4b5e76]">
                <span>CAPABILITY</span>
                <span className="text-[#062f65]">SOLVE AI (AMARA)</span>
                <span>DIY CHATBOTS</span>
              </div>
              <div className="divide-y divide-[#dde5ef] text-[13px]">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.label} className="grid grid-cols-3 items-center gap-3 px-5 py-3.5">
                    <span className="font-medium text-[#062f65]">{row.label}</span>
                    <span className="font-medium text-[#26734c]">✓ {row.solve}</span>
                    <span className="text-[#536477]">{row.diy}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ai-obsidian-panel flex w-full flex-col justify-between rounded-[18px] p-7 text-white lg:w-5/12">
              <p className="text-[11px] font-bold tracking-wider text-[#60a5fa]">EXECUTIVE PROOF</p>
              <p className="mt-4 text-[20px] font-medium leading-[1.4]">
                “Solve AI raised our booking conversion from 31% to 84% in 60 days. Inbound inquiries get answered immediately at midnight without overtime overhead.”
              </p>
              <p className="mt-5 text-[13px] text-[#dce6f4]">
                Chief Commercial Officer · Healthcare &amp; Diagnostics Group, Nigeria
              </p>
            </div>
          </div>
        </section>

        {/* Start with Amara — Split asymmetric CTA */}
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8]" data-node-id="1:265">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-[84px] md:px-12 lg:flex-row lg:items-center lg:px-[80px]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="max-w-[620px]"
            >
              <p className="font-mono text-[11.5px] font-bold tracking-wider text-[#93c5fd]" data-node-id="1:266">
                MORE TIME FOR YOUR BUSINESS
              </p>
              <h2 className="font-display mt-3 text-[38px] font-bold leading-[1.08] text-white sm:text-[50px]" data-node-id="1:267">
                <span className="block">You set the direction.</span>
                <span className="block text-[#93c5fd]">Amara handles the heavy lifting.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex w-full max-w-[440px] flex-col gap-4 rounded-[18px] border border-white/15 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md"
              data-node-id="1:268"
            >
              <div className="flex items-center justify-between text-[12px] text-[#dce6f4]">
                <span className="inline-flex items-center gap-2 font-mono font-semibold text-[#34d399]">
                  <span className="size-2 animate-pulse rounded-full bg-[#34d399]" />
                  READY IN SECONDS
                </span>
                <span className="font-mono text-[#bfdbfe]">24/7 · &lt;1s response</span>
              </div>
              <p className="text-[15px] leading-[1.5] text-white/85" data-node-id="1:270">
                A simple start. Answer two quick questions and launch your personalised workspace.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[12px] text-[#bfdbfe]">You stay in control.</span>
                <button
                  type="button"
                  onClick={() => navigate('fit-size')}
                  data-node-id="1:269"
                  className="inline-flex h-[46px] cursor-pointer items-center gap-2 rounded-[10px] bg-white px-5 text-[14.5px] font-semibold text-[#041e42] shadow-md transition-transform hover:scale-[1.03]"
                >
                  <span>Find my fit</span>
                  <span>↗</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Structured 3-Column Footer (Careers lives here only) */}
      <footer className="relative z-10 w-full border-t border-[#dde5ef] bg-white" data-node-id="1:271">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-6 py-[48px] md:grid-cols-12 md:px-12 lg:px-[80px]">
          <div className="md:col-span-5">
            <a href="#top" className="relative block h-[48px] w-[132px]" data-node-id="1:272">
              <img alt="Solve AI" className="h-full w-full object-cover" src={imgOfficialSolveAiLogo} />
            </a>
            <p className="mt-3 max-w-[340px] text-[14px] leading-[1.5] text-[#536477]" data-node-id="1:273">
              Amara does the work. You make the call.
            </p>
            <p className="mt-3 text-[11px] font-medium tracking-wide text-[#536477]">
              Nigeria (Lagos · Abuja) · Ghana · Kenya · South Africa · Côte d&apos;Ivoire
            </p>
            <a
              href="mailto:support@solveaico.com"
              className="mt-2 inline-block text-[13px] font-medium text-[#062f65] hover:underline"
            >
              support@solveaico.com
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-[14px] text-[#062f65] md:col-span-3">
            <p className="text-[11px] font-bold tracking-wider text-[#536477]">NAVIGATION</p>
            <button type="button" onClick={() => scrollTo('meet-amara')} className="w-fit cursor-pointer hover:underline">
              Meet Amara
            </button>
            <button type="button" onClick={() => scrollTo('how-it-works')} className="w-fit cursor-pointer hover:underline">
              How it works
            </button>
            <button type="button" onClick={() => scrollTo('your-control')} className="w-fit cursor-pointer hover:underline">
              Your control
            </button>
            <button type="button" onClick={() => scrollTo('pricing')} className="w-fit cursor-pointer hover:underline">
              Pricing
            </button>
          </div>

          <div className="flex flex-col gap-2.5 text-[14px] text-[#062f65] md:col-span-4" data-node-id="3:7578">
            <p className="text-[11px] font-bold tracking-wider text-[#536477]">COMPANY &amp; LEGAL</p>
            <button
              type="button"
              onClick={() => navigate('careers')}
              className="w-fit cursor-pointer font-medium hover:underline"
            >
              Careers
            </button>
            <button
              type="button"
              onClick={() => navigate('terms')}
              className="w-fit cursor-pointer hover:underline"
            >
              Terms of service
            </button>
            <button
              type="button"
              onClick={() => navigate('privacy')}
              className="w-fit cursor-pointer hover:underline"
              data-node-id="3:7579"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigate('talk-to-solve')}
              className="w-fit cursor-pointer hover:underline"
              data-node-id="3:7581"
            >
              Contact Sales
            </button>
            <div className="mt-2 flex flex-wrap items-center gap-2.5 text-[#536477]">
              <a
                href="https://www.linkedin.com/company/solveaico/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="flex size-[34px] items-center justify-center rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] text-[#062f65] transition-colors hover:bg-[#062f65] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-[16px]" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/solve.ai_?igsh=Z3puenE5eW9mMjg5"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex size-[34px] items-center justify-center rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] text-[#062f65] transition-colors hover:bg-[#062f65] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-[16px]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://x.com/solveai_"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                title="X"
                className="flex size-[34px] items-center justify-center rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] text-[#062f65] transition-colors hover:bg-[#062f65] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-[15px]" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/15YPkRVH6DX/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="flex size-[34px] items-center justify-center rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] text-[#062f65] transition-colors hover:bg-[#062f65] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-[16px]" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Bold Solve AI Wordmark */}
        <FooterWordmark />
      </footer>

      {/* Floating Speak to Sales Pill */}
      <button
        type="button"
        onClick={() => navigate('talk-to-solve')}
        className="fixed bottom-5 right-5 z-40 inline-flex h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#60a5fa]/35 bg-gradient-to-r from-[#041e42] via-[#0a2f66] to-[#1d4ed8] px-5 text-[13px] font-semibold text-white shadow-[0_14px_32px_-8px_rgba(29,78,216,0.55)] transition-transform hover:scale-[1.04]"
      >
        <span className="size-2 animate-pulse rounded-full bg-[#cde85a]" />
        <span>Speak to Sales</span>
      </button>

      <LiveCallSimulatorModal
        open={simCallOpen}
        onClose={() => setSimCallOpen(false)}
        onViewCallHistory={() => navigate('dashboard-calls')}
      />
    </div>
  );
}
