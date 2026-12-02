import { useState } from 'react';
import { ThemedSelect } from '../components/ThemedSelect';

type SettingsNotificationsPageProps = {
  onSaved: (msg: string) => void;
  onFailed: (msg: string) => void;
  onContactSupport: () => void;
};

type ToggleRow = {
  id: string;
  title: string;
  desc: string;
  defaultOn?: boolean;
};

const CALL_OUTCOME_ITEMS: ToggleRow[] = [
  { id: 'live-transferred', title: 'Live transferred', desc: 'A call was handed to a human and connected.', defaultOn: true },
  { id: 'transfer-failed', title: 'Transfer failed', desc: 'A live transfer was attempted and did not connect.', defaultOn: true },
  { id: 'human-needed', title: 'Human needed', desc: 'The agent could not handle the call and asked for a person.', defaultOn: true },
  { id: 'callback-scheduled', title: 'Callback scheduled', desc: 'The lead asked to be called back at a specific time.', defaultOn: true },
  { id: 'opted-out', title: 'Opted out', desc: 'The lead asked not to be contacted again.', defaultOn: false },
  { id: 'appt-booked', title: 'Appointment booked / confirmed', desc: 'A booking was made or confirmed on the call.', defaultOn: true },
  { id: 'appt-rescheduled', title: 'Appointment rescheduled', desc: 'An existing booking was moved.', defaultOn: false },
  { id: 'appt-cancelled', title: 'Appointment cancelled', desc: 'A booking was cancelled.', defaultOn: false },
  { id: 'appt-failed', title: 'Appointment booking failed', desc: 'The agent tried to book and the calendar refused it.', defaultOn: true },
];

const INITIAL_CRM_TAGS: { name: string; enabled: boolean }[] = [
  { name: 'hot_lead', enabled: true },
  { name: 'appointment_set', enabled: true },
  { name: 'callback_requested', enabled: true },
  { name: 'qualified', enabled: true },
  { name: 'vip', enabled: true },
  { name: 'voicemail', enabled: false },
  { name: 'no_answer', enabled: false },
  { name: 'wrong_number', enabled: false },
  { name: 'do_not_call', enabled: false },
  { name: 'follow_up_later', enabled: false },
  { name: 'price_objection', enabled: false },
  { name: 'competitor', enabled: false },
  { name: 'existing_customer', enabled: false },
  { name: 'spanish_speaker', enabled: false },
  { name: 'reschedule_needed', enabled: false },
  { name: 'nurture', enabled: false },
];

const BILLING_GROUPS: { heading: string; sub: string; items: ToggleRow[] }[] = [
  {
    heading: 'Payments',
    sub: 'A card was charged, or a charge failed.',
    items: [
      { id: 'payment-succeeded', title: 'Payment succeeded.', desc: 'An agency card was charged and the credit landed.', defaultOn: true },
      { id: 'payment-failed', title: 'Payment failed.', desc: 'An agency card charge was declined or could not be completed.', defaultOn: true },
      { id: 'project-card-charged', title: 'Project card charged.', desc: "A project's own card was charged to top up its wallet.", defaultOn: false },
      { id: 'subscription-renewed', title: 'Subscription renewed.', desc: 'The monthly platform subscription was charged.', defaultOn: true },
      { id: 'subscription-changed', title: 'Subscription plan changed.', desc: 'The platform plan moved up or down. An upgrade is charged immediately.', defaultOn: true },
    ],
  },
  {
    heading: 'Auto-recharge',
    sub: 'Auto-recharge ran, paused, or a wallet was suspended.',
    items: [
      { id: 'auto-recharge-ran', title: 'Auto-recharge ran.', desc: 'The balance hit the threshold and the agency card was charged.', defaultOn: true },
      { id: 'auto-recharge-paused', title: 'Auto-recharge paused.', desc: 'Auto-recharge switched itself off after a payment failure.', defaultOn: true },
      { id: 'wallet-suspended', title: 'Wallet suspended.', desc: 'A wallet was moved to SUSPENDED and will not refill until cleared.', defaultOn: true },
    ],
  },
  {
    heading: 'Balance',
    sub: 'A wallet is running low.',
    items: [
      { id: 'low-balance', title: 'Low balance.', desc: 'Agency balance fell below the low-balance threshold.', defaultOn: true },
    ],
  },
  {
    heading: 'Requests',
    sub: 'Someone asked to buy minutes, or a request was turned down.',
    items: [
      { id: 'plan-purchase-requested', title: 'Plan purchase requested.', desc: 'An agency asked to buy a plan and is waiting on approval.', defaultOn: true },
      { id: 'project-topup-requested', title: 'Project top-up requested.', desc: 'A project asked for more minutes and is waiting on approval.', defaultOn: true },
      { id: 'request-rejected', title: 'Request rejected.', desc: 'A pending plan or top-up request was turned down.', defaultOn: true },
    ],
  },
];

function Switch({
  checked,
  disabled,
  onClick,
  ariaLabel,
}: {
  checked: boolean;
  disabled?: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors ${
        disabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
      } ${checked ? 'bg-[#062f65]' : 'bg-[#dde5ef]'}`}
    >
      <span
        className={`inline-block size-[16px] rounded-full bg-white transition-transform ${
          checked ? 'translate-x-[20px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
  );
}

export function SettingsNotificationsPage({
  onSaved,
  onFailed,
  onContactSupport,
}: SettingsNotificationsPageProps) {
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of CALL_OUTCOME_ITEMS) initial[item.id] = Boolean(item.defaultOn);
    for (const group of BILLING_GROUPS) {
      for (const item of group.items) initial[item.id] = Boolean(item.defaultOn);
    }
    return initial;
  });

  const [tagScope, setTagScope] = useState('All sub-accounts');
  const [everyOtherTag, setEveryOtherTag] = useState(false);
  const [crmTags, setCrmTags] = useState(INITIAL_CRM_TAGS);
  const [newTagName, setNewTagName] = useState('');

  const onCount = crmTags.filter((t) => t.enabled).length;
  const offCount = crmTags.length - onCount;

  const flipToggle = (id: string, label: string) => {
    setToggles((prev) => {
      const next = !prev[id];
      onSaved(`${label} notifications turned ${next ? 'on' : 'off'}`);
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="max-w-[820px] pb-20" data-node-id="1:6373">
      <h1 className="text-[30px] font-medium text-[#062f65]">Notifications</h1>
      <p className="mt-1 text-[14px] leading-[1.5] text-[#536477]">
        Choose which alerts you want and where they arrive. Your team gets told when a call needs attention, an appointment is booked, or money moves.
      </p>

      {/* Slack workspace */}
      <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
        <h2 className="text-[16px] font-semibold text-[#062f65]">Slack workspace</h2>
        <p className="mt-1 text-[13px] text-[#536477]">
          Connect your own Slack to get these alerts in your workspace.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#dde5ef] bg-[#f8fafc] px-4 py-3 text-[13px] text-[#536477]">
          <span>Slack connections aren&apos;t ready here yet.</span>
          <button
            type="button"
            onClick={onContactSupport}
            className="cursor-pointer font-medium text-[#062f65] underline"
          >
            Contact support
          </button>
        </div>
      </div>

      {/* Call outcomes */}
      <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
        <h2 className="text-[16px] font-semibold text-[#062f65]">Call outcomes</h2>
        <p className="mt-1 text-[13px] text-[#536477]">What happened on a call, and what came of it.</p>
        <div className="mt-4 divide-y divide-[#dde5ef] border-t border-[#dde5ef]">
          {CALL_OUTCOME_ITEMS.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="text-[14px] font-medium text-[#062f65]">{item.title}</p>
                <p className="mt-0.5 text-[13px] text-[#536477]">{item.desc}</p>
              </div>
              <Switch
                checked={Boolean(toggles[item.id])}
                ariaLabel={item.title}
                onClick={() => flipToggle(item.id, item.title)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tag applied */}
      <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
        <h2 className="text-[16px] font-semibold text-[#062f65]">Tag applied</h2>
        <p className="mt-1 text-[13px] text-[#536477]">
          Posted to Slack when the AI adds a tag to a lead in your CRM. Switch a tag on to get it, off to stop it.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#dde5ef] pt-4">
          <div>
            <p className="text-[14px] font-medium text-[#062f65]">Applies to</p>
            <p className="mt-0.5 text-[12px] text-[#536477]">
              Choose for every sub-account at once, or change one sub-account only.
            </p>
          </div>
          <ThemedSelect
            ariaLabel="Applies to sub-account"
            value={tagScope}
            options={['All sub-accounts', 'Main Workspace', 'Northstar Studio', 'Inbound Desk']}
            onChange={(val) => {
              setTagScope(val);
              onSaved(`Tag alert scope updated to ${val}`);
            }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#dde5ef] pt-4">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 text-[14px] font-bold text-[#062f65]">*</span>
            <div>
              <p className="text-[14px] font-medium text-[#062f65]">Every other tag</p>
              <p className="mt-0.5 text-[12px] text-[#536477]">Any tag not in the list below.</p>
            </div>
          </div>
          <Switch
            checked={everyOtherTag}
            ariaLabel="Every other tag"
            onClick={() => {
              setEveryOtherTag((prev) => {
                const next = !prev;
                onSaved(`Every other tag alerts turned ${next ? 'on' : 'off'}`);
                return next;
              });
            }}
          />
        </div>

        <div className="mt-5 border-t border-[#dde5ef] pt-4">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-medium text-[#062f65]">Tags</p>
            <span className="text-[12px] text-[#536477]">
              {crmTags.length} tags · {onCount} on, {offCount} off
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {crmTags.map((tag) => (
              <button
                key={tag.name}
                type="button"
                onClick={() => {
                  setCrmTags((prev) =>
                    prev.map((t) => (t.name === tag.name ? { ...t, enabled: !t.enabled } : t))
                  );
                  onSaved(`Tag "${tag.name}" turned ${tag.enabled ? 'off' : 'on'}`);
                }}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  tag.enabled
                    ? 'border-[#062f65] bg-[#062f65] text-white'
                    : 'border-[#dde5ef] bg-[#f8fafc] text-[#536477] hover:border-[#062f65]/40'
                }`}
              >
                {tag.enabled ? '✓ ' : ''}
                {tag.name}
              </button>
            ))}
          </div>

          <form
            className="mt-5 border-t border-[#dde5ef] pt-4"
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = newTagName.trim();
              if (!trimmed) {
                onFailed('Please enter a tag name before adding.');
                return;
              }
              if (crmTags.some((t) => t.name.toLowerCase() === trimmed.toLowerCase())) {
                onFailed(`Tag "${trimmed}" already exists.`);
                return;
              }
              setCrmTags((prev) => [{ name: trimmed, enabled: true }, ...prev]);
              setNewTagName('');
              onSaved(`Added CRM tag "${trimmed}"`);
            }}
          >
            <p className="text-[14px] font-medium text-[#062f65]">Add a tag</p>
            <p className="mt-0.5 text-[12px] text-[#536477]">Type it as it appears in your CRM.</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <input
                type="text"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="Tag name"
                className="h-[38px] flex-1 rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65]"
              />
              <button
                type="submit"
                className="h-[38px] cursor-pointer rounded-[8px] bg-[#062f65] px-4 text-[13px] font-medium text-white hover:opacity-90"
              >
                Add tag
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Billing */}
      <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
        <h2 className="text-[16px] font-semibold text-[#062f65]">Billing</h2>

        <div className="mt-4 flex flex-col gap-6">
          {BILLING_GROUPS.map((group) => (
            <div key={group.heading} className="border-t border-[#dde5ef] pt-5">
              <h3 className="text-[14px] font-semibold text-[#062f65]">{group.heading}</h3>
              <p className="mt-0.5 text-[12px] text-[#536477]">{group.sub}</p>
              <div className="mt-3 divide-y divide-[#dde5ef]">
                {group.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 py-3.5">
                    <div>
                      <p className="text-[14px] font-medium text-[#062f65]">{item.title}</p>
                      <p className="mt-0.5 text-[13px] text-[#536477]">{item.desc}</p>
                    </div>
                    <Switch
                      checked={Boolean(toggles[item.id])}
                      ariaLabel={item.title}
                      onClick={() => flipToggle(item.id, item.title)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Payment integrity (Always on) */}
          <div className="border-t border-[#dde5ef] pt-5">
            <div className="flex items-center gap-2.5">
              <h3 className="text-[14px] font-semibold text-[#062f65]">Payment integrity</h3>
              <span className="rounded-full bg-[#e8f4ed] px-2.5 py-0.5 text-[11px] font-medium text-[#26734c]">
                Always on
              </span>
            </div>
            <p className="mt-0.5 text-[12px] text-[#536477]">A charge and its credit disagree. Always on.</p>
            <div className="mt-3 flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="text-[14px] font-medium text-[#062f65]">Authorization lost before capture.</p>
                <p className="mt-0.5 text-[13px] text-[#536477]">
                  An approved payment could not be captured because the hold was gone.
                </p>
              </div>
              <Switch
                checked={true}
                disabled
                ariaLabel="Authorization lost before capture"
                onClick={() => onFailed('Payment integrity alerts are always on and cannot be turned off.')}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
