import { useState } from 'react';
import imgBillingIcon from '../assets/icon-billing.svg';
import imgCheckIcon from '../assets/icon-check.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import { ActionButton } from '../components/ActionButton';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { OrbitGraphic } from '../components/OrbitGraphic';
import type { RouteScreen } from '../types/app';

type BillingScreenProps = {
  onNavigate: (screen: RouteScreen) => void;
};

type CurrencyCode = 'USD' | 'NGN';
const NGN_PER_USD = 1580;

export function BillingScreen({ onNavigate }: BillingScreenProps) {
  const [tab, setTab] = useState<'overview' | 'rebilling' | 'activity'>('overview');
  const [currency, setCurrency] = useState<CurrencyCode>('NGN');
  const [hasCard, setHasCard] = useState(false);
  const [minutesLeft, setMinutesLeft] = useState(44);
  const [rebillingEnabled, setRebillingEnabled] = useState(false);
  const [markupRate, setMarkupRate] = useState('1.5x');

  const fmtRate = (usd: number) =>
    currency === 'NGN' ? `₦${Math.round(usd * NGN_PER_USD).toLocaleString()}` : `$${usd.toFixed(3)}`;

  const fmtMoney = (usd: number) =>
    currency === 'NGN' ? `₦${Math.round(usd * NGN_PER_USD).toLocaleString()}` : `$${usd}`;

  const billedUsd = markupRate === '1.25x' ? 0.463 : markupRate === '1.5x' ? 0.555 : 0.74;

  return (
    <div className="pb-24" data-node-id="1:2801">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
              FLEXIBLE USAGE · PAY AS AMARA WORKS
            </span>
          </div>
          <h1 className="font-display mt-2.5 text-[30px] font-bold tracking-tight text-[#041e42] sm:text-[34px]">
            Billing &amp; Minutes
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Your plan, voice minutes, agency rebilling, and payment methods in one place.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* USD / NGN Currency Toggle */}
          <div className="ai-glass-card inline-flex items-center rounded-full p-1">
            {(['NGN', 'USD'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11.5px] font-bold transition-all ${
                  currency === code ? 'bg-[#041e42] text-white shadow-xs' : 'text-[#4b5e76] hover:text-[#041e42]'
                }`}
              >
                {code === 'NGN' ? '₦ NGN' : '$ USD'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setTab('overview')}
            aria-label="Refresh billing"
            className="ai-glass-card flex size-[38px] cursor-pointer items-center justify-center rounded-[12px] hover:border-[#2563eb]/40"
          >
            <img alt="" className="size-[16px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'rebilling', label: 'Rebilling ★' },
          { id: 'activity', label: 'Activity' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as 'overview' | 'rebilling' | 'activity')}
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

      {tab === 'rebilling' ? (
        <div className="mt-6 flex flex-col gap-5">
          <div className="ai-glass-card rounded-[22px] p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2563eb]">
                  AGENCY REBILLING
                </p>
                <h2 className="font-display mt-1 text-[22px] font-bold text-[#041e42]">Client minute markup</h2>
                <p className="mt-1 text-[13.5px] text-[#4b5e76]">
                  Resell voice minutes to client sub-accounts automatically with a configurable margin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRebillingEnabled((v) => !v)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all ${
                  rebillingEnabled
                    ? 'bg-emerald-600 text-white'
                    : 'border border-[#dbe4f0] bg-white/80 text-[#041e42]'
                }`}
              >
                {rebillingEnabled ? '● Rebilling Enabled' : 'Enable Rebilling'}
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#dbe4f0]/80 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-[12px] text-[#5a708c]">Base wholesale rate</p>
                <p className="font-display mt-1 text-[22px] font-bold text-[#041e42]">{fmtRate(0.37)} / min</p>
              </div>
              <div>
                <p className="text-[12px] text-[#5a708c]">Markup multiplier</p>
                <div className="mt-2 flex gap-2">
                  {['1.25x', '1.5x', '2.0x'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMarkupRate(m)}
                      className={`cursor-pointer rounded-[10px] border px-3 py-1 font-mono text-[12px] font-bold transition-all ${
                        markupRate === m
                          ? 'border-[#041e42] bg-[#041e42] text-white'
                          : 'border-[#dbe4f0] bg-white/80 text-[#041e42]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[12px] text-[#5a708c]">Client billed rate</p>
                <p className="font-display mt-1 text-[22px] font-bold text-emerald-600">
                  {fmtRate(billedUsd)} / min
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : tab === 'activity' ? (
        <div className="ai-glass-card mt-6 rounded-[22px] p-6">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5a708c]">BILLING ACTIVITY</p>
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <img alt="" className="mt-0.5 size-[20px]" src={imgCheckIcon} />
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-[15px] font-semibold text-[#041e42]">Bonus: 50 minutes at no charge</p>
                  <span className="rounded-full bg-[#2563eb]/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#1d4ed8]">
                    Bonus
                  </span>
                </div>
                <p className="text-[12.5px] text-[#5a708c]">50 min granted on workspace activation</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-[13px] font-bold text-emerald-600">+50 min</p>
              <p className="font-mono text-[11.5px] text-[#5a708c]">Nov 18</p>
            </div>
          </div>
          {hasCard && (
            <div className="mt-4 flex items-start gap-3 border-t border-[#dbe4f0]/80 pt-4">
              <img alt="" className="mt-0.5 size-[20px]" src={imgCheckIcon} />
              <div>
                <p className="text-[15px] font-semibold text-[#041e42]">Payment card saved (•••• 4242)</p>
                <p className="text-[12.5px] text-[#5a708c]">Default workspace billing method</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-5">
          {/* Current plan hero */}
          <div className="ai-obsidian-panel flex flex-col justify-between gap-6 rounded-[24px] p-6 text-white xl:flex-row xl:items-center">
            <div className="flex items-start gap-4">
              <div className="size-[56px] shrink-0">
                <OrbitGraphic state="listening" />
              </div>
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
                  ACTIVE PLAN
                </p>
                <div className="mt-1 flex items-center gap-3">
                  <span className="font-display text-[26px] font-bold">Free Preview</span>
                  <span className="rounded-full bg-emerald-500/20 px-3 py-0.5 font-mono text-[10.5px] font-bold text-emerald-300">
                    Active
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] text-white/75">{fmtMoney(0)} / month · Usage-billed</p>
              </div>
            </div>

            <div className="flex-1">
              <p className="font-display text-[19px] font-bold">
                {hasCard ? 'Bronze minute pack ready' : 'Add a card to unlock top-ups'}
              </p>
              <p className="mt-1 text-[13.5px] text-white/75">
                {hasCard
                  ? 'Your card is saved. Top up voice minutes anytime in NGN or USD.'
                  : 'Your 50 bonus minutes are live. Add a card whenever you want to scale.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton
                label={hasCard ? 'Buy +50 minutes' : 'Add card & buy Bronze'}
                arrow="↗"
                variant="navy"
                className="!bg-[#2563eb] !text-white"
                onClick={() => {
                  setHasCard(true);
                  setMinutesLeft((m) => m + 50);
                }}
              />
              <ActionButton
                label="Compare plans"
                arrow="→"
                variant="outline"
                className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
                onClick={() => onNavigate('fit-options')}
              />
            </div>
          </div>

          {/* Usage + Runway */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="ai-glass-card rounded-[22px] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2563eb]">USAGE</p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <h2 className="font-display text-[20px] font-bold text-[#041e42]">Voice minute bucket</h2>
                    <span className="font-mono text-[12px] text-[#5a708c]">{minutesLeft} min remaining</span>
                  </div>
                </div>
                <ActionButton
                  label="+ Top up 50 min"
                  arrow="↗"
                  variant="navy"
                  onClick={() => setMinutesLeft((m) => m + 50)}
                />
              </div>

              <div className="mt-6 flex items-start gap-5">
                <div className="flex h-[70px] w-[62px] shrink-0 items-center justify-center rounded-[16px] bg-[#2563eb]/12 text-[30px] text-[#2563eb]">
                  ◆
                </div>
                <div className="flex-1">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">
                    BRONZE · BONUS PACK
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-[34px] font-bold text-[#041e42]">{minutesLeft}</span>
                    <span className="text-[14px] text-[#5a708c]">of {Math.max(50, minutesLeft)} min left</span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#dbe4f0]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#041e42] to-[#2563eb]"
                      style={{ width: `${Math.min(100, Math.round((minutesLeft / Math.max(50, minutesLeft)) * 100))}%` }}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[12px] text-[#5a708c]">
                    Standard voice rate: {fmtRate(0.37)}/min
                  </p>
                </div>
              </div>
            </div>

            <div className="ai-glass-card flex flex-col justify-between rounded-[22px] p-6 lg:col-span-5">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5a708c]">
                ESTIMATED RUNWAY
              </p>
              <div className="py-6">
                <p className="font-display text-[22px] font-bold text-[#041e42]">~14 days at current pace</p>
                <p className="mt-2 text-[13.5px] leading-[1.5] text-[#4b5e76]">
                  Auto-refill alerts trigger when your balance dips below 10 minutes so Amara never drops a call.
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold text-emerald-600">● Auto-alert active</span>
            </div>
          </div>

          {/* Payment methods */}
          <div className="ai-glass-card rounded-[22px] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-[17px] font-bold text-[#041e42]">Payment methods</h2>
              <ActionButton
                label="+ Add payment method"
                arrow="↗"
                variant="outline"
                onClick={() => setHasCard(true)}
              />
            </div>

            {hasCard ? (
              <div className="mt-5 flex items-center justify-between rounded-[14px] border border-[#dbe4f0] bg-white/80 p-4">
                <div>
                  <p className="text-[15px] font-semibold text-[#041e42]">Visa ending in 4242</p>
                  <p className="font-mono text-[12px] text-[#5a708c]">Default · Expires 12/28</p>
                </div>
                <button
                  type="button"
                  onClick={() => setHasCard(false)}
                  className="cursor-pointer text-[13px] font-semibold text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mt-5 flex flex-col items-start gap-3 py-4 sm:items-center sm:text-center">
                <img alt="" className="size-[32px] opacity-75" src={imgBillingIcon} />
                <p className="font-display text-[19px] font-bold text-[#041e42]">No saved cards yet</p>
                <p className="text-[13.5px] text-[#4b5e76]">
                  Supports Nigerian Naira cards, Paystack/Flutterwave rails, and international Visa/Mastercard.
                </p>
                <ActionButton
                  label="+ Add your first card"
                  arrow="↗"
                  variant="outline"
                  onClick={() => setHasCard(true)}
                />
              </div>
            )}
          </div>
        </div>
      )}

      <AmaraLiveWidget />
    </div>
  );
}
