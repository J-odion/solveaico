import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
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
    <header className="w-full bg-white">
      <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[80px]">
        <button type="button" onClick={onHome} className="relative h-[52px] w-[142px] shrink-0 cursor-pointer">
          <img alt="Solve AI" className="h-full w-full object-cover" src={imgOfficialSolveAiLogo} />
        </button>
        {centerLabel ? (
          <p className="hidden text-[12px] font-bold tracking-wide text-[#062f65] md:block">{centerLabel}</p>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer text-[14px] font-normal text-[#062f65] hover:opacity-75"
        >
          {backLabel}
        </button>
      </div>
    </header>
  );
}

function FlowContainer({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white text-[#062f65]">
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

  const [salesEmail, setSalesEmail] = useState('alex@northstar.studio');
  const [salesBusiness, setSalesBusiness] = useState('Northstar Studio');
  const [salesHelp, setSalesHelp] = useState('Conversations, follow-up and a tailored setup.');
  const [salesSubmitted, setSalesSubmitted] = useState(false);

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
        <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="1:1007">
          <div className="grid grid-cols-1 gap-[48px] lg:grid-cols-12 lg:gap-[60px]">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-[12px] font-bold leading-[1.2] text-[#062f65]">WELCOME BACK</p>
                <h1 className="mt-[20px] text-[40px] font-medium leading-[1.15] text-[#062f65] sm:text-[60px]">
                  <span className="block">Pick up right where</span>
                  <span className="block">Amara left off.</span>
                </h1>
                <p className="mt-[24px] text-[18px] font-normal leading-[1.35] text-[#546b8c] sm:text-[20px]">
                  Sign in to your existing workspace to review approvals, check calls, and manage your assistant.
                </p>

                <div className="mt-[36px] flex flex-col gap-[24px] rounded-[16px] bg-[#f0f4f9] p-[28px] text-[20px] font-medium leading-[1.25] text-[#062f65] sm:text-[22px]">
                  <p className="whitespace-pre-wrap">{'01  Review pending approvals'}</p>
                  <p className="whitespace-pre-wrap">{'02  Check calls and conversations'}</p>
                  <p className="whitespace-pre-wrap">{'03  Adjust details whenever you need'}</p>
                </div>
              </div>

              <p className="mt-10 text-[14px] font-normal text-[#546b8c]">
                Prototype uses sample details. Logging in opens your existing workspace.
              </p>
            </div>

            <form
              className="flex flex-col justify-between gap-[22px] rounded-[16px] bg-[#f0f4f9] p-[28px] sm:p-[36px] lg:col-span-6"
              onSubmit={(e) => {
                e.preventDefault();
                onNavigate('dashboard-home');
              }}
            >
              <div className="flex flex-col gap-[22px]">
                <div>
                  <h2 className="text-[28px] font-medium leading-[1.2] text-[#062f65] sm:text-[32px]">
                    Sign in to your workspace
                  </h2>
                  <p className="mt-[10px] text-[16px] font-normal text-[#546b8c]">
                    Enter your workspace email and password, or continue with Google.
                  </p>
                </div>

                <label className="flex flex-col gap-[10px]">
                  <span className="text-[14px] font-medium text-[#062f65]">Work email</span>
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
                  />
                </label>

                <label className="flex flex-col gap-[10px]">
                  <span className="text-[14px] font-medium text-[#062f65]">Password</span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <ActionButton type="submit" label="Sign in" arrow="↗" variant="forest" />
                  <ActionButton
                    label="Continue with Google"
                    arrow="→"
                    variant="outline"
                    onClick={() => onNavigate('dashboard-home')}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#dde5ef] pt-5 text-[15px]">
                <span className="text-[#546b8c]">New to Solve AI?</span>
                <button
                  type="button"
                  onClick={() => onNavigate('create-workspace')}
                  className="cursor-pointer font-medium text-[#062f65] hover:underline"
                >
                  Create workspace →
                </button>
              </div>
            </form>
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
          <div className="mt-[20px] h-[4px] w-full overflow-hidden rounded-[16px] bg-[#f0f4f9]">
            <div className="h-full w-1/2 rounded-[16px] bg-[#f9b300]" />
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
                  className={`flex min-h-[270px] cursor-pointer flex-col justify-between rounded-[16px] p-[26px] text-left transition-all hover:ring-2 hover:ring-[#062f65]/30 ${
                    selected ? 'bg-[#f0f4f9] ring-2 ring-[#062f65]' : 'bg-[#f0f4f9]'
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
          <div className="mt-[20px] h-[4px] w-full overflow-hidden rounded-[16px] bg-[#f0f4f9]">
            <div className="h-full w-full rounded-[16px] bg-[#f9b300]" />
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
                  className={`flex min-h-[290px] cursor-pointer flex-col justify-between rounded-[16px] p-[26px] text-left transition-all hover:ring-2 hover:ring-[#062f65]/30 ${
                    selected ? 'bg-[#f0f4f9] ring-2 ring-[#062f65]' : 'bg-[#f0f4f9]'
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
            <div className="flex min-h-[360px] flex-col justify-between rounded-[16px] bg-[#f0f4f9] p-[28px] lg:col-span-4">
              <div>
                <p className="text-[12px] font-bold leading-[1.2] text-[#062f65]">YOUR ANSWERS</p>
                <p className="mt-[24px] text-[27px] font-medium leading-[1.2] text-[#062f65]">{sizeMeta.title}</p>
                <p className="mt-[14px] text-[23px] font-medium leading-[1.2] text-[#062f65]">{serviceMeta.title}</p>
                <p className="mt-[28px] text-[18px] font-normal leading-[1.2] text-[#546b8c]">
                  You stay in control of service scope, usage and approvals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('fit-size')}
                className="mt-6 cursor-pointer text-left text-[16px] font-medium text-[#062f65] hover:underline"
              >
                Change my answers  →
              </button>
            </div>

            <div className="flex min-h-[360px] flex-col justify-between rounded-[16px] bg-[#062f65] p-[32px] text-white lg:col-span-8">
              <div>
                <p className="text-[12px] font-bold leading-[1.2] text-[#f9b300]">RECOMMENDED STARTING BUDGET</p>
                <p className="mt-[18px] text-[34px] font-medium leading-[1.2]">Flexible usage</p>
                <p className="mt-[14px] text-[36px] font-medium leading-[1.2] sm:text-[42px]">
                  ${estimate.monthly} / month estimated
                </p>
                <p className="mt-[14px] text-[19px] font-normal leading-[1.2] text-white">
                  {estimate.minutes} call minutes × $0.370/min
                </p>
                <div className="mt-[18px] text-[16px] font-normal leading-[1.35] text-white/90">
                  <p>An indicative usage budget, not a new subscription price.</p>
                  <p>Actual spend follows usage. Review terms before purchase.</p>
                </div>
              </div>
              <div className="mt-6">
                <ActionButton
                  label="Start with a free preview"
                  arrow="↗"
                  variant="forest"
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
            Prototype estimate · Starting volumes are assumptions, not usage limits or a binding quote.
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
            Choose the starting point that fits. No commitment is made in this prototype.
          </p>

          <div className="mt-[44px] grid grid-cols-1 gap-[22px] lg:grid-cols-3">
            <div className="flex min-h-[430px] flex-col justify-between rounded-[16px] bg-[#f0f4f9] p-[28px]">
              <div>
                <p className="text-[28px] font-medium leading-[1.2] text-[#062f65]">Free preview</p>
                <p className="mt-[22px] text-[34px] font-medium leading-[1.2] text-[#062f65]">$0 / month</p>
                <p className="mt-[16px] text-[17px] font-normal text-[#062f65]">Explore before you commit.</p>
                <ul className="mt-[24px] flex flex-col gap-[16px] text-[16px] text-[#062f65]">
                  <li>✓  50 bonus minutes in the sample workspace</li>
                  <li>✓  Meet Amara and explore setup</li>
                  <li>✓  Review your boundaries before activation</li>
                </ul>
              </div>
              <ActionButton
                label="Start free"
                arrow="→"
                variant="outline"
                className="mt-6 w-fit border-[#182c2b] bg-transparent text-[#182c2b]"
                onClick={() => onNavigate('create-workspace')}
              />
            </div>

            <div className="flex min-h-[430px] flex-col justify-between rounded-[16px] bg-[#062f65] p-[28px] text-white">
              <div>
                <p className="text-[28px] font-medium leading-[1.2]">Flexible usage</p>
                <p className="mt-[22px] text-[34px] font-medium leading-[1.2]">$0.370 / minute</p>
                <p className="mt-[16px] text-[17px] font-normal">A budget that follows your usage.</p>
                <ul className="mt-[24px] flex flex-col gap-[16px] text-[16px]">
                  <li>✓  Choose the services you need</li>
                  <li>✓  Use the recommendation as a starting budget</li>
                  <li>✓  Review payment and usage in Billing</li>
                </ul>
              </div>
              <ActionButton
                label="Explore with a free preview"
                arrow="↗"
                variant="forest"
                className="mt-6 w-fit"
                onClick={() => onNavigate('create-workspace')}
              />
            </div>

            <div className="flex min-h-[430px] flex-col justify-between rounded-[16px] bg-[#f0f4f9] p-[28px]">
              <div>
                <p className="text-[28px] font-medium leading-[1.2] text-[#062f65]">Tailored setup</p>
                <p className="mt-[22px] text-[34px] font-medium leading-[1.2] text-[#062f65]">Let’s talk</p>
                <p className="mt-[16px] text-[17px] font-normal text-[#062f65]">For more complex business needs.</p>
                <ul className="mt-[24px] flex flex-col gap-[16px] text-[16px] text-[#062f65]">
                  <li>✓  Discuss your service mix and volume</li>
                  <li>✓  Review integrations and permissions</li>
                  <li>✓  Agree scope and pricing before purchase</li>
                </ul>
              </div>
              <ActionButton
                label="Talk to Solve"
                arrow="→"
                variant="outline"
                className="mt-6 w-fit border-[#182c2b] bg-transparent text-[#182c2b]"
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

            <div className="rounded-[16px] bg-[#f0f4f9] p-[36px] lg:col-span-6">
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

                  <p className="text-[15px] font-normal text-[#546b8c]">Sample enquiry · No personal data is sent.</p>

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
      <main className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-12 lg:px-[80px]" data-node-id="3:1799">
        <div className="grid grid-cols-1 gap-[60px] lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-[12px] font-bold leading-[1.2] text-[#062f65]">MAKE SPACE FOR WHAT’S NEXT</p>
              <h1 className="mt-[20px] text-[44px] font-medium leading-[1.2] text-[#062f65] sm:text-[62px]">
                <span className="block">Your lighter day</span>
                <span className="block">starts here.</span>
              </h1>
              <p className="mt-[28px] text-[20px] font-normal leading-[1.35] text-[#546b8c]">
                Create a workspace, tell Amara about your business, then verify what she prepares. You approve the setup.
              </p>

              <div className="mt-[44px] flex flex-col gap-[28px] rounded-[16px] bg-[#f0f4f9] p-[30px] text-[22px] font-medium leading-[1.2] text-[#062f65]">
                <p className="whitespace-pre-wrap">{'01  Tell Amara about your business'}</p>
                <p className="whitespace-pre-wrap">{'02  Review your prepared setup'}</p>
                <p className="whitespace-pre-wrap">{'03  Connect a channel when you’re ready'}</p>
              </div>
            </div>

            <p className="mt-10 text-[14px] font-normal text-[#546b8c]">
              Prototype uses sample details. No real account is created or payment taken.
            </p>
          </div>

          <form
            className="flex flex-col gap-[22px] rounded-[16px] bg-[#f0f4f9] p-[36px] lg:col-span-6"
            onSubmit={(e) => {
              e.preventDefault();
              onWorkspaceCreated(ownerName, workEmail);
            }}
          >
            <div>
              <h2 className="text-[32px] font-medium leading-[1.2] text-[#062f65]">Start with a free preview</h2>
              <p className="mt-[10px] text-[17px] font-normal text-[#546b8c]">
                No payment details. Nothing goes live without you.
              </p>
            </div>

            <label className="flex flex-col gap-[10px]">
              <span className="text-[14px] font-medium text-[#062f65]">Your name</span>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
              />
            </label>

            <label className="flex flex-col gap-[10px]">
              <span className="text-[14px] font-medium text-[#062f65]">Work email</span>
              <input
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
              />
            </label>

            <label className="flex flex-col gap-[10px]">
              <span className="text-[14px] font-medium text-[#062f65]">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-[56px] rounded-[8px] bg-white px-[16px] text-[17px] text-[#062f65] outline-none focus:ring-2 focus:ring-[#062f65]"
              />
            </label>

            <p className="text-[15px] font-normal leading-[1.35] text-[#546b8c]">
              By continuing, you agree to review the service terms before activating any paid services.
            </p>

            <ActionButton type="submit" label="Create workspace" arrow="↗" variant="forest" className="w-fit" />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[15px]">
              <span className="text-[#546b8c]">Already have a workspace?</span>
              <button
                type="button"
                onClick={() => onNavigate('dashboard-home')}
                className="cursor-pointer font-medium text-[#062f65] hover:underline"
              >
                Sign in →
              </button>
            </div>
          </form>
        </div>
      </main>
    </FlowContainer>
  );
}
