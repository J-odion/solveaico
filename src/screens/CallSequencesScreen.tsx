import { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import { AiWaveform } from '../components/AiVisualPrimitives';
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
    showToast('success', `Added ${toAdd.length} contacts to batch campaign.`);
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
        status: runSimultaneously ? 'Running' : 'Scheduled',
      },
      ...prev,
    ]);
    showToast('success', `Launched "${sequenceName}" for ${batchContacts.length} contacts.`);
  };

  const capacityPct = Math.min(100, Math.round((batchContacts.length / MAX_BATCH_CONTACTS) * 100));

  return (
    <div className="pb-20" data-node-id="seq:playbooks">
      {toast && (
        <div
          role="status"
          className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full border px-5 py-2.5 text-[13px] font-semibold shadow-xl ${
            toast.type === 'success'
              ? 'border-emerald-400/40 bg-emerald-50 text-emerald-900'
              : 'border-rose-400/40 bg-rose-50 text-rose-900'
          }`}
        >
          {toast.type === 'success' ? '✓' : '✕'} {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1">
            <AiWaveform active bars={5} colorClass="bg-[#2563eb]" heightClass="h-3" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1d4ed8]">
              PLAYBOOKS · UP TO 300 CONCURRENT CONTACTS
            </span>
          </div>
          <h1 className="font-display mt-2.5 text-[30px] font-bold tracking-tight text-[#041e42] sm:text-[34px]">
            Call Sequences &amp; Batch Campaigns
          </h1>
          <p className="mt-1 text-[14px] text-[#4b5e76]">
            Orchestrate simultaneous outbound AI calls, WhatsApp/SMS reminders, and calendar booking slots.
          </p>
        </div>

        <ActionButton label="Launch batch campaign" arrow="↗" variant="navy" onClick={launchCampaign} />
      </div>

      {/* Visual Node Connector Pipeline */}
      <div className="ai-obsidian-panel mt-6 rounded-[24px] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
            VISUAL EXECUTION FLOW
          </span>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
            {runSimultaneously ? 'SIMULTANEOUS DISPATCH' : 'SEQUENTIAL QUEUE'}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-3 md:grid-cols-7">
          <div className="rounded-[16px] border border-white/15 bg-white/8 p-4 md:col-span-2">
            <span className="font-mono text-[10px] font-bold text-[#93c5fd]">NODE 01 · VOICE CALL</span>
            <p className="mt-1 text-[14px] font-bold">{voiceAgent}</p>
            <p className="mt-1 text-[12px] text-white/70">{batchContacts.length} / 300 contacts armed</p>
          </div>
          <div className="hidden text-center font-mono text-[18px] text-[#60a5fa] md:block">→</div>
          <div className="rounded-[16px] border border-white/15 bg-white/8 p-4 md:col-span-2">
            <span className="font-mono text-[10px] font-bold text-emerald-300">NODE 02 · REMINDER</span>
            <p className="mt-1 text-[14px] font-bold">{reminderChannel}</p>
            <p className="mt-1 text-[12px] text-white/70">{scheduleWindow}</p>
          </div>
          <div className="hidden text-center font-mono text-[18px] text-[#60a5fa] md:block">→</div>
          <div className="rounded-[16px] border border-white/15 bg-white/8 p-4 md:col-span-1">
            <span className="font-mono text-[10px] font-bold text-indigo-300">NODE 03</span>
            <p className="mt-1 text-[13.5px] font-bold">Book Slot</p>
            <p className="mt-1 text-[11.5px] text-white/70">Auto sync</p>
          </div>
        </div>
      </div>

      {/* Builder Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Sequence Steps */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="ai-glass-card rounded-[22px] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-[18px] font-bold text-[#041e42]">1. Outbound Voice Step</h2>
              <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-[#041e42]">
                <input
                  type="checkbox"
                  checked={runSimultaneously}
                  onChange={(e) => setRunSimultaneously(e.target.checked)}
                  className="accent-[#2563eb]"
                />
                Run simultaneously
              </label>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#041e42]">Sequence name</span>
                <input
                  type="text"
                  value={sequenceName}
                  onChange={(e) => setSequenceName(e.target.value)}
                  className="h-[42px] rounded-[11px] border border-[#dbe4f0] bg-white/85 px-3.5 text-[13.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#041e42]">Voice &amp; Dialect</span>
                <ThemedSelect
                  value={voiceAgent}
                  onChange={setVoiceAgent}
                  options={[
                    'Amara · Nigerian English',
                    'Amara · Nigerian Pidgin',
                    'Amara · Yoruba Warm',
                    'Amara · Hausa Clear',
                    'Amara · Igbo Friendly',
                    'Amara · Global Neutral',
                  ]}
                />
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-[12.5px] font-semibold text-[#041e42]">Call opening script</span>
              <textarea
                rows={3}
                value={callScript}
                onChange={(e) => setCallScript(e.target.value)}
                className="rounded-[12px] border border-[#dbe4f0] bg-white/85 p-3.5 text-[13.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
              />
            </label>
          </div>

          <div className="ai-glass-card rounded-[22px] p-6">
            <h2 className="font-display text-[18px] font-bold text-[#041e42]">2. Reminder &amp; Schedule Window</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#041e42]">Channel</span>
                <ThemedSelect
                  value={reminderChannel}
                  onChange={setReminderChannel}
                  options={['WhatsApp + SMS', 'WhatsApp Only', 'SMS Only', 'Email + WhatsApp']}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#041e42]">Trigger timing</span>
                <ThemedSelect
                  value={scheduleWindow}
                  onChange={setScheduleWindow}
                  options={['Immediately after call', '15 mins after call', '1 hour before slot', 'Next morning 09:00']}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-semibold text-[#041e42]">Allowed window</span>
                <input
                  type="text"
                  value={customTimeSlot}
                  onChange={(e) => setCustomTimeSlot(e.target.value)}
                  className="h-[42px] rounded-[11px] border border-[#dbe4f0] bg-white/85 px-3.5 text-[13.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
                />
              </label>
            </div>
            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-[12.5px] font-semibold text-[#041e42]">Reminder message content</span>
              <textarea
                rows={3}
                value={reminderScript}
                onChange={(e) => setReminderScript(e.target.value)}
                className="rounded-[12px] border border-[#dbe4f0] bg-white/85 p-3.5 text-[13.5px] text-[#041e42] outline-none focus:border-[#2563eb]"
              />
            </label>
          </div>
        </div>

        {/* Right: 300-Contact Batch Audience */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="ai-glass-card rounded-[22px] p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-[18px] font-bold text-[#041e42]">3. Batch Audience</h2>
              <span className="font-mono text-[12px] font-bold text-[#2563eb]">
                {batchContacts.length} / {MAX_BATCH_CONTACTS}
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#dbe4f0]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#041e42] to-[#2563eb] transition-all"
                style={{ width: `${Math.max(4, capacityPct)}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {SAMPLE_CONTACTS.map((c) => {
                const selected = batchContacts.some((b) => b.id === c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleSampleContact(c)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-all ${
                      selected
                        ? 'bg-[#041e42] text-white'
                        : 'border border-[#dbe4f0] bg-white/80 text-[#041e42] hover:border-[#2563eb]'
                    }`}
                  >
                    {selected ? '✓ ' : '+ '}
                    {c.name}
                  </button>
                );
              })}
            </div>

            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-[12.5px] font-semibold text-[#041e42]">Bulk paste (Name, Phone per line)</span>
              <textarea
                rows={3}
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                placeholder={'Ada Obi, +234 809 111 2233\nSadiq Musa, +234 803 444 5566'}
                className="rounded-[12px] border border-[#dbe4f0] bg-white/85 p-3 font-mono text-[12px] text-[#041e42] outline-none focus:border-[#2563eb]"
              />
            </label>
            <button
              type="button"
              onClick={addBulkContacts}
              className="mt-2.5 cursor-pointer rounded-[10px] border border-[#2563eb]/30 bg-[#eff6ff] px-3.5 py-2 text-[12.5px] font-semibold text-[#1d4ed8] hover:bg-[#dbeafe]"
            >
              + Add pasted contacts
            </button>
          </div>

          {campaigns.length > 0 && (
            <div className="ai-glass-card rounded-[22px] p-5">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#5a708c]">
                ACTIVE CAMPAIGNS
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                {campaigns.map((camp) => (
                  <div
                    key={camp.id}
                    className="flex items-center justify-between gap-2 rounded-[14px] border border-[#dbe4f0] bg-white/80 p-3.5"
                  >
                    <div>
                      <p className="text-[13.5px] font-bold text-[#041e42]">{camp.name}</p>
                      <p className="font-mono text-[11px] text-[#5a708c]">
                        {camp.contactsCount} contacts · {camp.reminderChannel}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-emerald-700">
                      {camp.status}
                    </span>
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
