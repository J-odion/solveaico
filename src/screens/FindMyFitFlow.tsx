import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import type { BusinessSizeId, RouteScreen, ServiceFocusId } from '../types/app';

const BUSINESS_SIZES: {
  id: BusinessSizeId;
  num: string;
  title: string;
  subtitle: string;
  summary: string;
  nodeId: string;
}[] = [
  {
    id: 'solo',
    num: '01',
    title: 'Solo',
    subtitle: 'Just me',
    summary: 'A focused starting point.',
    nodeId: '3:2418',
  },
  {
    id: 'small',
    num: '02',
    title: 'Small team',
    subtitle: '2–10 people',
    summary: 'Make room for your next stage.',
    nodeId: '3:2425',
  },
  {
    id: 'growing',
    num: '03',
    title: 'Growing business',
    subtitle: '11+ people',
    summary: 'Keep more conversations moving.',
    nodeId: '3:2432',
  },
];

const SERVICES: {
  id: ServiceFocusId;
  num: string;
  title: string;
  summary: string;
  nodeId: string;
}[] = [
  {
    id: 'conversations',
    num: '01',
    title: 'Customer conversations',
    summary: 'Answer enquiries, qualify leads and help customers take the next step.',
    nodeId: '3:2459',
  },
  {
    id: 'outbound',
    num: '02',
    title: 'Outbound follow-up',
    summary: 'Reconnect with leads and keep new opportunities moving.',
    nodeId: '3:2465',
  },
  {
    id: 'both',
    num: '03',
    title: 'Conversations + follow-up',
    summary: 'Bring incoming enquiries and proactive outreach together.',
    nodeId: '3:2471',
  },
];

const BUDGET_MATRIX: Record<BusinessSizeId, Record<ServiceFocusId, { monthly: number; minutes: number }>> = {
  solo: {
    conversations: { monthly: 37, minutes: 100 },
    outbound: { monthly: 56, minutes: 150 },
    both: { monthly: 93, minutes: 250 },
  },
  small: {
    conversations: { monthly: 93, minutes: 250 },
    outbound: { monthly: 111, minutes: 300 },
    both: { monthly: 185, minutes: 500 },
  },
  growing: {
    conversations: { monthly: 185, minutes: 500 },
    outbound: { monthly: 222, minutes: 600 },
    both: { monthly: 370, minutes: 1000 },
  },
};

function FlowHeader({
  centerLabel,
  backLabel,
  onBack,
  onHome,
}: {
  centerLabel?: string;
  backLabel: string;
  onBack: () => void;
  onHome: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-[#dbe4f0]/75 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[80px]">
        <button type="button" onClick={onHome} className="relative h-[44px] w-[126px] shrink-0 cursor-pointer">
          <img alt="Solve AI" className="h-full w-full object-contain" src={imgOfficialSolveAiLogo} />
        </button>
        {centerLabel ? (
          <p className="hidden font-mono text-[11px] font-bold tracking-wider text-[#2563eb] md:block">
            {centerLabel}
          </p>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded-full border border-[#dbe4f0] bg-white/80 px-4 py-1.5 text-[13px] font-medium text-[#041e42] backdrop-blur-xs transition-colors hover:border-[#2563eb]/35 hover:bg-white"
        >
          {backLabel}
        </button>
      </div>
    </header>
  );
}

function FlowContainer({ children }: { children: ReactNode }) {
  return (
    <div className="ai-aurora ai-grid-bg relative min-h-screen w-full overflow-x-clip bg-[#fafbfd] text-[#041e42]">
      {/* Amara Desk ambient cobalt & indigo light washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-24 top-16 size-[420px] rounded-full bg-[#2563eb]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-20 bottom-10 size-[440px] rounded-full bg-[#4f46e5]/10 blur-3xl"
      />
      <SubtleConnectionBackdrop />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

type FindMyFitFlowProps = {
  screen: Extract<
    RouteScreen,
    'sign-in' | 'fit-size' | 'fit-services' | 'fit-recommendation' | 'fit-options' | 'create-workspace' | 'talk-to-solve'
  >;
  businessSize: BusinessSizeId;
  serviceFocus: ServiceFocusId;
  onSelectSize: (size: BusinessSizeId) => void;
  onSelectService: (service: ServiceFocusId) => void;
  onNavigate: (screen: RouteScreen) => void;
  onWorkspaceCreated: (ownerName: string, email: string) => void;
};

export function FindMyFitFlow({
  screen,
  businessSize,
  serviceFocus,
  onSelectSize,
  onSelectService,
  onNavigate,
  onWorkspaceCreated,
}: FindMyFitFlowProps) {
  const [ownerName, setOwnerName] = useState('Alex Morgan');
  const [workEmail, setWorkEmail] = useState('alex@northstar.studio');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [signupPhase, setSignupPhase] = useState<'details' | 'verify'>('details');
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const [salesEmail, setSalesEmail] = useState('alex@northstar.studio');
  const [salesBusiness, setSalesBusiness] = useState('Northstar Studio');
  const [salesHelp, setSalesHelp] = useState('Conversations, follow-up and a tailored setup.');
  const [salesSubmitted, setSalesSubmitted] = useState(false);
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');

  const fmtMonthly = (usd: number) =>
    currency === 'NGN' ? `₦${Math.round(usd * 1580).toLocaleString()}` : `$${usd}`;
  const fmtMinute = () => (currency === 'NGN' ? '₦585/min' : '$0.370/min');

  const sizeMeta = BUSINESS_SIZES.find((s) => s.id === businessSize) ?? BUSINESS_SIZES[0];
  const serviceMeta = SERVICES.find((s) => s.id === serviceFocus) ?? SERVICES[0];
  const estimate = BUDGET_MATRIX[businessSize][serviceFocus];

  if (screen === 'sign-in') {
    return (
      <FlowContainer>
        <FlowHeader
          backLabel="← Back to home"
          onBack={() => onNavigate('home')}
          onHome={() => onNavigate('home')}
        />
        <main
          className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1280px] items-center justify-center px-6 py-10 md:px-12 lg:px-[72px]"
          data-node-id="1:1007"
        >
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Section: Brand Narrative & Live Amara Orb */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex flex-col gap-6 lg:col-span-6"
            >
              <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#2563eb]/20 bg-white/80 px-3.5 py-1.5 shadow-2xs backdrop-blur-md">
                <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                  SOLVE AI · AMARA DESK
                </span>
                <AiWaveform active bars={6} colorClass="bg-[#2563eb]" heightClass="h-3" />
              </div>

              <div>
                <h1 className="font-display text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#041e42] sm:text-[50px]">
                  Welcome back to{' '}
                  <span className="font-editorial font-normal italic text-[#2563eb]">Amara.</span>
                </h1>
                <p className="mt-4 max-w-[490px] text-[16.5px] leading-[1.55] text-[#4b5e76]">
                  Step right back into your live conversations, pending approvals, and autonomous voice workflows.
                </p>
              </div>

              <div className="ai-glass-card flex items-center gap-5 rounded-[22px] p-5 backdrop-blur-xl">
                <div className="size-[72px] shrink-0">
                  <OrbitGraphic state="listening" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-bold text-[#041e42]">Amara Neural Engine</span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                      ONLINE
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-[1.45] text-[#4b5e76]">
                    Voice calls, WhatsApp threads, and calendar bookings stay synced under your guardrails.
                  </p>
                </div>
              </div>

              <AiTelemetryStrip model="Amara-Core v2.4" latency="290ms" confidence="98.4%" guardrails="Active" />
            </motion.div>

            {/* Right Section: Sign-in Card */}
            <motion.form
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
              className="ai-glass-card flex w-full max-w-[490px] flex-col gap-6 rounded-[26px] p-8 backdrop-blur-xl sm:p-10 lg:col-span-6 lg:ml-auto"
              onSubmit={(e) => {
                e.preventDefault();
                onNavigate('dashboard-home');
              }}
            >
              <div>
                <h2 className="font-display text-[26px] font-bold leading-[1.15] text-[#041e42]">
                  Sign in to workspace
                </h2>
                <p className="mt-1.5 text-[14px] text-[#4b5e76]">
                  Enter your credentials to resume your Amara session.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-[#041e42]">Work email</span>
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="h-[48px] rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] px-4 text-[15px] text-[#041e42] outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#041e42]">Password</span>
                    <button
                      type="button"
                      onClick={() => setResetSent(true)}
                      className="cursor-pointer text-[12px] font-semibold text-[#2563eb] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-[48px] w-full rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] px-4 pr-16 text-[15px] text-[#041e42] outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 cursor-pointer text-[12px] font-semibold text-[#4b5e76] hover:text-[#041e42]"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </label>

                {resetSent && (
                  <p className="rounded-[10px] border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[12.5px] font-medium text-emerald-800">
                    ✓ Password reset link sent to {workEmail}.
                  </p>
                )}

                <div className="flex flex-col gap-2.5 pt-2">
                  <ActionButton type="submit" label="Sign in to workspace" arrow="↗" variant="navy" className="w-full justify-center" />
                  <ActionButton
                    label="Continue with Google"
                    arrow="→"
                    variant="outline"
                    className="w-full justify-center"
                    onClick={() => onNavigate('dashboard-home')}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#dbe4f0] pt-4 text-[13.5px]">
                <span className="text-[#4b5e76]">New to Solve AI?</span>
                <button
                  type="button"
                  onClick={() => onNavigate('create-workspace')}
                  className="cursor-pointer font-semibold text-[#2563eb] hover:underline"
                >
                  Create workspace →
                </button>
              </div>
            </motion.form>
          </div>
        </main>
      </FlowContainer>
    );
  }

  if (screen === 'fit-size') {
    return (
      <FlowContainer>
        <FlowHeader
          centerLabel="FIND YOUR FIT"
          backLabel="← Back to home"
          onBack={() => onNavigate('home')}
          onHome={() => onNavigate('home')}
        />
        <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="3:1787">
          <p className="text-[12px] font-bold leading-[1.2] text-[#062f65] whitespace-pre-wrap">
            {'YOUR BUSINESS. YOUR BUDGET.   /   01 / 02'}
          </p>
          <div className="mt-[20px] h-[5px] w-full overflow-hidden rounded-[16px] bg-[#dbe4f0]">
            <div className="h-full w-1/2 rounded-[16px] bg-gradient-to-r from-[#041e42] to-[#2563eb]" />
          </div>
          <h1 className="mt-[44px] max-w-[1000px] text-[42px] font-medium leading-[1.2] text-[#062f65] sm:text-[60px]">
            <span className="block">A plan that starts</span>
            <span className="block">with your business.</span>
          </h1>
          <p className="mt-[24px] max-w-[1100px] text-[18px] font-normal leading-[1.2] text-[#546b8c] sm:text-[20px]">
            First, tell us the size of your business. Then choose the work you need help with.
          </p>

          <div className="mt-[56px] grid grid-cols-1 gap-[22px] md:grid-cols-3">
            {BUSINESS_SIZES.map((item) => {
              const selected = item.id === businessSize;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-node-id={item.nodeId}
                  onClick={() => {
                    onSelectSize(item.id);
                    onNavigate('fit-services');
                  }}
                  className={`ai-glass-card flex min-h-[260px] cursor-pointer flex-col justify-between rounded-[18px] p-[26px] text-left transition-all hover:-translate-y-0.5 hover:border-[#2563eb]/50 ${
                    selected ? 'ring-2 ring-[#2563eb]' : ''
                  }`}
                >
                  <div>
                    <p className="text-[13px] font-bold text-[#062f65]">{item.num}</p>
                    <p className="mt-[24px] text-[30px] font-medium leading-[1.2] text-[#062f65]">{item.title}</p>
                    <p className="mt-[8px] text-[19px] font-normal leading-[1.2] text-[#062f65]">{item.subtitle}</p>
                    <p className="mt-[16px] text-[18px] font-normal leading-[1.2] text-[#546b8c]">{item.summary}</p>
                  </div>
                  <p className="mt-6 text-[16px] font-medium text-[#062f65]">Choose size  →</p>
                </button>
              );
            })}
          </div>

          <p className="mt-[64px] text-[15px] font-normal leading-[1.2] text-[#546b8c]">
            2 short questions · No card needed · Explore every option after your recommendation
          </p>
        </main>
      </FlowContainer>
    );
  }

  if (screen === 'fit-services') {
    return (
      <FlowContainer>
        <FlowHeader
          centerLabel="FIND YOUR FIT"
          backLabel="← Business size"
          onBack={() => onNavigate('fit-size')}
          onHome={() => onNavigate('home')}
        />
        <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="3:1790">
          <p className="text-[12px] font-bold leading-[1.2] text-[#062f65] whitespace-pre-wrap">
            {'YOUR BUSINESS. YOUR BUDGET.   /   02 / 02'}
          </p>
          <div className="mt-[20px] h-[5px] w-full overflow-hidden rounded-[16px] bg-[#dbe4f0]">
            <div className="h-full w-full rounded-[16px] bg-gradient-to-r from-[#041e42] to-[#2563eb]" />
          </div>
          <h1 className="mt-[44px] max-w-[1000px] text-[42px] font-medium leading-[1.2] text-[#062f65] sm:text-[60px]">
            <span className="block">What should Amara</span>
            <span className="block">take off your plate?</span>
          </h1>
          <p className="mt-[24px] max-w-[1100px] text-[18px] font-normal leading-[1.2] text-[#546b8c] sm:text-[20px]">
            Choose your first service focus. You can change or add services after setup.
          </p>
          <p className="mt-[20px] text-[16px] font-medium leading-[1.2] text-[#062f65]">
            {sizeMeta.title} · {sizeMeta.subtitle}
          </p>

          <div className="mt-[32px] grid grid-cols-1 gap-[22px] md:grid-cols-3">
            {SERVICES.map((item) => {
              const selected = item.id === serviceFocus;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-node-id={item.nodeId}
                  onClick={() => {
                    onSelectService(item.id);
                    onNavigate('fit-recommendation');
                  }}
                  className={`ai-glass-card flex min-h-[290px] cursor-pointer flex-col justify-between rounded-[20px] p-[26px] text-left transition-all hover:-translate-y-0.5 hover:border-[#2563eb]/50 ${
                    selected ? 'ring-2 ring-[#2563eb]' : ''
                  }`}
                >
                  <div>
                    <p className="text-[13px] font-bold text-[#062f65]">{item.num}</p>
                    <p className="mt-[24px] text-[28px] font-medium leading-[1.2] text-[#062f65]">{item.title}</p>
                    <p className="mt-[18px] text-[18px] font-normal leading-[1.2] text-[#546b8c]">{item.summary}</p>
                  </div>
                  <p className="mt-6 text-[16px] font-medium text-[#062f65]">See my recommendation  →</p>
                </button>
              );
            })}
          </div>

          <p className="mt-[56px] text-[15px] font-normal leading-[1.2] text-[#546b8c]">
            2 short questions · No card needed · Explore every option after your recommendation
          </p>
        </main>
      </FlowContainer>
    );
  }

  if (screen === 'fit-recommendation') {
    return (
      <FlowContainer>
        <FlowHeader
          centerLabel="YOUR RECOMMENDATION"
          backLabel="← Edit my answers"
          onBack={() => onNavigate('fit-size')}
          onHome={() => onNavigate('home')}
        />
        <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="3:1793">
          <p className="text-[12px] font-bold leading-[1.2] text-[#062f65]">A STARTING POINT, NOT A BOX</p>
          <h1 className="mt-[20px] max-w-[1100px] text-[42px] font-medium leading-[1.2] text-[#062f65] sm:text-[60px]">
            <span className="block">A little less guessing.</span>
            <span className="block">A better fit for you.</span>
          </h1>
          <p className="mt-[20px] text-[18px] font-normal leading-[1.2] text-[#546b8c] sm:text-[20px]">
            Based on your business size and the work you want Amara to handle.
          </p>

          <div className="mt-[40px] grid grid-cols-1 gap-[28px] lg:grid-cols-12">
            <div className="ai-glass-card flex min-h-[360px] flex-col justify-between rounded-[22px] p-[28px] lg:col-span-4">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">YOUR ANSWERS</p>
                <p className="font-display mt-[24px] text-[27px] font-bold leading-[1.2] text-[#041e42]">{sizeMeta.title}</p>
                <p className="font-display mt-[14px] text-[22px] font-semibold leading-[1.2] text-[#041e42]">{serviceMeta.title}</p>
                <p className="mt-[28px] text-[16px] font-normal leading-[1.45] text-[#4b5e76]">
                  You stay in control of service scope, usage and approvals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('fit-size')}
                className="mt-6 cursor-pointer text-left text-[15px] font-semibold text-[#2563eb] hover:underline"
              >
                Change my answers →
              </button>
            </div>

            <div className="ai-obsidian-panel flex min-h-[360px] flex-col justify-between rounded-[24px] p-[32px] text-white lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#93c5fd]">
                    RECOMMENDED STARTING BUDGET
                  </p>
                  <div className="inline-flex rounded-full border border-white/15 bg-white/10 p-1">
                    {(['NGN', 'USD'] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`cursor-pointer rounded-full px-3 py-0.5 font-mono text-[11px] font-bold transition-all ${
                          currency === code ? 'bg-[#2563eb] text-white' : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {code === 'NGN' ? '₦ NGN' : '$ USD'}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="font-display mt-[18px] text-[30px] font-bold leading-[1.2]">Flexible usage</p>
                <p className="font-display mt-[12px] text-[36px] font-bold leading-[1.15] sm:text-[42px]">
                  {fmtMonthly(estimate.monthly)} / month estimated
                </p>
                <p className="mt-[12px] font-mono text-[16px] font-normal text-[#93c5fd]">
                  {estimate.minutes} call minutes × {fmtMinute()}
                </p>
                <div className="mt-[18px] text-[15px] font-normal leading-[1.45] text-white/85">
                  <p>An indicative usage budget, not a rigid subscription lock-in.</p>
                  <p>Actual spend follows usage. Review terms before purchase.</p>
                </div>
              </div>
              <div className="mt-6">
                <ActionButton
                  label="Start with a free preview"
                  arrow="↗"
                  variant="navy"
                  className="!bg-[#2563eb] !text-white"
                  onClick={() => onNavigate('create-workspace')}
                />
              </div>
            </div>
          </div>

          <div className="mt-[48px] flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-[28px] font-medium leading-[1.2] text-[#062f65]">
                Not the only way to work with Solve.
              </h2>
              <p className="mt-2 text-[18px] font-normal leading-[1.2] text-[#546b8c]">
                Start free, use a flexible budget, or talk about a tailored setup.
              </p>
            </div>
            <ActionButton
              label="See all pricing options"
              arrow="→"
              variant="outline"
              className="border-[#182c2b] text-[#182c2b]"
              onClick={() => onNavigate('fit-options')}
            />
          </div>

          <p className="mt-[48px] text-[13px] font-normal leading-[1.2] text-[#546b8c]">
            Estimated monthly allocation · Adjust minutes or channels anytime before going live.
          </p>
        </main>
      </FlowContainer>
    );
  }

  if (screen === 'fit-options') {
    return (
      <FlowContainer>
        <FlowHeader
          backLabel="← Back"
          onBack={() => onNavigate('fit-recommendation')}
          onHome={() => onNavigate('home')}
        />
        <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="3:1796">
          <p className="text-[12px] font-bold leading-[1.2] text-[#062f65]">
            YOUR RECOMMENDATION IS ONLY THE BEGINNING
          </p>
          <h1 className="mt-[20px] text-[40px] font-medium leading-[1.2] text-[#062f65] sm:text-[58px]">
            Different ways to lighten the load.
          </h1>
          <p className="mt-[18px] text-[18px] font-normal leading-[1.2] text-[#546b8c] sm:text-[20px]">
            Choose the starting point that fits. Adjust your plan anytime before going live.
          </p>

          <div className="mt-[44px] grid grid-cols-1 gap-[22px] lg:grid-cols-3">
            <div className="ai-glass-card flex min-h-[430px] flex-col justify-between rounded-[22px] p-[28px]">
              <div>
                <p className="font-display text-[26px] font-bold leading-[1.2] text-[#041e42]">Free preview</p>
                <p className="font-display mt-[20px] text-[34px] font-bold leading-[1.2] text-[#041e42]">
                  {fmtMonthly(0)} / month
                </p>
                <p className="mt-[14px] text-[16px] font-normal text-[#4b5e76]">Explore before you commit.</p>
                <ul className="mt-[24px] flex flex-col gap-[14px] text-[15px] text-[#041e42]">
                  <li>✓ 50 bonus minutes in your workspace</li>
                  <li>✓ Meet Amara and test voice setup</li>
                  <li>✓ Review your guardrails before launch</li>
                </ul>
              </div>
              <ActionButton
                label="Start free"
                arrow="→"
                variant="outline"
                className="mt-6 w-fit"
                onClick={() => onNavigate('create-workspace')}
              />
            </div>

            <div className="ai-obsidian-panel flex min-h-[430px] flex-col justify-between rounded-[24px] p-[28px] text-white">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-[26px] font-bold leading-[1.2]">Flexible usage</p>
                  <button
                    type="button"
                    onClick={() => setCurrency((c) => (c === 'NGN' ? 'USD' : 'NGN'))}
                    className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#93c5fd] hover:bg-white/20"
                  >
                    {currency === 'NGN' ? '₦ NGN' : '$ USD'}
                  </button>
                </div>
                <p className="font-display mt-[20px] text-[34px] font-bold leading-[1.2]">{fmtMinute()}</p>
                <p className="mt-[14px] text-[16px] font-normal text-white/80">A budget that follows your usage.</p>
                <ul className="mt-[24px] flex flex-col gap-[14px] text-[15px] text-white/90">
                  <li>✓ Choose the channels you need</li>
                  <li>✓ Supports English, Pidgin, Yoruba, Hausa &amp; Igbo</li>
                  <li>✓ Pay in NGN or USD with live minute tracking</li>
                </ul>
              </div>
              <ActionButton
                label="Explore with a free preview"
                arrow="↗"
                variant="navy"
                className="mt-6 w-fit !bg-[#2563eb] !text-white"
                onClick={() => onNavigate('create-workspace')}
              />
            </div>

            <div className="ai-glass-card flex min-h-[430px] flex-col justify-between rounded-[22px] p-[28px]">
              <div>
                <p className="font-display text-[26px] font-bold leading-[1.2] text-[#041e42]">Tailored setup</p>
                <p className="font-display mt-[20px] text-[34px] font-bold leading-[1.2] text-[#041e42]">Let’s talk</p>
                <p className="mt-[14px] text-[16px] font-normal text-[#4b5e76]">For enterprise &amp; agency teams.</p>
                <ul className="mt-[24px] flex flex-col gap-[14px] text-[15px] text-[#041e42]">
                  <li>✓ Dedicated multi-workspace architecture</li>
                  <li>✓ Custom CRM, ERP &amp; WhatsApp integrations</li>
                  <li>✓ Tailored SLA and onboarding team</li>
                </ul>
              </div>
              <ActionButton
                label="Talk to Solve"
                arrow="→"
                variant="outline"
                className="mt-6 w-fit"
                onClick={() => onNavigate('talk-to-solve')}
              />
            </div>
          </div>

          <div className="mt-[52px] flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-[28px] font-medium leading-[1.2] text-[#062f65]">Transparent starting points</h2>
              <p className="mt-2 text-[18px] font-normal leading-[1.35] text-[#546b8c]">
                The sample workspace includes Free and a Bronze bonus pack. Usage estimates use its displayed call rate.
                Final paid bundles, service fees and commercial terms still need to be confirmed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('fit-size')}
              className="cursor-pointer shrink-0 text-[16px] font-medium text-[#062f65] hover:underline"
            >
              Retake the assessment  →
            </button>
          </div>
        </main>
      </FlowContainer>
    );
  }

  if (screen === 'talk-to-solve') {
    return (
      <FlowContainer>
        <FlowHeader
          backLabel="← Back to home"
          onBack={() => onNavigate('home')}
          onHome={() => onNavigate('home')}
        />
        <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="3:1802">
          <div className="grid grid-cols-1 gap-[60px] lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <motion.p
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#dde5ef] bg-[#f8fafc] px-3.5 py-1 text-[11px] font-bold leading-[1.2] text-[#062f65]"
              >
                <span className="size-2 animate-pulse rounded-full bg-[#16a34a]" />
                A SETUP THAT FITS YOUR BUSINESS
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="mt-[20px] text-[44px] font-medium leading-[1.2] text-[#062f65] sm:text-[64px]"
              >
                <span className="block">Let’s work out</span>
                <span className="block">the right fit.</span>
              </motion.h1>
              <p className="mt-[28px] text-[20px] font-normal leading-[1.35] text-[#546b8c]">
                More services, higher volumes or a particular integration? Start with a conversation, not a
                one-size-fits-all price.
              </p>
              <h2 className="mt-[48px] text-[28px] font-medium leading-[1.2] text-[#062f65]">We’ll discuss</h2>
              <ul className="mt-[20px] flex flex-col gap-2 text-[20px] font-normal leading-[1.35] text-[#546b8c]">
                <li>Your business size and service priorities</li>
                <li>Expected call volumes and integrations</li>
                <li>Permissions, approvals and support needs</li>
              </ul>
            </motion.div>

            <div className="ai-glass-card rounded-[24px] p-[36px] backdrop-blur-xl lg:col-span-6">
              {salesSubmitted ? (
                <div className="flex h-full flex-col justify-between gap-6 py-6">
                  <div>
                    <p className="text-[12px] font-bold text-[#062f65]">REQUEST RECEIVED</p>
                    <h2 className="mt-3 text-[32px] font-medium text-[#062f65]">
                      Thanks — we’ll be in touch shortly.
                    </h2>
                    <p className="mt-4 text-[17px] leading-[1.4] text-[#546b8c]">
                      We’ve noted your enquiry for <span className="font-medium text-[#062f65]">{salesBusiness}</span> (
                      {salesEmail}). In the meantime, you can explore the sample workspace.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <ActionButton
                      label="Start with a free preview"
                      arrow="↗"
                      variant="forest"
                      onClick={() => onNavigate('create-workspace')}
                    />
                    <ActionButton
                      label="See pricing options"
                      arrow="→"
                      variant="outline"
                      onClick={() => onNavigate('fit-options')}
                    />
                  </div>
                </div>
              ) : (
                <form
                  className="flex flex-col gap-[24px]"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSalesSubmitted(true);
                  }}
                >
                  <h2 className="text-[32px] font-medium leading-[1.2] text-[#062f65]">Tell us a little about you</h2>

                  <label className="flex flex-col gap-[10px]">
                    <span className="text-[14px] font-medium text-[#062f65]">Work email</span>
                    <input
                      type="email"
                      required
                      value={salesEmail}
                      onChange={(e) => setSalesEmail(e.target.value)}
                      className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
                    />
                  </label>

                  <label className="flex flex-col gap-[10px]">
                    <span className="text-[14px] font-medium text-[#062f65]">Business name</span>
                    <input
                      type="text"
                      required
                      value={salesBusiness}
                      onChange={(e) => setSalesBusiness(e.target.value)}
                      className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
                    />
                  </label>

                  <label className="flex flex-col gap-[10px]">
                    <span className="text-[14px] font-medium text-[#062f65]">What would you like help with?</span>
                    <input
                      type="text"
                      value={salesHelp}
                      onChange={(e) => setSalesHelp(e.target.value)}
                      className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
                    />
                  </label>

                  <p className="text-[13px] font-normal text-[#4b5e76]">Your enquiry is ready to be routed to our onboarding team.</p>

                  <div className="flex flex-col items-start gap-4">
                    <ActionButton type="submit" label="Preview enquiry confirmation" arrow="↗" variant="forest" />
                    <ActionButton
                      label="See pricing options"
                      arrow="→"
                      variant="outline"
                      className="border-[#182c2b] bg-transparent text-[#182c2b]"
                      onClick={() => onNavigate('fit-options')}
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </main>
      </FlowContainer>
    );
  }

  // Account · Create your workspace (3:1799)
  return (
    <FlowContainer>
      <FlowHeader
        backLabel="← Back to home"
        onBack={() => onNavigate('home')}
        onHome={() => onNavigate('home')}
      />
      <main
        className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1280px] items-center justify-center px-6 py-10 md:px-12 lg:px-[72px]"
        data-node-id="3:1799"
      >
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Section: Voice-Led Onboarding Preview & Living Orb */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#2563eb]/20 bg-white/80 px-3.5 py-1.5 shadow-2xs backdrop-blur-md">
              <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                {signupPhase === 'verify' ? 'STEP 2 OF 2 · VERIFY EMAIL' : 'STEP 1 OF 2 · CREATE WORKSPACE'}
              </span>
              <AiWaveform active bars={6} colorClass="bg-[#2563eb]" heightClass="h-3" />
            </div>

            <div>
              <h1 className="font-display text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#041e42] sm:text-[50px]">
                Meet <span className="font-editorial font-normal italic text-[#2563eb]">Amara,</span>
                <span className="block">your AI operator.</span>
              </h1>
              <p className="mt-4 max-w-[490px] text-[16.5px] leading-[1.55] text-[#4b5e76]">
                Create your workspace, choose Amara’s voice, and let her configure your calls, WhatsApp, and booking rules in seconds.
              </p>
            </div>

            <div className="ai-glass-card flex items-center gap-5 rounded-[22px] p-5 backdrop-blur-xl">
              <div className="size-[72px] shrink-0">
                <OrbitGraphic state={signupPhase === 'verify' ? 'synthesizing' : 'listening'} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-bold text-[#041e42]">
                  {signupPhase === 'verify' ? 'Verifying your workspace identity…' : 'Voice-first setup starts next'}
                </p>
                <ul className="mt-2 flex flex-col gap-1 text-[13px] text-[#4b5e76]">
                  <li>✓ Pick from 8 natural studio voices</li>
                  <li>✓ 1-URL instant knowledge graph or guided voice Q&amp;A</li>
                  <li>✓ Full control over autonomy &amp; approvals</li>
                </ul>
              </div>
            </div>

            <AiTelemetryStrip model="Amara-Voice v2.4" latency="280ms" confidence="99.1%" guardrails="Ready" />
          </motion.div>

          {/* Right Section: Create Workspace / OTP Verification Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.06, ease: 'easeOut' }}
            className="ai-glass-card w-full max-w-[500px] rounded-[26px] p-8 backdrop-blur-xl sm:p-10 lg:col-span-6 lg:ml-auto"
          >
            <AnimatePresence mode="wait">
              {signupPhase === 'details' ? (
                <motion.form
                  key="signup-details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col gap-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSignupPhase('verify');
                  }}
                >
                  <div>
                    <h2 className="font-display text-[26px] font-bold leading-[1.15] text-[#041e42]">
                      Create your workspace
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#4b5e76]">
                      No credit card needed. Launch your free Amara preview.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-semibold text-[#041e42]">Your name</span>
                      <input
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        className="h-[48px] rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] px-4 text-[15px] text-[#041e42] outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-semibold text-[#041e42]">Work email</span>
                      <input
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        className="h-[48px] rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] px-4 text-[15px] text-[#041e42] outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-semibold text-[#041e42]">Password</span>
                      <div className="relative flex items-center">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-[48px] w-full rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] px-4 pr-16 text-[15px] text-[#041e42] outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3.5 cursor-pointer text-[12px] font-semibold text-[#4b5e76] hover:text-[#041e42]"
                        >
                          {showPassword ? 'Hide' : 'Show'}
                        </button>
                      </div>
                    </label>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1">
                    <ActionButton type="submit" label="Continue to verification" arrow="→" variant="navy" className="w-full justify-center" />
                    <ActionButton
                      label="Continue with Google"
                      arrow="↗"
                      variant="outline"
                      className="w-full justify-center"
                      onClick={() => setSignupPhase('verify')}
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-[#dbe4f0] pt-4 text-[13.5px]">
                    <span className="text-[#4b5e76]">Already have a workspace?</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('sign-in')}
                      className="cursor-pointer font-semibold text-[#2563eb] hover:underline"
                    >
                      Sign in →
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.form
                  key="signup-verify"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="flex flex-col gap-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setVerifiedSuccess(true);
                    window.setTimeout(() => {
                      onWorkspaceCreated(ownerName, workEmail);
                    }, 550);
                  }}
                >
                  <div>
                    <h2 className="font-display text-[26px] font-bold leading-[1.2] text-[#041e42]">
                      Verify your email
                    </h2>
                    <p className="mt-1.5 text-[14px] text-[#4b5e76]">
                      Enter the 6-digit code sent to <strong className="text-[#041e42]">{workEmail}</strong>
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="grid w-full grid-cols-6 gap-2.5">
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`otp-box-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          required
                          value={digit}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '').slice(-1);
                            setOtpDigits((prev) => prev.map((d, i) => (i === idx ? val : d)));
                            if (val && idx < 5) {
                              document.getElementById(`otp-box-${idx + 1}`)?.focus();
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Backspace' && !digit && idx > 0) {
                              document.getElementById(`otp-box-${idx - 1}`)?.focus();
                            }
                          }}
                          className="h-[54px] w-full rounded-[12px] border border-[#dbe4f0] bg-[#f8fafd] text-center font-mono text-[22px] font-bold text-[#041e42] outline-none transition-all focus:border-[#2563eb] focus:bg-white focus:ring-4 focus:ring-[#2563eb]/10"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setOtpDigits(['4', '8', '2', '9', '1', '0'])}
                      className="cursor-pointer text-[12.5px] font-semibold text-[#2563eb] hover:underline"
                    >
                      Auto-fill verification code (482910)
                    </button>
                  </div>

                  {verifiedSuccess ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-[14px] font-semibold text-emerald-800"
                    >
                      ✓ Account verified! Introducing Amara…
                    </motion.div>
                  ) : (
                    <ActionButton
                      type="submit"
                      label="Verify & choose Amara’s voice"
                      arrow="↗"
                      variant="navy"
                      className="w-full justify-center"
                    />
                  )}

                  <div className="flex items-center justify-between border-t border-[#dbe4f0] pt-4 text-[13px]">
                    <button
                      type="button"
                      onClick={() => setSignupPhase('details')}
                      className="cursor-pointer font-semibold text-[#2563eb] hover:underline"
                    >
                      ← Edit details
                    </button>
                    <span className="text-[#4b5e76]">Voice setup next</span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
    </FlowContainer>
  );
}
