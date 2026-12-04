import { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { playVoicePreview } from '../utils/audioPreview';
import { ThemedSelect } from '../components/ThemedSelect';

type VoiceStep = 'agents' | 'hear-voice' | 'clone-consent' | 'clone-record' | 'clone-review' | 'voice-approved' | 'preset';

const PRESET_VOICES = [
  { name: 'Amara', desc: 'Warm, clear, conversational · Default assistant voice' },
  { name: 'Noah', desc: 'Calm, confident, executive · Ideal for outbound follow-up' },
  { name: 'River', desc: 'American · Male · Friendly and energetic' },
  { name: 'Heath', desc: 'British · Male · Measured and articulate' },
  { name: 'Hazel', desc: 'American · Female · Approachable and crisp' },
];

export function SettingsAgentsAndVoice({
  onSaved,
}: {
  onSaved: (msg: string) => void;
}) {
  const [step, setStep] = useState<VoiceStep>('agents');
  const [campaignOnboarding, setCampaignOnboarding] = useState(true);
  const [recordTransfer, setRecordTransfer] = useState(false);
  const [showImporter, setShowImporter] = useState(false);
  const [importProvider, setImportProvider] = useState<'Retell' | 'Vapi'>('Retell');
  const [importAgentId, setImportAgentId] = useState('');
  const [activeVoice, setActiveVoice] = useState('Amara');
  const [consentChecked, setConsentChecked] = useState(false);
  const [recordingDone, setRecordingDone] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  if (step === 'hear-voice') {
    return (
      <div className="max-w-[960px]" data-node-id="1:6988">
        <button
          type="button"
          onClick={() => setStep('agents')}
          className="cursor-pointer text-[13px] font-medium text-[#062f65] hover:underline"
        >
          ← Back to Agents
        </button>
        <h1 className="mt-3 text-[30px] font-medium text-[#062f65]">Hear voice</h1>
        <p className="mt-1 text-[14px] text-[#536477]">
          Choose how your agents sound on calls — clone your own voice or pick a preset.
        </p>

        <div className="mt-5 rounded-[12px] bg-[#f0f4f9] px-5 py-4 text-[14px] text-[#062f65]">
          Active voice: <span className="font-bold">{activeVoice}</span> · Changes apply only after your approval.
        </div>

        <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
          <p className="text-[11px] font-bold text-[#062f65]">RECOMMENDED</p>
          <h2 className="mt-2 text-[26px] font-medium text-[#062f65]">Build your clone voice</h2>
          <p className="mt-2 text-[15px] text-[#536477]">
            Record a short 30-second sample so Amara and your reps can speak in a voice your customers already trust.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <ActionButton
              label="Start voice clone"
              arrow="↗"
              variant="navy"
              onClick={() => setStep('clone-consent')}
            />
            <span className="text-[13px] text-[#536477]">Takes about 2 minutes</span>
          </div>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-4 rounded-[12px] border border-[#dde5ef] bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-bold text-[#536477]">PRESET VOICES</p>
            <h2 className="mt-1 text-[22px] font-medium text-[#062f65]">Choose a preset voice</h2>
            <p className="mt-1 text-[14px] text-[#536477]">
              Preview studio-grade voices including Amara, Noah, River, Heath, and Hazel.
            </p>
          </div>
          <ActionButton
            label="Choose preset"
            arrow="→"
            variant="outline"
            onClick={() => setStep('preset')}
          />
        </div>
      </div>
    );
  }

  if (step === 'clone-consent') {
    return (
      <div className="max-w-[760px]" data-node-id="1:7127">
        <button
          type="button"
          onClick={() => setStep('hear-voice')}
          className="cursor-pointer text-[13px] font-medium text-[#062f65] hover:underline"
        >
          ← Back
        </button>
        <p className="mt-4 text-[11px] font-bold text-[#536477]">CLONE VOICE • 01 / 03</p>
        <h1 className="mt-1 text-[30px] font-medium text-[#062f65]">Voice cloning consent</h1>
        <p className="mt-2 text-[15px] text-[#536477]">
          Confirm that you are recording your own voice or have explicit permission to clone this voice.
        </p>

        <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-6">
          <label className="flex cursor-pointer items-start gap-3 text-[14px] text-[#062f65]">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-1 size-4 accent-[#062f65]"
            />
            <span>
              I confirm this voice sample belongs to me (or I have documented consent) and will only be used within my Solve workspace.
            </span>
          </label>
          <div className="mt-6 flex gap-3">
            <ActionButton
              label="Continue to recording"
              arrow="↗"
              variant="navy"
              onClick={() => {
                if (!consentChecked) setConsentChecked(true);
                setStep('clone-record');
              }}
            />
            <ActionButton label="Cancel" arrow="→" variant="outline" onClick={() => setStep('hear-voice')} />
          </div>
        </div>
      </div>
    );
  }

  if (step === 'clone-record') {
    return (
      <div className="max-w-[760px]" data-node-id="1:7259">
        <p className="text-[11px] font-bold text-[#536477]">CLONE VOICE • 02 / 03</p>
        <h1 className="mt-1 text-[30px] font-medium text-[#062f65]">Record sample</h1>
        <p className="mt-2 text-[15px] text-[#536477]">
          Read the script below clearly in a quiet room.
        </p>

        <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-6">
          <p className="text-[11px] font-bold text-[#536477]">SAMPLE SCRIPT</p>
          <p className="mt-2 text-[16px] leading-[1.5] text-[#062f65]">
            “Hi there, thanks for reaching out to us today. I’d love to learn a bit more about what you’re working on and find a good time for our team to connect.”
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <ActionButton
              label={isRecording ? 'Stop recording' : recordingDone ? 'Re-record sample' : 'Start demo recording'}
              arrow="↗"
              variant="navy"
              onClick={() => {
                if (isRecording) {
                  setIsRecording(false);
                  setRecordingDone(true);
                  playVoicePreview('Sample voice profile captured and ready for review.');
                } else {
                  setIsRecording(true);
                  setTimeout(() => {
                    setIsRecording(false);
                    setRecordingDone(true);
                    playVoicePreview('Sample voice profile captured and ready for review.');
                  }, 1200);
                }
              }}
            />
            {recordingDone && (
              <ActionButton
                label="Review & approve"
                arrow="→"
                variant="outline"
                onClick={() => setStep('clone-review')}
              />
            )}
          </div>
          {isRecording && <p className="mt-3 text-[13px] font-medium text-[#805900]">● Recording in progress…</p>}
          {recordingDone && !isRecording && (
            <p className="mt-3 text-[13px] font-medium text-[#26734c]">✓ Sample captured (0:18)</p>
          )}
        </div>
      </div>
    );
  }

  if (step === 'clone-review') {
    return (
      <div className="max-w-[760px]" data-node-id="1:7399">
        <p className="text-[11px] font-bold text-[#536477]">CLONE VOICE • 03 / 03</p>
        <h1 className="mt-1 text-[30px] font-medium text-[#062f65]">Review &amp; approve</h1>
        <p className="mt-2 text-[15px] text-[#536477]">
          Listen to your cloned voice preview before activating it for your agents.
        </p>
        <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
          <div className="flex items-center gap-4">
            <div className="size-[46px]">
              <OrbitGraphic maskSize="34px 34px" maskPosition="-3px -5px" />
            </div>
            <div>
              <p className="text-[17px] font-medium text-[#062f65]">My Custom Voice</p>
              <p className="text-[13px] text-[#536477]">Ready for approval</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <ActionButton
              label="Approve voice"
              arrow="↗"
              variant="navy"
              onClick={() => {
                setActiveVoice('My Custom Voice');
                setStep('voice-approved');
                onSaved('Custom cloned voice approved');
              }}
            />
            <ActionButton label="Record again" arrow="→" variant="outline" onClick={() => setStep('clone-record')} />
          </div>
        </div>
      </div>
    );
  }

  if (step === 'voice-approved') {
    return (
      <div className="max-w-[760px]" data-node-id="1:7539">
        <div className="rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-7">
          <p className="text-[11px] font-bold text-[#26734c]">✓ VOICE APPROVED</p>
          <h1 className="mt-2 text-[30px] font-medium text-[#062f65]">{activeVoice} is now active</h1>
          <p className="mt-2 text-[15px] text-[#536477]">
            Your agents will use {activeVoice} for new conversations and practice calls.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ActionButton label="Back to Agents settings" arrow="→" variant="navy" onClick={() => setStep('agents')} />
            <ActionButton label="Switch preset voice" arrow="→" variant="outline" onClick={() => setStep('preset')} />
          </div>
        </div>
      </div>
    );
  }

  if (step === 'preset') {
    return (
      <div className="max-w-[820px]" data-node-id="1:7712">
        <button
          type="button"
          onClick={() => setStep('hear-voice')}
          className="cursor-pointer text-[13px] font-medium text-[#062f65] hover:underline"
        >
          ← Back to Hear voice
        </button>
        <h1 className="mt-3 text-[30px] font-medium text-[#062f65]">Choose a preset voice</h1>
        <p className="mt-1 text-[14px] text-[#536477]">Select a studio voice for your workspace.</p>

        <div className="mt-6 divide-y divide-[#dde5ef] rounded-[12px] border border-[#dde5ef] bg-white">
          {PRESET_VOICES.map((v) => {
            const selected = activeVoice === v.name;
            return (
              <div key={v.name} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div className="flex items-center gap-3.5">
                  <div className="size-[38px]">
                    <OrbitGraphic maskSize="28px 28px" maskPosition="-2px -4px" />
                  </div>
                  <div>
                    <p className="text-[16px] font-medium text-[#062f65]">{v.name}</p>
                    <p className="text-[13px] text-[#536477]">{v.desc}</p>
                  </div>
                </div>
                <ActionButton
                  label={selected ? 'Active ✓' : 'Use voice'}
                  arrow="↗"
                  variant={selected ? 'navy' : 'outline'}
                  onClick={() => {
                    setActiveVoice(v.name);
                    setStep('voice-approved');
                    onSaved(`Voice switched to ${v.name}`);
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Main Settings — Agents (1:6619)
  return (
    <div data-node-id="1:6619">
      <h1 className="text-[30px] font-medium text-[#062f65]">Agents</h1>
      <p className="mt-1 text-[14px] text-[#536477]">
        Agency-wide agent defaults, voice settings, and agent importing.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="flex flex-col gap-5 xl:col-span-8">
          {/* Voice settings entry */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#dde5ef] bg-[#fff8e5] p-6">
            <div>
              <p className="text-[11px] font-bold text-[#536477]">VOICE SETTINGS</p>
              <h2 className="mt-1 text-[20px] font-medium text-[#062f65]">
                Active voice: {activeVoice}
              </h2>
              <p className="mt-1 text-[13px] text-[#536477]">
                Clone your own voice or choose from 32 preset voices.
              </p>
            </div>
            <ActionButton
              label="Voice settings"
              arrow="↗"
              variant="navy"
              onClick={() => setStep('hear-voice')}
            />
          </div>

          {/* Campaign onboarding flow */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-medium text-[#062f65]">Campaign onboarding flow</h2>
                <p className="mt-1 text-[11px] font-bold text-[#536477]">AGENCY-WIDE</p>
                <p className="mt-2 text-[14px] text-[#536477]">
                  Show the guided walkthrough the first time someone launches a campaign.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCampaignOnboarding((v) => !v);
                  onSaved('Campaign onboarding preference updated');
                }}
                className={`h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full p-0.5 transition-colors ${
                  campaignOnboarding ? 'bg-[#062f65]' : 'bg-[#dde5ef]'
                }`}
              >
                <span
                  className={`block size-[20px] rounded-full bg-white transition-transform ${
                    campaignOnboarding ? 'translate-x-[18px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <p className="mt-4 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
              Turning this off here hides the walkthrough for new campaigns across your agency.
            </p>
          </div>

          {/* Record calls after live transfer */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-medium text-[#062f65]">Record calls after a live transfer</h2>
                <p className="mt-1 text-[11px] font-bold text-[#536477]">AGENCY-WIDE</p>
                <p className="mt-2 text-[14px] text-[#536477]">
                  Keep a recording of what the lead and your rep discuss after a warm handover.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRecordTransfer((v) => !v);
                  onSaved('Live transfer recording preference updated');
                }}
                className={`h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full p-0.5 transition-colors ${
                  recordTransfer ? 'bg-[#062f65]' : 'bg-[#dde5ef]'
                }`}
              >
                <span
                  className={`block size-[20px] rounded-full bg-white transition-transform ${
                    recordTransfer ? 'translate-x-[18px]' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
            <p className="mt-4 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
              Applies to every campaign that transfers live calls to your team.
            </p>
          </div>

          {/* Import your agents */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-medium text-[#062f65]">Import your agents</h2>
                <p className="mt-2 text-[14px] text-[#536477]">
                  Bring agents from Retell or Vapi with their prompts and voice settings.
                </p>
              </div>
              <ActionButton
                label="Open importer"
                arrow="→"
                variant="outline"
                onClick={() => setShowImporter((v) => !v)}
              />
            </div>

            {showImporter && (
              <form
                className="mt-4 flex flex-wrap items-end gap-3 rounded-[10px] bg-[#f0f4f9] p-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowImporter(false);
                  setImportAgentId('');
                  onSaved(`Agent imported from ${importProvider}`);
                }}
              >
                <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                  Source
                  <ThemedSelect
                    value={importProvider}
                    options={['Retell', 'Vapi']}
                    onChange={(val) => setImportProvider(val as 'Retell' | 'Vapi')}
                  />
                </label>
                <label className="flex flex-1 flex-col gap-1 text-[12px] font-medium text-[#062f65]">
                  Agent ID
                  <input
                    type="text"
                    required
                    value={importAgentId}
                    onChange={(e) => setImportAgentId(e.target.value)}
                    placeholder="agent_01j9..."
                    className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none"
                  />
                </label>
                <ActionButton type="submit" label="Import copy" arrow="↗" variant="navy" />
              </form>
            )}

            <p className="mt-4 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
              Agents import one at a time. Nothing in your existing provider is modified.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 xl:col-span-4">
          <div className="rounded-[12px] bg-[#f0f4f9] p-6">
            <h3 className="text-[19px] font-medium text-[#062f65]">Consistent by default</h3>
            <p className="mt-3 text-[14px] leading-[1.45] text-[#536477]">
              These preferences apply across your agency, keeping onboarding and call handling predictable.
            </p>
          </div>
          <div className="rounded-[12px] bg-[#f0f4f9] p-6">
            <h3 className="text-[19px] font-medium text-[#062f65]">Keep the original</h3>
            <p className="mt-3 text-[14px] leading-[1.45] text-[#536477]">
              Importing an agent creates a copy in Solve. Your original agent stays untouched.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
