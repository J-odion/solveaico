import { useMemo, useState } from 'react';
import imgCalendarIcon from '../assets/icon-calendar.svg';
import { ActionButton } from '../components/ActionButton';
import { ThemedSelect } from '../components/ThemedSelect';
import type { RouteScreen } from '../types/app';

type CalendarItem = {
  id: string;
  name: string;
  subAccount: string;
  availability: string;
};

type ExternalProvider = 'google' | 'apple' | 'calcom' | 'calendly' | 'driive' | null;

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

export function CalendarsScreen({
  businessName,
  onNavigate,
}: {
  businessName: string;
  onNavigate: (screen: RouteScreen) => void;
}) {
  const [calendars, setCalendars] = useState<CalendarItem[]>([]);
  const [search, setSearch] = useState('');
  const [subFilter, setSubFilter] = useState('All sub-accounts');
  const [showChooserModal, setShowChooserModal] = useState(false);
  const [showNativeModal, setShowNativeModal] = useState(false);
  const [expandedProvider, setExpandedProvider] = useState<ExternalProvider>(null);
  const [providerToken, setProviderToken] = useState('');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Native calendar builder state
  const [calName, setCalName] = useState('Consultations');
  const [timezone, setTimezone] = useState('Lagos GMT+1');
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({
    Monday: true,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: true,
    Saturday: false,
    Sunday: false,
  });
  const [apptLength, setApptLength] = useState(30);
  const [startEvery, setStartEvery] = useState(30);
  const [bufferBetween, setBufferBetween] = useState(0);
  const [bookingsPerSlot, setBookingsPerSlot] = useState(1);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3000);
  };

  const previewSlots = useMemo(() => {
    const step = Math.max(10, startEvery || 30);
    const slots: string[] = [];
    for (let m = 9 * 60; m + (apptLength || 30) <= 17 * 60 && slots.length < 12; m += step) {
      const hh = String(Math.floor(m / 60)).padStart(2, '0');
      const mm = String(m % 60).padStart(2, '0');
      slots.push(`${hh}:${mm}`);
    }
    return slots;
  }, [apptLength, startEvery]);

  const filtered = calendars.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const connectExternal = (providerLabel: string) => {
    if (!providerToken.trim()) {
      showToast('error', `Enter your ${providerLabel} credentials to connect.`);
      return;
    }
    setCalendars((prev) => [
      ...prev,
      {
        id: `cal-${Date.now()}`,
        name: `${providerLabel} Calendar`,
        subAccount: businessName,
        availability: `Synced via ${providerLabel}`,
      },
    ]);
    setProviderToken('');
    setExpandedProvider(null);
    setShowChooserModal(false);
    showToast('success', `${providerLabel} calendar connected`);
  };

  return (
    <div data-node-id="1:3622">
      {toast && (
        <div
          role="status"
          className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-[10px] border px-4 py-2.5 text-[13px] font-medium shadow-lg ${
            toast.type === 'success'
              ? 'border-[#26734c]/30 bg-[#e8f4ed] text-[#14532d]'
              : 'border-[#dc2626]/30 bg-[#fef2f2] text-[#991b1b]'
          }`}
        >
          <span>{toast.type === 'success' ? '✓' : '✕'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
              GOOGLE · APPLE · NATIVE SCHEDULING
            </span>
          </div>
          <h1 className="font-display mt-2.5 text-[30px] font-bold tracking-tight text-[#041e42] sm:text-[34px]">
            Calendars
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Give every voice call and WhatsApp chat a live slot on your calendar.
          </p>
        </div>
        <ActionButton
          label="+ New calendar"
          arrow="↗"
          variant="navy"
          onClick={() => setShowChooserModal(true)}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search calendars…"
          className="h-[42px] w-full rounded-[12px] border border-[#dbe4f0] bg-white/85 px-3.5 text-[13.5px] text-[#041e42] placeholder-[#5a708c] outline-none focus:border-[#2563eb] sm:w-[306px]"
        />
        <ThemedSelect
          ariaLabel="Sub-account"
          value={subFilter}
          options={['All sub-accounts', businessName]}
          onChange={setSubFilter}
        />
      </div>

      <p className="mt-7 font-mono text-[11px] font-bold uppercase tracking-wider text-[#5a708c]">YOUR CALENDARS</p>

      {filtered.length === 0 ? (
        <div className="ai-glass-card mt-3 flex min-h-[260px] flex-col items-center justify-center rounded-[22px] p-8 text-center">
          <div className="flex size-[64px] items-center justify-center rounded-2xl bg-[#2563eb]/10">
            <img alt="" className="size-[28px]" src={imgCalendarIcon} />
          </div>
          <h2 className="font-display mt-5 text-[20px] font-bold text-[#041e42]">
            No calendars connected yet.
          </h2>
          <p className="mt-2 max-w-[460px] text-[14px] text-[#4b5e76]">
            Connect Google Calendar, Apple Calendar, or a native Solve AI calendar so Amara can book slots automatically.
          </p>
          <div className="mt-5">
            <ActionButton
              label="+ Add a calendar"
              arrow="↗"
              variant="navy"
              onClick={() => setShowChooserModal(true)}
            />
          </div>
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((cal) => (
            <div
              key={cal.id}
              className="ai-glass-card flex items-center justify-between rounded-[20px] p-5"
            >
              <div>
                <p className="font-display text-[18px] font-bold text-[#041e42]">{cal.name}</p>
                <p className="mt-1 text-[13px] text-[#4b5e76]">
                  {cal.subAccount} · {cal.availability}
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700">
                Connected
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Scheduling guidance */}
      <div className="ai-obsidian-panel mt-6 flex flex-col justify-between gap-4 rounded-[22px] p-6 text-white sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <img alt="" className="mt-1 size-[24px] shrink-0 brightness-0 invert" src={imgCalendarIcon} />
          <div>
            <p className="font-display text-[18px] font-bold">
              Connected calendars. Zero scheduling back-and-forth.
            </p>
            <p className="mt-1 text-[13.5px] text-white/75">
              Set your availability rules once. Amara negotiates and books slots in real time during calls.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard-settings')}
          className="cursor-pointer shrink-0 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/20"
        >
          Explore setup →
        </button>
      </div>

      {/* New Calendar Chooser Modal */}
      {showChooserModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowChooserModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-[14px] border border-[#dde5ef] bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[#062f65]">New calendar</h2>
                <p className="mt-1 text-[13px] text-[#536477]">Where should this calendar live?</p>
              </div>
              <button
                type="button"
                aria-label="Close new calendar"
                onClick={() => setShowChooserModal(false)}
                className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9]"
              >
                ✕
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowChooserModal(false);
                setShowNativeModal(true);
              }}
              className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-[10px] border border-[#dde5ef] bg-[#f8fafc] p-3.5 text-left hover:border-[#062f65]"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#062f65] text-[11px] font-bold text-white">
                  SA
                </span>
                <div>
                  <p className="text-[14px] font-medium text-[#062f65]">Solve AI</p>
                  <p className="text-[12px] text-[#536477]">
                    Create it here, with its own hours and booking rules.
                  </p>
                </div>
              </div>
              <span className="text-[#536477]">›</span>
            </button>

            <p className="mt-5 text-[12px] font-medium text-[#536477]">
              Or use a calendar you already have
            </p>

            <div className="mt-2.5 flex flex-col gap-2.5">
              {[
                {
                  id: 'google' as const,
                  name: 'Google Calendar',
                  badge: 'G',
                  badgeBg: 'bg-[#1a73e8] text-white',
                  fieldLabel: 'Google Workspace or Gmail address',
                  placeholder: 'team@yourcompany.com',
                  hint: 'Connects via Google OAuth to sync live slots and send calendar invites.',
                },
                {
                  id: 'apple' as const,
                  name: 'Apple Calendar',
                  badge: '',
                  badgeBg: 'bg-[#111827] text-white',
                  fieldLabel: 'Apple ID & App-Specific Password',
                  placeholder: 'name@icloud.com · xxxx-xxxx-xxxx-xxxx',
                  hint: 'appleid.apple.com → Sign-In and Security → App-Specific Passwords (CalDAV).',
                },
                {
                  id: 'calcom' as const,
                  name: 'Cal.com',
                  badge: 'Cal',
                  badgeBg: 'bg-[#1e293b] text-white',
                  fieldLabel: 'API key',
                  placeholder: 'API key',
                  hint: 'Cal.com → Settings → Developer → API keys. Starts with cal_live_.',
                },
                {
                  id: 'calendly' as const,
                  name: 'Calendly',
                  badge: 'C',
                  badgeBg: 'bg-[#2563eb] text-white',
                  fieldLabel: 'Personal access token',
                  placeholder: 'Personal access token',
                  hint: 'Calendly → Integrations & apps → API & webhooks → Personal access tokens.',
                },
                {
                  id: 'driive' as const,
                  name: 'Driive',
                  badge: 'D',
                  badgeBg: 'bg-[#0f172a] text-white',
                  fieldLabel: 'Organization ID and API key',
                  placeholder: 'Organization ID and API key',
                  hint: 'Driive → Setup → Developer. Paste the organization ID, a colon, then the API key (starts with sk_live_).',
                },
              ].map((provider) => {
                const isOpen = expandedProvider === provider.id;
                return (
                  <div
                    key={provider.id}
                    className="rounded-[10px] border border-[#dde5ef] bg-white p-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setProviderToken('');
                        setExpandedProvider(isOpen ? null : provider.id);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-[28px] items-center justify-center rounded-[6px] text-[11px] font-bold ${provider.badgeBg}`}
                        >
                          {provider.badge}
                        </span>
                        <span className="text-[14px] font-medium text-[#062f65]">{provider.name}</span>
                      </div>
                      <span className="text-[#536477]">{isOpen ? '⌄' : '›'}</span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 border-t border-[#dde5ef] pt-3">
                        <p className="text-[12px] text-[#536477]">
                          Its availability is offered on calls, and bookings are made there.
                        </p>
                        <label className="mt-2.5 flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                          {provider.fieldLabel}
                          <input
                            type="text"
                            value={providerToken}
                            onChange={(e) => setProviderToken(e.target.value)}
                            placeholder={provider.placeholder}
                            className="h-[36px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                          />
                        </label>
                        <p className="mt-1.5 text-[11px] text-[#536477]">{provider.hint}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => connectExternal(provider.name)}
                            className="h-[32px] cursor-pointer rounded-[8px] bg-[#2563eb] px-3.5 text-[12px] font-medium text-white hover:bg-[#1d4ed8]"
                          >
                            Connect
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedProvider(null)}
                            className="h-[32px] cursor-pointer px-3 text-[12px] font-medium text-[#536477] hover:text-[#062f65]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex items-center gap-3 rounded-[10px] border border-[#dde5ef] bg-[#f8fafc] p-3.5 opacity-60">
                <span className="flex size-[28px] items-center justify-center rounded-[6px] bg-[#e2e8f0] text-[11px] font-bold text-[#475569]">
                  GHL
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#062f65]">GoHighLevel</p>
                  <p className="text-[11px] text-[#536477]">
                    Not available for this type of sub-account.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowChooserModal(false)}
                className="h-[34px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Native Calendar Builder Modal */}
      {showNativeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowNativeModal(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-[14px] border border-[#dde5ef] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[#062f65]">New calendar</h2>
                <p className="mt-1 text-[13px] text-[#536477]">
                  When this calendar is open, and how it cuts that time into bookable slots.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close calendar builder"
                onClick={() => setShowNativeModal(false)}
                className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9]"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Form */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                    Name
                    <input
                      type="text"
                      value={calName}
                      onChange={(e) => setCalName(e.target.value)}
                      className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                  </label>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-medium text-[#062f65]">Timezone</span>
                    <ThemedSelect
                      ariaLabel="Timezone"
                      value={timezone}
                      options={['Lagos GMT+1', 'London GMT+0', 'New York GMT-5', 'Chicago GMT-6']}
                      onChange={setTimezone}
                      className="w-full"
                    />
                  </div>
                </div>

                <p className="mt-5 text-[12px] font-medium text-[#536477]">Opening hours</p>
                <div className="mt-2.5 flex flex-col gap-2.5">
                  {WEEKDAYS.map((day) => {
                    const isOpen = openDays[day];
                    return (
                      <div key={day} className="flex items-center justify-between gap-3 text-[13px]">
                        <button
                          type="button"
                          onClick={() => setOpenDays((prev) => ({ ...prev, [day]: !prev[day] }))}
                          className="flex cursor-pointer items-center gap-2.5"
                        >
                          <span
                            className={`relative inline-flex h-[18px] w-[32px] items-center rounded-full transition-colors ${
                              isOpen ? 'bg-[#2563eb]' : 'bg-[#dde5ef]'
                            }`}
                          >
                            <span
                              className={`inline-block size-[14px] rounded-full bg-white transition-transform ${
                                isOpen ? 'translate-x-[16px]' : 'translate-x-[2px]'
                              }`}
                            />
                          </span>
                          <span className="w-[82px] text-left font-medium text-[#062f65]">{day}</span>
                        </button>
                        {isOpen ? (
                          <div className="flex items-center gap-2 text-[12px] text-[#536477]">
                            <span className="rounded-[6px] border border-[#dde5ef] bg-[#f8fafc] px-2.5 py-1 text-[#062f65]">
                              09:00
                            </span>
                            <span>to</span>
                            <span className="rounded-[6px] border border-[#dde5ef] bg-[#f8fafc] px-2.5 py-1 text-[#062f65]">
                              17:00
                            </span>
                          </div>
                        ) : (
                          <span className="text-[12px] text-[#536477]">Closed</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <p className="mt-5 text-[12px] font-medium text-[#536477]">Slots</p>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                    Appointment length
                    <input
                      type="number"
                      min={5}
                      value={apptLength}
                      onChange={(e) => setApptLength(Number(e.target.value) || 30)}
                      className="h-[36px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                    Start every
                    <input
                      type="number"
                      min={5}
                      value={startEvery}
                      onChange={(e) => setStartEvery(Number(e.target.value) || 30)}
                      className="h-[36px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                    Buffer between
                    <input
                      type="number"
                      min={0}
                      value={bufferBetween}
                      onChange={(e) => setBufferBetween(Number(e.target.value) || 0)}
                      className="h-[36px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                    Bookings per slot
                    <input
                      type="number"
                      min={1}
                      value={bookingsPerSlot}
                      onChange={(e) => setBookingsPerSlot(Number(e.target.value) || 1)}
                      className="h-[36px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                  </label>
                </div>
              </div>

              {/* Right Live Slot Preview */}
              <div className="rounded-[12px] border border-[#dde5ef] bg-[#f8fafc] p-4 lg:col-span-5">
                <p className="text-[12px] font-medium text-[#536477]">📅 Slots this produces</p>
                <div className="mt-3 flex flex-col gap-4">
                  {['Wed, Dec 2', 'Thu, Dec 3', 'Fri, Dec 4'].map((dateLabel) => (
                    <div key={dateLabel}>
                      <p className="text-[12px] font-semibold text-[#062f65]">{dateLabel}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {previewSlots.map((slot) => (
                          <span
                            key={slot}
                            className="rounded-[6px] border border-[#dde5ef] bg-white px-2 py-1 text-[11px] font-medium text-[#062f65]"
                          >
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] leading-[1.45] text-[#536477]">
                  Live availability in {timezone}, with existing bookings already taken out.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#dde5ef] pt-4">
              <button
                type="button"
                onClick={() => setShowNativeModal(false)}
                className="h-[36px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!calName.trim()) {
                    showToast('error', 'Please enter a calendar name.');
                    return;
                  }
                  setCalendars((prev) => [
                    ...prev,
                    {
                      id: `cal-${Date.now()}`,
                      name: calName.trim(),
                      subAccount: businessName,
                      availability: `${apptLength}m slots · ${timezone}`,
                    },
                  ]);
                  setShowNativeModal(false);
                  showToast('success', `Calendar "${calName.trim()}" created`);
                }}
                className="h-[36px] cursor-pointer rounded-[8px] bg-[#2563eb] px-4 text-[13px] font-medium text-white hover:bg-[#1d4ed8]"
              >
                Create calendar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
