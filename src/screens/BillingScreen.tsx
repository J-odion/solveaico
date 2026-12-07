import { useState } from 'react';
import imgBillingIcon from '../assets/icon-billing.svg';
import imgCheckIcon from '../assets/icon-check.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import { ActionButton } from '../components/ActionButton';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import type { RouteScreen } from '../types/app';

type BillingScreenProps = {
  onNavigate: (screen: RouteScreen) => void;
};

export function BillingScreen({ onNavigate }: BillingScreenProps) {
  const [tab, setTab] = useState<'overview' | 'rebilling' | 'activity'>('overview');
  const [hasCard, setHasCard] = useState(false);
  const [minutesLeft, setMinutesLeft] = useState(44);
  const [rebillingEnabled, setRebillingEnabled] = useState(false);
  const [markupRate, setMarkupRate] = useState('1.5x');

  return (
    <div className="pb-24" data-node-id="1:2801">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">Billing</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Your plan, minutes, and payment methods in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTab('overview')}
          aria-label="Refresh billing"
          className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white hover:bg-[#f0f4f9]"
        >
          <img alt="" className="size-[18px]" src={imgRefreshIcon} />
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-[20px] flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('overview')}
          className={`cursor-pointer rounded-[10px] px-[16px] py-[8px] text-[14px] ${
            tab === 'overview' ? 'bg-[#fff8e5] font-medium text-[#062f65]' : 'text-[#536477] hover:text-[#062f65]'
          }`}
        >
          Overview
        </button>
        <button
          type="button"
          onClick={() => setTab('rebilling')}
          className={`flex cursor-pointer items-center gap-1.5 rounded-[10px] px-[16px] py-[8px] text-[14px] ${
            tab === 'rebilling' ? 'bg-[#fff8e5] font-medium text-[#062f65]' : 'text-[#536477] hover:text-[#062f65]'
          }`}
        >
          <span>Rebilling</span>
          <span className="text-[12px] text-[#f9b300]">★</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('activity')}
          className={`cursor-pointer rounded-[10px] px-[16px] py-[8px] text-[14px] ${
            tab === 'activity' ? 'bg-[#fff8e5] font-medium text-[#062f65]' : 'text-[#536477] hover:text-[#062f65]'
          }`}
        >
          Activity
        </button>
      </div>

      {tab === 'rebilling' ? (
        <div className="mt-[24px] flex flex-col gap-[20px]">
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[24px]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold text-[#536477]">AGENCY REBILLING</p>
                <h2 className="mt-1 text-[20px] font-medium text-[#062f65]">Client minute markup</h2>
                <p className="mt-1 text-[13px] text-[#536477]">
                  Resell voice minutes to sub-accounts automatically with a configurable margin.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRebillingEnabled((v) => !v)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-medium ${
                  rebillingEnabled ? 'bg-[#062f65] text-white' : 'bg-[#f0f4f9] text-[#536477]'
                }`}
              >
                {rebillingEnabled ? 'Rebilling On' : 'Enable Rebilling'}
              </button>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#dde5ef] pt-5 sm:grid-cols-3">
              <div>
                <p className="text-[12px] text-[#536477]">Base wholesale rate</p>
                <p className="mt-1 text-[20px] font-medium text-[#062f65]">$0.370 / min</p>
              </div>
              <div>
                <p className="text-[12px] text-[#536477]">Markup multiplier</p>
                <div className="mt-1.5 flex gap-2">
                  {['1.25x', '1.5x', '2.0x'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMarkupRate(m)}
                      className={`cursor-pointer rounded-[8px] border px-3 py-1 text-[12px] font-medium ${
                        markupRate === m
                          ? 'border-[#062f65] bg-[#062f65] text-white'
                          : 'border-[#dde5ef] bg-white text-[#062f65]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[12px] text-[#536477]">Client billed rate</p>
                <p className="mt-1 text-[20px] font-medium text-[#26734c]">
                  {markupRate === '1.25x' ? '$0.463' : markupRate === '1.5x' ? '$0.555' : '$0.740'} / min
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : tab === 'activity' ? (
        <div className="mt-[24px] rounded-[12px] border border-[#dde5ef] bg-white p-[24px]">
          <p className="text-[12px] text-[#536477]">Billing activity</p>
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <img alt="" className="mt-0.5 size-[20px]" src={imgCheckIcon} />
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-[15px] font-medium text-[#062f65]">Bonus: 50 minutes at no charge</p>
                  <span className="rounded-full bg-[#fff8e5] px-2.5 py-0.5 text-[11px] font-medium text-[#aa6028]">
                    Bonus
                  </span>
                </div>
                <p className="text-[12px] text-[#536477]">50 min granted</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-medium text-[#26734c]">+50 min</p>
              <p className="text-[12px] text-[#536477]">Nov 18</p>
            </div>
          </div>
          {hasCard && (
            <div className="mt-4 flex items-start gap-3 border-t border-[#dde5ef] pt-4">
              <img alt="" className="mt-0.5 size-[20px]" src={imgCheckIcon} />
              <div>
                <p className="text-[15px] font-medium text-[#062f65]">Test card saved (•••• 4242)</p>
                <p className="text-[12px] text-[#536477]">Default workspace billing method</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-[24px] flex flex-col gap-[20px]">
          {/* Current plan */}
          <div className="flex flex-col justify-between gap-6 rounded-[12px] border border-[#dde5ef] bg-white p-[21px] xl:flex-row xl:items-center">
            <div className="flex items-start gap-4">
              <div className="size-[52px] shrink-0">
                <OrbitGraphic maskSize="39px 38px" maskPosition="-3.896px -6.346px" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#536477]">☆ PLAN</p>
                <div className="mt-1 flex items-center gap-3">
                  <span className="text-[25px] font-medium text-[#062f65]">Free</span>
                  <span className="rounded-[13px] bg-[#e8f4ed] px-[12px] py-[4px] text-[11px] font-medium text-[#26734c]">
                    Active
                  </span>
                </div>
                <p className="mt-1 text-[14px] text-[#536477]">$0 / month</p>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-[20px] font-medium text-[#062f65]">
                {hasCard ? 'Bronze pack ready' : 'You need to add a card first'}
              </p>
              <p className="mt-1 text-[14px] text-[#536477]">
                {hasCard
                  ? 'Your test card is saved. Top up minutes whenever you need.'
                  : 'Your Bronze pack is ready. Add your card to get started.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton
                label={hasCard ? 'Buy Bronze pack' : 'Add card and buy Bronze'}
                arrow="↗"
                variant="navy"
                onClick={() => {
                  setHasCard(true);
                  setMinutesLeft((m) => m + 50);
                }}
              />
              <ActionButton
                label="Upgrade for more"
                arrow="↗"
                variant="outline"
                onClick={() => onNavigate('fit-options')}
              />
            </div>
          </div>

          {/* Usage + Runway */}
          <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-12">
            <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[21px] lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold text-[#536477]">USAGE</p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <h2 className="text-[20px] font-medium text-[#062f65]">Rate buckets</h2>
                    <span className="text-[13px] text-[#536477]">{minutesLeft} min in one bucket</span>
                  </div>
                </div>
                <ActionButton
                  label="+ Buy more minutes"
                  arrow="↗"
                  variant="navy"
                  onClick={() => setMinutesLeft((m) => m + 50)}
                />
              </div>

              <div className="mt-[22px] flex items-start gap-5">
                <div className="flex h-[72px] w-[60px] shrink-0 items-center justify-center rounded-[12px] bg-[#fff8e5] text-[34px] text-[#aa6028]">
                  ◆
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-medium text-[#062f65] whitespace-pre-wrap">{'Bronze  ·  Bonus'}</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-[32px] font-medium text-[#062f65]">{minutesLeft}</span>
                    <span className="text-[15px] text-[#536477]">of {Math.max(50, minutesLeft)} min left</span>
                  </div>
                  <div className="mt-2 h-[7px] w-full overflow-hidden rounded-[12px] bg-[#dde5ef]">
                    <div
                      className="h-full rounded-[12px] bg-linear-to-r from-[#d97706] to-[#f9b300]"
                      style={{ width: `${Math.min(100, Math.round((minutesLeft / Math.max(50, minutesLeft)) * 100))}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[12px] text-[#536477]">Calls cost $0.370/min</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-[21px] lg:col-span-5">
              <p className="text-[11px] font-bold text-[#536477]">RUNWAY</p>
              <div className="py-8">
                <p className="text-[18px] font-medium text-[#062f65]">Not enough usage yet</p>
                <p className="mt-2 text-[13px] text-[#536477]">
                  Runway appears once calls start drawing minutes.
                </p>
              </div>
              <span />
            </div>
          </div>

          {/* Payment methods */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[21px]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-[16px] font-medium text-[#062f65]">Payment methods</h2>
              <ActionButton
                label="+ Add payment method"
                arrow="↗"
                variant="outline"
                onClick={() => setHasCard(true)}
              />
            </div>

            {hasCard ? (
              <div className="mt-6 flex items-center justify-between rounded-[10px] bg-[#f0f4f9] p-4">
                <div>
                  <p className="text-[15px] font-medium text-[#062f65]">Visa ending in 4242</p>
                  <p className="text-[12px] text-[#536477]">Test card · Expires 12/28</p>
                </div>
                <button
                  type="button"
                  onClick={() => setHasCard(false)}
                  className="cursor-pointer text-[13px] font-medium text-[#062f65] hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mt-6 flex flex-col items-start gap-3 py-4 sm:items-center sm:text-center">
                <img alt="" className="size-[34px]" src={imgBillingIcon} />
                <p className="text-[20px] font-medium text-[#062f65]">No saved cards</p>
                <p className="text-[14px] text-[#536477]">Add a card to buy your Bronze pack.</p>
                <ActionButton
                  label="+ Add your first card"
                  arrow="↗"
                  variant="outline"
                  onClick={() => setHasCard(true)}
                />
              </div>
            )}
          </div>

          {/* Recent activity */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-[21px]">
            <p className="text-[12px] text-[#536477]">Recent activity</p>
            <div className="mt-3 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <img alt="" className="mt-0.5 size-[20px]" src={imgCheckIcon} />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[15px] font-medium text-[#062f65]">Bonus: 50 minutes at no charge</p>
                    <span className="rounded-full bg-[#fff8e5] px-2.5 py-0.5 text-[11px] font-medium text-[#aa6028]">
                      Bonus
                    </span>
                  </div>
                  <p className="text-[12px] text-[#536477]">50 min granted</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-medium text-[#26734c]">+50 min</p>
                <p className="text-[12px] text-[#536477]">Nov 18</p>
              </div>
            </div>
            <div className="mt-4 flex justify-end border-t border-[#dde5ef] pt-3">
              <button
                type="button"
                onClick={() => setTab('activity')}
                className="cursor-pointer text-[12px] font-medium text-[#062f65] hover:underline"
              >
                View all ↗
              </button>
            </div>
          </div>
        </div>
      )}

      <AmaraLiveWidget />
    </div>
  );
}
