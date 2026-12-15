import { useMemo, useState } from 'react';
import imgCallsIcon from '../assets/icon-calls.svg';
import { ActionButton } from '../components/ActionButton';
import { ThemedSelect } from '../components/ThemedSelect';
import type { RouteScreen } from '../types/app';

type NumberTab = 'numbers' | 'verification';
type TrustTopic = 'caller-id' | 'a2p-10dlc' | 'international';

type CountryOption = {
  code: string;
  name: string;
  flag: string;
  dial: string;
  supportsTollFree: boolean;
  monthlyPrice: string;
  numbers: { number: string; region: string; kind: 'Local' | 'Toll-free' }[];
};

const COUNTRIES: CountryOption[] = [
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    dial: '+1',
    supportsTollFree: true,
    monthlyPrice: '$2.00',
    numbers: [
      { number: '+1 737 637 3631', region: 'Thorndale Thrall, TX', kind: 'Local' },
      { number: '+1 831 215 4782', region: 'US', kind: 'Local' },
      { number: '+1 572 220 4722', region: 'Oklahoma City, OK', kind: 'Local' },
      { number: '+1 980 350 1619', region: 'US', kind: 'Local' },
      { number: '+1 864 777 8566', region: 'Liberty, SC', kind: 'Local' },
      { number: '+1 540 698 5450', region: 'Shawsville, VA', kind: 'Local' },
      { number: '+1 501 403 0276', region: 'Benton, AR', kind: 'Local' },
      { number: '+1 888 850 1816', region: 'US Toll-free', kind: 'Toll-free' },
      { number: '+1 866 442 6113', region: 'US Toll-free', kind: 'Toll-free' },
    ],
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    dial: '+44',
    supportsTollFree: false,
    monthlyPrice: '$4.00',
    numbers: [
      { number: '+44 7723 572134', region: 'Mobile', kind: 'Local' },
      { number: '+44 7723 480542', region: 'Mobile', kind: 'Local' },
      { number: '+44 7455 745790', region: 'Mobile', kind: 'Local' },
      { number: '+44 7366 907722', region: 'Mobile', kind: 'Local' },
      { number: '+44 7449 753169', region: 'Mobile', kind: 'Local' },
      { number: '+44 7462 154691', region: 'Mobile', kind: 'Local' },
      { number: '+44 7488 880917', region: 'Mobile', kind: 'Local' },
    ],
  },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    dial: '+1',
    supportsTollFree: true,
    monthlyPrice: '$2.00',
    numbers: [
      { number: '+1 416 555 0148', region: 'Toronto, ON', kind: 'Local' },
      { number: '+1 604 555 0193', region: 'Vancouver, BC', kind: 'Local' },
      { number: '+1 800 555 0171', region: 'CA Toll-free', kind: 'Toll-free' },
    ],
  },
  {
    code: 'DZ',
    name: 'Algeria',
    flag: '🇩🇿',
    dial: '+213',
    supportsTollFree: false,
    monthlyPrice: '$6.00',
    numbers: [{ number: '+213 21 55 01 42', region: 'Algiers', kind: 'Local' }],
  },
  {
    code: 'AR',
    name: 'Argentina',
    flag: '🇦🇷',
    dial: '+54',
    supportsTollFree: false,
    monthlyPrice: '$5.00',
    numbers: [{ number: '+54 11 5550 1829', region: 'Buenos Aires', kind: 'Local' }],
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    dial: '+61',
    supportsTollFree: false,
    monthlyPrice: '$4.50',
    numbers: [{ number: '+61 2 8000 4120', region: 'Sydney, NSW', kind: 'Local' }],
  },
  {
    code: 'AT',
    name: 'Austria',
    flag: '🇦🇹',
    dial: '+43',
    supportsTollFree: false,
    monthlyPrice: '$5.00',
    numbers: [{ number: '+43 1 555 0194', region: 'Vienna', kind: 'Local' }],
  },
  {
    code: 'BB',
    name: 'Barbados',
    flag: '🇧🇧',
    dial: '+1',
    supportsTollFree: false,
    monthlyPrice: '$5.00',
    numbers: [{ number: '+1 246 555 0133', region: 'Bridgetown', kind: 'Local' }],
  },
  {
    code: 'CO',
    name: 'Colombia',
    flag: '🇨🇴',
    dial: '+57',
    supportsTollFree: false,
    monthlyPrice: '$5.00',
    numbers: [
      { number: '+57 601 555 0144', region: 'Bogotá, CO', kind: 'Local' },
      { number: '+57 604 555 0189', region: 'Medellín, CO', kind: 'Local' },
    ],
  },
];

export function PhoneNumbersScreen({ onNavigate }: { onNavigate: (screen: RouteScreen) => void }) {
  const [tab, setTab] = useState<NumberTab>('numbers');
  const [numbers, setNumbers] = useState<{ id: string; number: string; type: string; status: string }[]>([]);
  const [trustMenuOpen, setTrustMenuOpen] = useState(false);
  const [trustTopic, setTrustTopic] = useState<TrustTopic>('caller-id');

  // Modals
  const [showTwilioModal, setShowTwilioModal] = useState(false);
  const [showBuyModal, setShowBuyModal] = useState(false);

  // Twilio modal state
  const [twilioSid, setTwilioSid] = useState('');
  const [twilioMode, setTwilioMode] = useState<'api-key' | 'auth-token'>('api-key');
  const [twilioKeySid, setTwilioKeySid] = useState('');
  const [twilioSecret, setTwilioSecret] = useState('');

  // Buy modal state
  const [campaign, setCampaign] = useState('None, add it later');
  const [countryCode, setCountryCode] = useState('US');
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState('');
  const [numberKind, setNumberKind] = useState<'Local' | 'Toll-free'>('Local');
  const [areaQuery, setAreaQuery] = useState('');
  const [selectedNumber, setSelectedNumber] = useState('+1 737 637 3631');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3000);
  };

  const activeCountry = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.dial.toLowerCase().includes(q)
    );
  }, [countryQuery]);

  const availableNumbers = useMemo(() => {
    const q = areaQuery.trim().toLowerCase();
    return activeCountry.numbers.filter((n) => {
      if (activeCountry.supportsTollFree && n.kind !== numberKind) return false;
      if (!q) return true;
      return n.number.toLowerCase().includes(q) || n.region.toLowerCase().includes(q);
    });
  }, [activeCountry, areaQuery, numberKind]);

  const addNumber = (number: string, type: string) => {
    setNumbers((prev) => [
      ...prev,
      { id: `num-${Date.now()}`, number, type, status: 'Ready for Amara' },
    ]);
    setTab('numbers');
  };

  return (
    <div data-node-id="1:3722">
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

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
              GLOBAL TELEPHONY &amp; CALLER TRUST
            </span>
          </div>
          <h1 className="font-display mt-2.5 text-[30px] font-bold tracking-tight text-[#041e42] sm:text-[34px]">
            Phone Numbers
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Provision local, mobile, or toll-free lines and verify Caller ID reputation.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setTrustMenuOpen((prev) => !prev)}
              className="ai-glass-card flex h-[40px] cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-[#041e42] hover:border-[#2563eb]/40"
            >
              <span>🛡 Trust Center</span>
              <span className="text-[11px] text-[#5a708c]">▾</span>
            </button>

            {trustMenuOpen && (
              <div className="absolute right-0 top-[44px] z-30 w-[290px] rounded-[12px] border border-[#dde5ef] bg-white p-1.5 shadow-xl">
                {[
                  {
                    id: 'caller-id' as const,
                    title: 'Caller ID Reputation',
                    desc: 'Show your business name on calls',
                    icon: '🛡',
                  },
                  {
                    id: 'a2p-10dlc' as const,
                    title: 'A2P 10DLC Registration',
                    desc: 'Let your US numbers send texts',
                    icon: '💬',
                  },
                  {
                    id: 'international' as const,
                    title: 'International Compliance',
                    desc: 'Get numbers outside the US',
                    icon: '🌐',
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTrustTopic(item.id);
                      setTab('verification');
                      setTrustMenuOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-start gap-3 rounded-[8px] px-3 py-2.5 text-left hover:bg-[#f0f4f9]"
                  >
                    <span className="mt-0.5 text-[14px]">{item.icon}</span>
                    <div>
                      <p className="text-[13px] font-medium text-[#062f65]">{item.title}</p>
                      <p className="text-[11px] text-[#536477]">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <ActionButton
            label="Connect Twilio"
            variant="outline"
            onClick={() => setShowTwilioModal(true)}
          />
          <ActionButton
            label="+ Buy number"
            variant="navy"
            onClick={() => {
              setSelectedNumber(activeCountry.numbers[0]?.number ?? '');
              setShowBuyModal(true);
            }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex items-center gap-2">
        {[
          { id: 'numbers', label: 'Numbers' },
          { id: 'verification', label: 'Verification & Trust' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as NumberTab)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all ${
              tab === item.id
                ? 'bg-[#041e42] text-white shadow-xs'
                : 'ai-glass-card text-[#041e42] hover:border-[#2563eb]/40'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'numbers' && (
        <div className="mt-5">
          {numbers.length === 0 ? (
            <div className="ai-glass-card flex min-h-[230px] flex-col items-center justify-center rounded-[22px] p-8 text-center">
              <div className="flex size-[56px] items-center justify-center rounded-2xl bg-[#2563eb]/10">
                <img alt="" className="size-[24px]" src={imgCallsIcon} />
              </div>
              <h2 className="font-display mt-4 text-[18px] font-bold text-[#041e42]">No phone numbers yet</h2>
            </div>
          ) : (
            <div className="divide-y divide-[#dde5ef] rounded-[12px] border border-[#dde5ef] bg-white">
              {numbers.map((item) => (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <p className="text-[17px] font-medium text-[#062f65]">{item.number}</p>
                    <p className="mt-0.5 text-[12px] text-[#536477]">{item.type}</p>
                  </div>
                  <span className="rounded-full bg-[#e8f4ed] px-3 py-1 text-[12px] font-medium text-[#26734c]">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'verification' && (
        <div className="mt-[20px] grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              id: 'caller-id' as const,
              title: 'Caller ID Reputation',
              desc: 'Show your business name on outbound calls and prevent spam flags.',
              status: 'Ready to verify',
            },
            {
              id: 'a2p-10dlc' as const,
              title: 'A2P 10DLC Registration',
              desc: 'Register your US brand and campaign so your US numbers can send SMS.',
              status: 'Not started',
            },
            {
              id: 'international' as const,
              title: 'International Compliance',
              desc: 'Submit business address and identity bundles for numbers outside the US.',
              status: 'Optional',
            },
          ].map((card) => (
            <div
              key={card.id}
              className={`rounded-[12px] border bg-white p-5 ${
                trustTopic === card.id ? 'border-[#062f65]' : 'border-[#dde5ef]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[15px] font-semibold text-[#062f65]">{card.title}</h2>
                <span className="rounded-full bg-[#f0f4f9] px-2.5 py-0.5 text-[11px] font-medium text-[#536477]">
                  {card.status}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.45] text-[#536477]">{card.desc}</p>
              <button
                type="button"
                onClick={() => {
                  setTrustTopic(card.id);
                  showToast('success', `${card.title} verification check started`);
                }}
                className="mt-4 cursor-pointer text-[13px] font-medium text-[#062f65] hover:underline"
              >
                Start verification →
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Connect Twilio Split Modal */}
      {showTwilioModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowTwilioModal(false)}
        >
          <div
            className="grid w-full max-w-[780px] grid-cols-1 overflow-hidden rounded-[14px] border border-[#dde5ef] bg-white shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Guide Pane */}
            <div className="flex flex-col justify-between border-b border-[#dde5ef] bg-[#f8fafc] p-6 md:col-span-5 md:border-b-0 md:border-r">
              <div>
                <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-[#dde5ef]">
                  <div className="h-full w-1/3 rounded-full bg-[#062f65]" />
                </div>
                <h2 className="text-[16px] font-semibold text-[#062f65]">
                  Copy your Account SID and key
                </h2>
                <button
                  type="button"
                  onClick={() => showToast('success', 'Opening Twilio API keys guide')}
                  className="mt-1.5 cursor-pointer text-[12px] font-medium text-[#536477] hover:text-[#062f65]"
                >
                  Go to Twilio API keys ↗
                </button>

                <div className="mt-4 rounded-[10px] border border-[#dde5ef] bg-white p-4">
                  <p className="text-[11px] font-semibold text-[#536477]">Twilio Console</p>
                  <p className="mt-1 text-[14px] font-semibold text-[#062f65]">
                    Get started with Twilio
                  </p>
                  <p className="mt-1 text-[11px] leading-[1.4] text-[#536477]">
                    Navigate to Account → API keys &amp; tokens, create a Standard key, and copy your SID and secret.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard-guide')}
                  className="flex h-[36px] cursor-pointer items-center justify-between rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                >
                  <span>Full video</span>
                  <span>→</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard-guide')}
                  className="flex h-[36px] cursor-pointer items-center justify-between rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                >
                  <span>Docs</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Right Form Pane */}
            <form
              className="flex flex-col justify-between p-6 md:col-span-7"
              onSubmit={(e) => {
                e.preventDefault();
                if (!twilioSid.trim().startsWith('AC')) {
                  showToast('error', 'Account SID must start with AC.');
                  return;
                }
                addNumber('+1 (415) 555-0199', `Twilio (${twilioSid.trim()})`);
                setShowTwilioModal(false);
                showToast('success', 'Twilio account connected');
              }}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[16px] font-semibold text-[#062f65]">
                      Connect your Twilio account
                    </h2>
                    <p className="mt-1 text-[12px] text-[#536477]">
                      Use your Twilio numbers here. Twilio bills you for them.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Close Twilio modal"
                    onClick={() => setShowTwilioModal(false)}
                    className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9]"
                  >
                    ✕
                  </button>
                </div>

                <label className="mt-4 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                  Account SID
                  <input
                    type="text"
                    required
                    value={twilioSid}
                    onChange={(e) => setTwilioSid(e.target.value)}
                    placeholder="Starts with AC"
                    className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                  />
                </label>

                <div className="mt-4">
                  <p className="text-[12px] font-medium text-[#062f65]">Connect with</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTwilioMode('api-key')}
                      className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-medium ${
                        twilioMode === 'api-key'
                          ? 'bg-[#f0f4f9] text-[#062f65]'
                          : 'text-[#536477] hover:text-[#062f65]'
                      }`}
                    >
                      API key
                    </button>
                    <button
                      type="button"
                      onClick={() => setTwilioMode('auth-token')}
                      className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-medium ${
                        twilioMode === 'auth-token'
                          ? 'bg-[#f0f4f9] text-[#062f65]'
                          : 'text-[#536477] hover:text-[#062f65]'
                      }`}
                    >
                      Auth token
                    </button>
                  </div>
                </div>

                {twilioMode === 'api-key' ? (
                  <>
                    <label className="mt-4 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                      API key SID
                      <input
                        type="text"
                        required
                        value={twilioKeySid}
                        onChange={(e) => setTwilioKeySid(e.target.value)}
                        placeholder="Starts with SK"
                        className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                      />
                    </label>
                    <label className="mt-3.5 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                      API key secret
                      <input
                        type="password"
                        required
                        value={twilioSecret}
                        onChange={(e) => setTwilioSecret(e.target.value)}
                        className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                      />
                    </label>
                  </>
                ) : (
                  <label className="mt-4 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                    Auth token
                    <input
                      type="password"
                      required
                      value={twilioSecret}
                      onChange={(e) => setTwilioSecret(e.target.value)}
                      placeholder="32-character Auth token"
                      className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                  </label>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowTwilioModal(false)}
                  className="h-[36px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[36px] cursor-pointer rounded-[8px] bg-[#062f65] px-4 text-[13px] font-medium text-white hover:opacity-90"
                >
                  Connect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Buy a Number Modal */}
      {showBuyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowBuyModal(false)}
        >
          <div
            className="w-full max-w-[490px] rounded-[14px] border border-[#dde5ef] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-[18px] font-semibold text-[#062f65]">Buy a number</h2>
              <button
                type="button"
                aria-label="Close buy number"
                onClick={() => setShowBuyModal(false)}
                className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#062f65]">Campaign (optional)</span>
              <ThemedSelect
                ariaLabel="Campaign"
                value={campaign}
                options={['None, add it later', 'Website Enquiries', 'Discovery Calls']}
                onChange={setCampaign}
                className="w-full"
              />
            </div>

            {/* Searchable Country Picker */}
            <div className="relative mt-3.5 flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#062f65]">Country</span>
              <button
                type="button"
                onClick={() => setCountryDropdownOpen((prev) => !prev)}
                className="flex h-[38px] w-full cursor-pointer items-center justify-between rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65]"
              >
                <span>
                  {activeCountry.flag} {activeCountry.name}{' '}
                  <span className="text-[#536477]">{activeCountry.dial}</span>
                </span>
                <span className="text-[#536477]">▾</span>
              </button>

              {countryDropdownOpen && (
                <div className="absolute left-0 right-0 top-[64px] z-30 rounded-[10px] border border-[#dde5ef] bg-white p-2 shadow-xl">
                  <input
                    type="text"
                    value={countryQuery}
                    onChange={(e) => setCountryQuery(e.target.value)}
                    placeholder="Search countries or codes..."
                    className="mb-2 h-[34px] w-full rounded-[6px] border border-[#dde5ef] bg-[#f8fafc] px-2.5 text-[12px] outline-none focus:border-[#062f65]"
                  />
                  <div className="max-h-[200px] overflow-y-auto">
                    {filteredCountries.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCountryCode(c.code);
                          setNumberKind('Local');
                          setSelectedNumber(c.numbers[0]?.number ?? '');
                          setCountryDropdownOpen(false);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between rounded-[6px] px-2.5 py-2 text-left text-[13px] hover:bg-[#f0f4f9]"
                      >
                        <span>
                          {c.flag} {c.name}
                        </span>
                        <span className="text-[12px] text-[#536477]">
                          {c.dial} {c.code === countryCode ? '✓' : ''}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {activeCountry.supportsTollFree ? (
              <>
                <div className="mt-3.5 flex items-center gap-2">
                  {(['Local', 'Toll-free'] as const).map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => {
                        setNumberKind(kind);
                        const first = activeCountry.numbers.find((n) => n.kind === kind);
                        if (first) setSelectedNumber(first.number);
                      }}
                      className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-medium ${
                        numberKind === kind
                          ? 'bg-[#f0f4f9] text-[#062f65]'
                          : 'text-[#536477] hover:text-[#062f65]'
                      }`}
                    >
                      {kind}
                    </button>
                  ))}
                </div>

                <label className="mt-3.5 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                  Area code or city (optional)
                  <input
                    type="text"
                    value={areaQuery}
                    onChange={(e) => setAreaQuery(e.target.value)}
                    placeholder="e.g. 415 or Austin"
                    className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                  />
                </label>
              </>
            ) : (
              <div className="mt-3 text-[12px] leading-[1.5] text-[#536477]">
                <p>{activeCountry.name} numbers are mobile numbers, with no area code.</p>
                <p className="mt-1">
                  Business in another country?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setShowBuyModal(false);
                      setShowTwilioModal(true);
                    }}
                    className="cursor-pointer font-medium text-[#062f65] underline"
                  >
                    Import a number you already have
                  </button>
                  .
                </p>
              </div>
            )}

            <div className="mt-4">
              <p className="text-[12px] font-medium text-[#062f65]">Available numbers (pick one)</p>
              <div className="mt-2 max-h-[195px] divide-y divide-[#dde5ef] overflow-y-auto rounded-[10px] border border-[#dde5ef]">
                {availableNumbers.map((item) => {
                  const isSelected = selectedNumber === item.number;
                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => setSelectedNumber(item.number)}
                      className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left text-[13px] ${
                        isSelected ? 'bg-[#f0f4f9] font-medium text-[#062f65]' : 'bg-white text-[#062f65] hover:bg-[#f8fafc]'
                      }`}
                    >
                      <span>{item.number}</span>
                      <span className="text-[12px] text-[#536477]">
                        {item.region} {isSelected ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3.5 rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] p-3 text-[12px]">
              <p className="font-medium text-[#dc2626]">Add a card to your agency account first.</p>
              <p className="mt-1 text-[#536477]">
                {activeCountry.monthlyPrice} a month. Paid credit in your agency wallet: $16.16
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-[12px] text-[#536477]">Charged to your balance</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowBuyModal(false)}
                  className="h-[36px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!selectedNumber) {
                      showToast('error', 'Select a phone number first.');
                      return;
                    }
                    addNumber(selectedNumber, `${activeCountry.name} (${numberKind})`);
                    setShowBuyModal(false);
                    showToast('success', `Purchased ${selectedNumber}`);
                  }}
                  className="h-[36px] cursor-pointer rounded-[8px] bg-[#2563eb] px-4 text-[13px] font-medium text-white hover:bg-[#1d4ed8]"
                >
                  Buy {selectedNumber}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
