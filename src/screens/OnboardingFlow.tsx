import { useEffect, useState, type ReactNode } from 'react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import imgApproval from '../assets/icon-approval.svg';
import { ActionButton } from '../components/ActionButton';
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
    { num: 2, label: 'Amara prepares' },
    { num: 3, label: 'Verify & approve' },
  ] as const;

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-white text-[#062f65]">
      <SubtleConnectionBackdrop />
      <header className="relative z-10 w-full border-b border-[#dde5ef] bg-white">
        <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 md:px-10">
          <button type="button" onClick={onSaveExit} className="relative h-[52px] w-[142px] shrink-0 cursor-pointer">
            <img alt="Solve AI" className="h-full w-full object-cover" src={imgOfficialSolveAiLogo} />
          </button>
          <p className="hidden text-[11px] font-bold tracking-wide text-[#536477] md:block">
            YOUR BUSINESS, READY WITH AMARA
          </p>
          <button
            type="button"
            onClick={onSaveExit}
            className="cursor-pointer text-[14px] font-medium text-[#062f65] hover:opacity-75"
          >
            Save &amp; exit
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-[32px] md:px-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {steps.map((step, idx) => {
              const isDone = step.num < activeStep;
              const isCurrent = step.num === activeStep;
              return (
                <div key={step.num} className="flex items-center gap-3">
                  <div
                    className={`flex size-[28px] items-center justify-center rounded-full text-[13px] font-medium ${
                      isDone || isCurrent ? 'bg-[#062f65] text-white' : 'bg-[#f0f4f9] text-[#536477]'
                    }`}
                  >
                    {isDone ? '✓' : step.num}
                  </div>
                  <span
                    className={`text-[14px] ${
                      isCurrent ? 'font-bold text-[#062f65]' : 'font-normal text-[#536477]'
                    }`}
                  >
                    {step.label}
                  </span>
                  {idx < steps.length - 1 && <div className="hidden h-px w-[48px] bg-[#dde5ef] sm:block" />}
                </div>
              );
            })}
          </div>
          <p className="text-[12px] font-normal text-[#536477]">
            One assistant. No teams or workflows to manage.
          </p>
        </div>

        <div className="mt-[44px]">{children}</div>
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

  useEffect(() => {
    if (screen !== 'onboarding-prepare') return;
    setPrepStage(2);
    const t1 = setTimeout(() => setPrepStage(3), 1200);
    const t2 = setTimeout(() => setPrepStage(4), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [screen]);

  if (screen === 'onboarding-tell') {
    return (
      <OnboardingShell activeStep={1} onSaveExit={() => onNavigate('home')}>
        <div className="grid grid-cols-1 gap-[48px] lg:grid-cols-12" data-node-id="1:1438">
          <form
            className="flex flex-col items-start lg:col-span-7"
            onSubmit={(e) => {
              e.preventDefault();
              onNavigate('onboarding-prepare');
            }}
          >
            <p className="text-[12px] font-bold text-[#536477]">A SIMPLE START</p>
            <h1 className="mt-[8px] text-[34px] font-medium leading-[1.2] text-[#062f65] sm:text-[40px]">
              Tell Amara about your business.
            </h1>
            <p className="mt-[12px] text-[17px] font-normal text-[#536477]">
              A little context from you. All the heavy lifting from Amara.
            </p>

            <div className="mt-[32px] grid w-full grid-cols-1 gap-[20px] sm:grid-cols-2">
              <label className="flex flex-col gap-[8px]">
                <span className="text-[13px] font-medium text-[#062f65]">Business name</span>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => onUpdateProfile({ name: e.target.value })}
                  className="h-[52px] rounded-[12px] border border-[#dde5ef] bg-white px-[15px] text-[15px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>

              <div className="flex flex-col gap-[8px]">
                <label className="flex flex-col gap-[8px]">
                  <span className="text-[13px] font-medium text-[#062f65]">Business website · optional</span>
                  <input
                    type="text"
                    value={profile.website}
                    onChange={(e) => onUpdateProfile({ website: e.target.value })}
                    className="h-[52px] rounded-[12px] border border-[#dde5ef] bg-white px-[15px] text-[15px] text-[#062f65] outline-none focus:border-[#062f65]"
                  />
                </label>
                <span className="text-[12px] text-[#536477]">No website? Just describe your business below.</span>
              </div>
            </div>

            <label className="mt-[20px] flex w-full flex-col gap-[8px]">
              <span className="text-[13px] font-medium text-[#062f65]">What does your business do?</span>
              <textarea
                rows={3}
                required
                value={profile.about}
                onChange={(e) => onUpdateProfile({ about: e.target.value })}
                className="rounded-[12px] border border-[#dde5ef] bg-white p-[15px] text-[15px] leading-[1.4] text-[#062f65] outline-none focus:border-[#062f65]"
              />
            </label>

            <label className="mt-[20px] flex w-full flex-col gap-[8px]">
              <span className="text-[13px] font-medium text-[#062f65]">What would you like Amara to help with?</span>
              <textarea
                rows={2}
                required
                value={profile.goals}
                onChange={(e) => onUpdateProfile({ goals: e.target.value })}
                className="rounded-[12px] border border-[#dde5ef] bg-white p-[15px] text-[15px] leading-[1.4] text-[#062f65] outline-none focus:border-[#062f65]"
              />
            </label>

            <p className="mt-[18px] text-[13px] text-[#536477]">
              You can add documents and more details after setup.
            </p>

            <div className="mt-[24px]">
              <ActionButton type="submit" label="Next" arrow="↗" variant="navy" />
            </div>

            <p className="mt-[16px] text-[12px] text-[#536477]">
              Amara will prepare a draft. Nothing goes live without your approval.
            </p>
          </form>

          <div className="flex flex-col justify-between rounded-[12px] bg-[#f0f4f9] p-[32px] lg:col-span-5">
            <div className="mx-auto size-[240px]">
              <OrbitGraphic maskSize="195px 190px" maskPosition="-19.477px -31.73px" />
            </div>
            <div className="mt-4">
              <h2 className="text-[34px] font-medium leading-[1.2] text-[#062f65] sm:text-[38px]">
                <span className="block">One assistant.</span>
                <span className="block">Less on your plate.</span>
              </h2>
              <p className="mt-[16px] text-[17px] leading-[1.4] text-[#536477]">
                Amara turns your business information into a setup that is ready to review.
              </p>
            </div>
            <div className="mt-[28px] rounded-[12px] bg-white p-[24px]">
              <p className="text-[11px] font-bold text-[#536477]">WHAT HAPPENS NEXT</p>
              <div className="mt-[14px] flex flex-col gap-[10px] text-[15px] font-medium text-[#062f65]">
                <p className="whitespace-pre-wrap">{'01  Amara learns about your business'}</p>
                <p className="whitespace-pre-wrap">{'02  Prepares your details and preferences'}</p>
                <p className="whitespace-pre-wrap">{'03  You verify, approve or redirect'}</p>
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
        title: 'Business profile',
        desc: 'Read your website and the details you shared.',
      },
      {
        id: 2,
        title: 'Services and customer questions',
        desc: 'Prepared your services and common answers.',
      },
      {
        id: 3,
        title: 'Availability and handover rules',
        desc: 'Checking the details that need your confirmation.',
      },
      {
        id: 4,
        title: 'Ready for your review',
        desc: 'You’ll get one simple setup to verify and approve.',
      },
    ];
    const progressPct = prepStage >= 4 ? '100%' : prepStage === 3 ? '78%' : '56%';

    return (
      <OnboardingShell activeStep={2} onSaveExit={() => onNavigate('home')}>
        <div data-node-id="1:1486">
          <p className="text-[12px] font-bold text-[#536477]">AMARA IS ON IT</p>
          <h1 className="mt-[8px] text-[34px] font-medium leading-[1.2] text-[#062f65] sm:text-[42px]">
            A little less busywork for you.
          </h1>
          <p className="mt-[12px] text-[18px] font-normal text-[#536477]">
            I’m getting to know {profile.name} and preparing your setup.
          </p>

          <div className="mt-[32px] grid grid-cols-1 gap-[36px] lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[12px] bg-[#f0f4f9] p-[28px] lg:col-span-7">
              <div>
                <h2 className="text-[24px] font-medium text-[#062f65]">Your business, coming together.</h2>
                <div className="mt-[24px] flex flex-col gap-[12px]">
                  {tasks.map((task) => {
                    const isDone = prepStage > task.id || prepStage === 4;
                    const isCurrent = prepStage === task.id && prepStage < 4;
                    return (
                      <div
                        key={task.id}
                        className={`flex items-center justify-between gap-4 rounded-[12px] px-[18px] py-[16px] ${
                          isCurrent ? 'bg-white' : 'bg-[#f0f4f9]'
                        }`}
                      >
                        <div className="flex items-start gap-[18px]">
                          <span className="mt-0.5 w-[24px] text-[18px] text-[#062f65]">
                            {isDone ? '✓' : isCurrent ? '◌' : `0${task.id}`}
                          </span>
                          <div>
                            <p className="text-[16px] font-medium text-[#062f65]">{task.title}</p>
                            <p className="mt-0.5 text-[13px] text-[#536477]">{task.desc}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-[12px] font-medium text-[#536477]">
                          {isDone ? 'Done' : isCurrent ? 'In progress' : 'Up next'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-[24px]">
                <div className="h-[4px] w-full overflow-hidden rounded-[12px] bg-[#dde5ef]">
                  <div
                    className="h-full rounded-[12px] bg-[#f9b300] transition-all duration-700"
                    style={{ width: progressPct }}
                  />
                </div>
                <div className="mt-[20px] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[14px] text-[#536477]">
                    You can leave this page. I’ll let you know when your setup is ready.
                  </p>
                  <ActionButton
                    label={prepStage >= 4 ? 'Review your setup' : 'Continue to review'}
                    arrow="↗"
                    variant="navy"
                    onClick={() => onNavigate('onboarding-verify')}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[12px] bg-[#fff8e5] p-[32px] lg:col-span-5">
              <div>
                <div className="relative size-[48px]">
                  <div className="absolute inset-[14%_18.29%]">
                    <img alt="" className="block size-full max-w-none" src={imgApproval} />
                  </div>
                </div>
                <h2 className="mt-[28px] text-[28px] font-medium text-[#062f65]">I prepare. You decide.</h2>
                <p className="mt-[16px] text-[18px] leading-[1.4] text-[#536477]">
                  No agents to hire. No workflows to connect. Just one assistant learning how your business works.
                </p>
              </div>
              <div className="mt-8 rounded-[12px] bg-white p-[24px]">
                <p className="text-[17px] font-bold text-[#062f65]">Nothing is live yet.</p>
                <p className="mt-2 text-[15px] leading-[1.4] text-[#536477]">
                  I won’t contact customers or make changes until you approve.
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
            className="cursor-pointer text-[14px] font-medium text-[#062f65] hover:underline"
          >
            ← Back to review
          </button>
          <h1 className="mt-[16px] text-[34px] font-medium leading-[1.2] text-[#062f65] sm:text-[40px]">
            A different direction? Just tell Amara.
          </h1>
          <p className="mt-[10px] text-[17px] text-[#536477]">
            Change the plan in your own words. For an incorrect detail, edit that field directly instead.
          </p>

          <div className="mt-[28px] grid grid-cols-1 gap-[32px] lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[26px] lg:col-span-7">
              <div>
                <h2 className="text-[22px] font-medium text-[#062f65]">What should I do differently?</h2>
                <div className="mt-[20px] rounded-[12px] bg-[#f0f4f9] px-[16px] py-[14px] text-[15px] font-medium text-[#062f65]">
                  Applies to: Discovery call bookings
                </div>
                <textarea
                  rows={5}
                  value={redirectDraft}
                  onChange={(e) => setRedirectDraft(e.target.value)}
                  className="mt-[20px] w-full rounded-[12px] border border-[#062f65] bg-white p-[17px] text-[17px] leading-[1.4] text-[#062f65] outline-none"
                />
                <p className="mt-[14px] text-[13px] text-[#536477]">
                  You’re changing the approach, not your business information.
                </p>
              </div>

              <div className="mt-[24px] rounded-[12px] bg-[#fff8e5] p-[18px]">
                <p className="text-[15px] font-bold text-[#062f65]">Only one business detail is wrong?</p>
                <p className="mt-1 text-[14px] text-[#536477]">
                  Go back to review and choose Edit next to that specific field.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[12px] bg-[#f0f4f9] p-[28px] lg:col-span-5">
              <div>
                <p className="text-[11px] font-bold text-[#536477]">PREVIEW OF YOUR NEW DIRECTION</p>
                <h2 className="mt-[14px] text-[28px] font-medium leading-[1.25] text-[#062f65]">
                  Qualify first. Ask before booking.
                </h2>
                <div className="mt-[28px] flex flex-col gap-[22px]">
                  {[
                    { num: '01', title: 'Understand the enquiry', desc: 'Ask about project, budget and timeline.' },
                    {
                      num: '02',
                      title: 'Bring you a clear summary',
                      desc: 'You decide whether the enquiry is a good fit.',
                    },
                    {
                      num: '03',
                      title: 'Book only after approval',
                      desc: 'Then offer times within your opening hours.',
                    },
                  ].map((item) => (
                    <div key={item.num} className="flex items-start gap-[20px]">
                      <span className="text-[13px] font-bold text-[#062f65]">{item.num}</span>
                      <div>
                        <p className="text-[16px] font-medium text-[#062f65]">{item.title}</p>
                        <p className="mt-1 text-[14px] text-[#536477]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-8 text-[13px] text-[#536477]">
                Your business details and opening hours stay unchanged.
              </p>
            </div>
          </div>

          <div className="mt-[28px] flex flex-wrap items-center gap-[14px]">
            <ActionButton
              label="Update my draft"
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
          <p className="mt-[14px] text-[13px] text-[#536477]">
            Amara will update the draft for you to review. Nothing is live yet.
          </p>
        </div>
      </OnboardingShell>
    );
  }

  // 03 / 04 / 06 · Verify & approve your business details
  const rows: { key: EditableRowKey; label: string; value: string; source: string }[] = [
    { key: 'name', label: 'Business name', value: profile.name, source: 'From your information' },
    { key: 'website', label: 'Website', value: profile.website, source: 'From your information' },
    { key: 'services', label: 'Services', value: profile.services, source: 'From your website' },
    { key: 'location', label: 'Location & timezone', value: profile.location, source: 'From your website' },
    { key: 'languages', label: 'Languages', value: profile.languages, source: 'Verified by you' },
  ];

  const startEditRow = (key: EditableRowKey, current: string) => {
    setEditingRow(key);
    setDraftRowVal(current);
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
      <div data-node-id={profile.hoursVerified ? '1:1938' : '1:1540'}>
        <p className="text-[12px] font-bold text-[#536477]">
          {profile.hoursVerified ? 'READY FOR YOUR APPROVAL' : 'PREPARED BY AMARA'}
        </p>
        <h1 className="mt-[8px] text-[34px] font-medium leading-[1.2] text-[#062f65] sm:text-[40px]">
          {profile.hoursVerified ? 'Everything checked. Ready to approve.' : 'Your business. Your final say.'}
        </h1>
        <p className="mt-[10px] text-[17px] text-[#536477]">
          {profile.hoursVerified
            ? 'Your hours are corrected and your direction is updated. Take one last look, then approve.'
            : 'I’ve prepared your setup. Most details are verified; your opening hours need a quick check.'}
        </p>

        <div className="mt-[28px] grid grid-cols-1 gap-[32px] lg:grid-cols-12">
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[22px] lg:col-span-7">
            <div className="flex items-center justify-between pb-[16px]">
              <h2 className="text-[22px] font-medium text-[#062f65]">Business details</h2>
              <span className="text-[13px] text-[#536477]">
                {profile.hoursVerified ? '6 of 6 verified' : '5 of 6 verified'}
              </span>
            </div>

            <div className="divide-y divide-[#dde5ef] border-t border-[#dde5ef]">
              {rows.map((row) => (
                <div key={row.key} className="flex items-start justify-between gap-4 py-[14px]">
                  <span className="w-[150px] shrink-0 text-[12px] text-[#536477] sm:w-[190px]">{row.label}</span>
                  <div className="min-w-0 flex-1">
                    {editingRow === row.key ? (
                      <input
                        type="text"
                        value={draftRowVal}
                        onChange={(e) => setDraftRowVal(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && saveEditRow()}
                        autoFocus
                        className="w-full rounded-[6px] border border-[#062f65] px-2.5 py-1 text-[14px] text-[#062f65] outline-none"
                      />
                    ) : (
                      <>
                        <p className="text-[15px] font-medium text-[#062f65]">{row.value}</p>
                        <p className="mt-0.5 text-[11px] text-[#536477]">{row.source}</p>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      editingRow === row.key ? saveEditRow() : startEditRow(row.key, row.value)
                    }
                    className="cursor-pointer shrink-0 text-[13px] font-medium text-[#062f65] hover:underline"
                  >
                    {editingRow === row.key ? 'Save' : 'Edit'}
                  </button>
                </div>
              ))}
            </div>

            {/* Opening hours highlight row */}
            <div
              className={`mt-2 flex items-center justify-between gap-4 rounded-[12px] p-[16px] ${
                profile.hoursVerified ? 'bg-[#f0f4f9]' : 'bg-[#fff8e5]'
              }`}
            >
              <span
                className={`w-[140px] shrink-0 text-[13px] font-bold sm:w-[180px] ${
                  profile.hoursVerified ? 'text-[#062f65]' : 'text-[#805900]'
                }`}
              >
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
                    className="w-full rounded-[6px] border border-[#062f65] bg-white px-2.5 py-1 text-[15px] text-[#062f65] outline-none"
                  />
                ) : (
                  <>
                    <p className="text-[16px] font-medium text-[#062f65]">{profile.hours}</p>
                    <p className={`mt-0.5 text-[12px] ${profile.hoursVerified ? 'text-[#062f65]' : 'text-[#805900]'}`}>
                      {profile.hoursVerified
                        ? 'Verified by you · Saturday and Sunday closed'
                        : 'Two different schedules found. Please verify.'}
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
                className="cursor-pointer shrink-0 text-[13px] font-bold text-[#062f65] hover:underline"
              >
                {editingRow === 'hours' ? 'Save' : 'Edit'}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[12px] bg-[#f0f4f9] p-[28px] lg:col-span-5">
            <div>
              <p className="text-[11px] font-bold text-[#536477]">AMARA’S PLAN</p>
              <h2 className="mt-[10px] text-[26px] font-medium text-[#062f65]">Here’s what I’ll handle.</h2>
              <div className="mt-[24px] flex flex-col gap-[18px]">
                <div className="flex items-start gap-[14px]">
                  <span className="text-[18px] text-[#062f65]">✓</span>
                  <div>
                    <p className="text-[16px] font-medium text-[#062f65]">Answer enquiries</p>
                    <p className="text-[13px] text-[#536477]">Use your approved business details.</p>
                  </div>
                </div>
                <div className="flex items-start gap-[14px]">
                  <span className="text-[18px] text-[#062f65]">✓</span>
                  <div>
                    <p className="text-[16px] font-medium text-[#062f65]">Qualify new clients</p>
                    <p className="text-[13px] text-[#536477]">Ask about their project, budget and timing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-[14px]">
                  <span className="text-[18px] text-[#062f65]">✓</span>
                  <div>
                    <p className="text-[16px] font-medium text-[#062f65]">
                      {profile.directionApplied ? 'Ask before booking' : 'Book discovery calls'}
                    </p>
                    <p className="text-[13px] text-[#536477]">
                      {profile.directionApplied
                        ? 'Bring you a summary, then wait for approval.'
                        : 'Only within your confirmed availability.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-[24px] rounded-[12px] bg-white p-[20px]">
              <p className="text-[14px] font-bold text-[#062f65]">Always bring these to me</p>
              <p className="mt-1 text-[14px] text-[#536477]">
                Pricing exceptions, complaints and anything you’re unsure about.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-[24px] text-[14px] text-[#536477]">
          {profile.hoursVerified
            ? 'All six details are verified. Amara will follow your approved direction.'
            : 'One detail left. Verify your hours before approving the setup.'}
        </p>

        <div className="mt-[16px] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-[12px]">
            {profile.hoursVerified ? (
              <ActionButton
                label="Approve setup"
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
          <p className="text-[13px] text-[#536477]">
            {profile.hoursVerified
              ? 'Connect a channel after approval to start.'
              : 'Nothing goes live until you approve.'}
          </p>
        </div>
      </div>
    </OnboardingShell>
  );
}
