import { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';

type BatchContact = {
  id: string;
  name: string;
  phone: string;
  category: string;
};

type CampaignRun = {
  id: string;
  name: string;
  contactsCount: number;
  scheduleSlot: string;
  reminderChannel: string;
  status: 'Scheduled' | 'Running';
};

const MAX_BATCH_CONTACTS = 300;

const SAMPLE_CONTACTS: BatchContact[] = [
  { id: 'c-1', name: 'Tunde Bakare', phone: '+234 809 555 0142', category: 'Inbound Lead' },
  { id: 'c-2', name: 'Kemi Adeyemi', phone: '+234 803 555 0118', category: 'VIP Client' },
  { id: 'c-3', name: 'Zainab Bello', phone: '+44 7700 900412', category: 'Renewal' },
  { id: 'c-4', name: 'David Okafor', phone: '+234 805 555 0190', category: 'Prospect' },
  { id: 'c-5', name: 'Chidi Nwosu', phone: '+234 812 555 0164', category: 'Inbound Lead' },
];

export function CallSequencesScreen() {
  const [sequenceName, setSequenceName] = useState('Discovery Call + Reminder Sequence');
  const [voiceAgent, setVoiceAgent] = useState('Amara · Nigerian English');
  const [callScript, setCallScript] = useState(
    'Hi {{first_name}}, this is Amara from Northstar Studio following up on your consultation request. Is now a good time to lock in your slot?'
  );
  const [runSimultaneously, setRunSimultaneously] = useState(true);

  const [reminderChannel, setReminderChannel] = useState('WhatsApp + SMS');
  const [reminderScript, setReminderScript] = useState(
    'Hi {{first_name}}, quick reminder from Northstar Studio about your upcoming session. Reply 1 to confirm or 2 to reschedule.'
  );
  const [scheduleWindow, setScheduleWindow] = useState('15 mins after call');
  const [customTimeSlot, setCustomTimeSlot] = useState('09:00 – 17:00 WAT');

  const [batchContacts, setBatchContacts] = useState<BatchContact[]>(SAMPLE_CONTACTS.slice(0, 3));
  const [bulkInput, setBulkInput] = useState('');
  const [campaigns, setCampaigns] = useState<CampaignRun[]>([]);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((c) => (c?.message === message ? null : c));
    }, 3200);
  };

  const toggleSampleContact = (contact: BatchContact) => {
    const exists = batchContacts.some((c) => c.id === contact.id);
    if (exists) {
      setBatchContacts((prev) => prev.filter((c) => c.id !== contact.id));
      return;
    }
    if (batchContacts.length >= MAX_BATCH_CONTACTS) {
      showToast('error', `Maximum batch capacity of ${MAX_BATCH_CONTACTS} contacts reached.`);
      return;
    }
    setBatchContacts((prev) => [...prev, contact]);
  };

  const addBulkContacts = () => {
    const lines = bulkInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) {
      showToast('error', 'Paste at least one contact (Name, Phone) to add.');
      return;
    }
    const availableSlots = MAX_BATCH_CONTACTS - batchContacts.length;
    if (availableSlots <= 0) {
      showToast('error', `Batch capacity is full (${MAX_BATCH_CONTACTS} contacts max).`);
      return;
    }
    const toAdd = lines.slice(0, availableSlots).map((line, i) => {
      const [namePart, phonePart] = line.split(',').map((s) => s.trim());
      return {
        id: `bulk-${Date.now()}-${i}`,
        name: namePart || `Lead ${batchContacts.length + i + 1}`,
        phone: phonePart || '+234 800 555 0100',
        category: 'Batch Import',
      };
    });
    setBatchContacts((prev) => [...prev, ...toAdd]);
    setBulkInput('');
    if (lines.length > availableSlots) {
      showToast(
        'error',
        `Added ${toAdd.length} contacts. ${lines.length - availableSlots} skipped (300 max capacity).`
      );
    } else {
      showToast('success', `Added ${toAdd.length} contacts to batch campaign.`);
    }
  };

  const launchCampaign = () => {
    if (!sequenceName.trim()) {
      showToast('error', 'Enter a sequence or campaign name.');
      return;
    }
    if (batchContacts.length === 0) {
      showToast('error', 'Add at least 1 contact to launch a batch call campaign.');
      return;
    }
    setCampaigns((prev) => [
      {
        id: `camp-${Date.now()}`,
        name: sequenceName.trim(),
        contactsCount: batchContacts.length,
        scheduleSlot: `${scheduleWindow} (${customTimeSlot})`,
        reminderChannel,
        status: 'Running',
      },
      ...prev,
    ]);
    showToast('success', `Batch campaign launched for ${batchContacts.length} contacts.`);
  };

  return (
    <div className="pb-24" data-node-id="call-sequences">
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

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">
            Call Sequences &amp; Batch Campaigns
          </h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Run simultaneous call + reminder sequences per client and launch batch campaigns up to 300 contacts.
          </p>
        </div>
        <ActionButton label="Launch batch campaign" arrow="↗" variant="navy" onClick={launchCampaign} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Sequence Builder */}
        <div className="flex flex-col gap-5 xl:col-span-7">
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-medium text-[#062f65]">1. Sequence Actions</h2>
              <button
                type="button"
                onClick={() => setRunSimultaneously((v) => !v)}
                className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium ${
                  runSimultaneously ? 'bg-[#062f65] text-white' : 'bg-[#f0f4f9] text-[#536477]'
                }`}
              >
                {runSimultaneously ? 'Simultaneous + Chained: ON' : 'Sequential only'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                Campaign / Sequence name
                <input
                  type="text"
                  value={sequenceName}
                  onChange={(e) => setSequenceName(e.target.value)}
                  className="h-[38px] rounded-[8px] border border-[#dde5ef] px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-[#062f65]">Voice agent</span>
                <ThemedSelect
                  ariaLabel="Voice agent"
                  value={voiceAgent}
                  options={['Amara · Nigerian English', 'Adaeze · Igbo', 'Tunde · Yoruba', 'Chidi · Pidgin']}
                  onChange={setVoiceAgent}
                  className="w-full"
                />
              </div>
            </div>

            {/* Step 1: Call */}
            <div className="mt-5 rounded-[10px] border border-[#dde5ef] bg-[#f8fafc] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#062f65]">STEP 01 · VOICE CALL</span>
                <span className="rounded-full bg-[#e8f4ed] px-2.5 py-0.5 text-[11px] font-medium text-[#26734c]">
                  Primary action
                </span>
              </div>
              <label className="mt-3 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                Call opening script
                <textarea
                  rows={2}
                  value={callScript}
                  onChange={(e) => setCallScript(e.target.value)}
                  className="w-full rounded-[8px] border border-[#dde5ef] bg-white p-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
            </div>

            {/* Step 2: Reminder Message + Time Slot */}
            <div className="mt-4 rounded-[10px] border border-[#dde5ef] bg-[#fff8e5]/50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-[#062f65]">STEP 02 · REMINDER MESSAGE</span>
                <span className="text-[11px] font-medium text-[#536477]">
                  Runs {runSimultaneously ? 'simultaneously / right after call' : 'after call'}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-medium text-[#062f65]">Channel</span>
                  <ThemedSelect
                    ariaLabel="Reminder channel"
                    value={reminderChannel}
                    options={['WhatsApp + SMS', 'WhatsApp only', 'SMS only', 'Email + WhatsApp']}
                    onChange={setReminderChannel}
                    className="w-full"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-medium text-[#062f65]">Schedule trigger</span>
                  <ThemedSelect
                    ariaLabel="Schedule trigger"
                    value={scheduleWindow}
                    options={[
                      'Immediately with call',
                      '15 mins after call',
                      '1 hour after call',
                      'Next day 09:00 AM',
                    ]}
                    onChange={setScheduleWindow}
                    className="w-full"
                  />
                </div>
                <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                  Time slot window
                  <input
                    type="text"
                    value={customTimeSlot}
                    onChange={(e) => setCustomTimeSlot(e.target.value)}
                    placeholder="09:00 – 17:00 WAT"
                    className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                  />
                </label>
              </div>

              <label className="mt-3 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                Reminder message content / script
                <textarea
                  rows={3}
                  value={reminderScript}
                  onChange={(e) => setReminderScript(e.target.value)}
                  className="w-full rounded-[8px] border border-[#dde5ef] bg-white p-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right: Batch Contacts (300 capacity) */}
        <div className="flex flex-col gap-5 xl:col-span-5">
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-medium text-[#062f65]">2. Batch Contacts</h2>
              <span className="rounded-full bg-[#f0f4f9] px-3 py-1 text-[12px] font-semibold text-[#062f65]">
                {batchContacts.length} / {MAX_BATCH_CONTACTS} capacity
              </span>
            </div>

            <div className="mt-3 h-[6px] w-full overflow-hidden rounded-full bg-[#dde5ef]">
              <div
                className="h-full rounded-full bg-[#062f65] transition-all"
                style={{ width: `${Math.min(100, Math.round((batchContacts.length / MAX_BATCH_CONTACTS) * 100))}%` }}
              />
            </div>

            <p className="mt-3 text-[12px] text-[#536477]">Quick-select workspace contacts:</p>
            <div className="mt-2 flex flex-col gap-2">
              {SAMPLE_CONTACTS.map((c) => {
                const checked = batchContacts.some((b) => b.id === c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleSampleContact(c)}
                    className={`flex cursor-pointer items-center justify-between rounded-[8px] border px-3 py-2 text-left text-[12px] ${
                      checked ? 'border-[#062f65] bg-[#f0f4f9]' : 'border-[#dde5ef] bg-white hover:bg-[#f8fafc]'
                    }`}
                  >
                    <div>
                      <p className="font-medium text-[#062f65]">{c.name}</p>
                      <p className="text-[11px] text-[#536477]">
                        {c.phone} · {c.category}
                      </p>
                    </div>
                    <span className="font-bold text-[#062f65]">{checked ? '✓' : '+'}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 border-t border-[#dde5ef] pt-4">
              <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                Paste multiple contacts for batch calls (Name, Phone per line · max 300)
                <textarea
                  rows={3}
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  placeholder={'Ada Obi, +234 803 555 0191\nMusa Ibrahim, +234 809 555 0188'}
                  className="w-full rounded-[8px] border border-[#dde5ef] p-2.5 text-[12px] outline-none focus:border-[#062f65]"
                />
              </label>
              <div className="mt-2.5 flex justify-end">
                <ActionButton label="Add to batch" variant="outline" onClick={addBulkContacts} />
              </div>
            </div>
          </div>

          {campaigns.length > 0 && (
            <div className="rounded-[12px] border border-[#dde5ef] bg-white p-5">
              <h3 className="text-[15px] font-semibold text-[#062f65]">Active Batch Campaigns</h3>
              <div className="mt-3 flex flex-col gap-2.5">
                {campaigns.map((camp) => (
                  <div key={camp.id} className="rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] p-3 text-[12px]">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#062f65]">{camp.name}</span>
                      <span className="rounded-full bg-[#e8f4ed] px-2 py-0.5 text-[10px] font-semibold text-[#26734c]">
                        {camp.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[#536477]">
                      {camp.contactsCount} contacts · {camp.reminderChannel} · {camp.scheduleSlot}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
