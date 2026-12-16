import { useState } from 'react';
import imgApprovalSmall from '../assets/icon-approval-small.svg';
import { ActionButton } from './ActionButton';

type EditableFieldKey = 'name' | 'hours';

export function ReviewExampleCard() {
  const [businessName, setBusinessName] = useState('Your business');
  const [businessHours, setBusinessHours] = useState('Mon–Sat, 9am–6pm');
  const [editingField, setEditingField] = useState<EditableFieldKey | null>(null);
  const [draftValue, setDraftValue] = useState('');
  const [status, setStatus] = useState<'pending' | 'approved' | 'redirecting'>('pending');
  const [redirectNote, setRedirectNote] = useState('');

  const startEdit = (field: EditableFieldKey, current: string) => {
    setEditingField(field);
    setDraftValue(current);
    setStatus('pending');
  };

  const saveEdit = () => {
    const trimmed = draftValue.trim();
    if (trimmed) {
      if (editingField === 'name') setBusinessName(trimmed);
      if (editingField === 'hours') setBusinessHours(trimmed);
    }
    setEditingField(null);
  };

  return (
    <div
      className="flex w-full max-w-[620px] shrink-0 flex-col items-start gap-[20px] rounded-[20px] bg-[#f0f4f9] p-[28px]"
      data-node-id="1:242"
      data-name="Example / review business details"
    >
      <p className="text-[11px] font-bold leading-[1.45] text-[#536477]" data-node-id="1:243">
        EXAMPLE REVIEW
      </p>

      <div className="flex w-full items-start gap-[14px]" data-node-id="1:244">
        <div className="relative size-[32px] shrink-0" data-node-id="1:245">
          <div className="absolute inset-[14%_18.29%]">
            <div className="absolute inset-[-2.98%_-3.38%]">
              <img alt="" className="block size-full max-w-none" src={imgApprovalSmall} />
            </div>
          </div>
        </div>
        <p className="text-[24px] font-medium leading-[1.45] text-[#062f65]" data-node-id="1:246">
          Your details, ready to check.
        </p>
      </div>

      <p className="text-[17px] font-normal leading-[1.45] text-[#536477]" data-node-id="1:247">
        I’ve prepared your business details. Please verify them before we continue.
      </p>

      {/* Field: Business name */}
      <div
        className="flex w-full max-w-[500px] items-center justify-between gap-4 rounded-[10px] bg-white p-[16px]"
        data-node-id="1:248"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-[5px] font-medium leading-[1.45]">
          <p className="text-[12px] text-[#536477]" data-node-id="1:250">
            Business name
          </p>
          {editingField === 'name' ? (
            <input
              type="text"
              value={draftValue}
              onChange={(e) => setDraftValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
              autoFocus
              aria-label="Business name"
              className="w-full rounded-[6px] border border-[#062f65]/30 px-2 py-1 text-[16px] text-[#062f65] outline-none focus:border-[#062f65]"
            />
          ) : (
            <p className="truncate text-[18px] text-[#062f65]" data-node-id="1:251">
              {businessName}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => (editingField === 'name' ? saveEdit() : startEdit('name', businessName))}
          className="cursor-pointer shrink-0 text-[14px] font-bold leading-[1.45] text-[#062f65] hover:underline"
          data-node-id="1:252"
        >
          {editingField === 'name' ? 'Save' : 'Edit'}
        </button>
      </div>

      {/* Field: Business hours */}
      <div
        className="flex w-full max-w-[504px] items-center justify-between gap-4 rounded-[12px] border-2 border-[#2563eb] bg-[#eff6ff]/40 p-[16px]"
        data-node-id="1:253"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-[5px] font-medium leading-[1.45]">
          <p className="text-[12px] text-[#536477]" data-node-id="1:255">
            Business hours · Please verify
          </p>
          {editingField === 'hours' ? (
            <input
              type="text"
              value={draftValue}
              onChange={(e) => setDraftValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
              autoFocus
              aria-label="Business hours"
              className="w-full rounded-[6px] border border-[#062f65]/30 px-2 py-1 text-[16px] text-[#062f65] outline-none focus:border-[#062f65]"
            />
          ) : (
            <p className="truncate text-[18px] text-[#062f65]" data-node-id="1:256">
              {businessHours}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => (editingField === 'hours' ? saveEdit() : startEdit('hours', businessHours))}
          className="cursor-pointer shrink-0 text-[14px] font-bold leading-[1.45] text-[#062f65] hover:underline"
          data-node-id="1:257"
        >
          {editingField === 'hours' ? 'Save' : 'Edit'}
        </button>
      </div>

      <p className="text-[14px] font-normal leading-[1.45] text-[#536477]" data-node-id="1:258">
        Something wrong? Edit that field directly, or redirect Amara.
      </p>

      {status === 'approved' && (
        <div className="w-full max-w-[504px] rounded-[10px] border border-[#062f65]/15 bg-white px-4 py-3 text-[14px] text-[#062f65]">
          <span className="font-bold">✓ Details approved.</span> Amara will use{' '}
          <span className="font-medium">{businessName}</span> ({businessHours}) going forward.
        </div>
      )}

      {status === 'redirecting' && (
        <div className="flex w-full max-w-[504px] flex-col gap-2 rounded-[10px] border border-[#062f65]/15 bg-white p-3">
          <label className="text-[12px] font-medium text-[#536477]" htmlFor="redirect-note">
            Tell Amara what to adjust
          </label>
          <div className="flex gap-2">
            <input
              id="redirect-note"
              type="text"
              value={redirectNote}
              onChange={(e) => setRedirectNote(e.target.value)}
              placeholder="e.g. Open Sundays 12pm–5pm too"
              className="flex-1 rounded-[6px] border border-[#dde5ef] px-3 py-2 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
            />
            <button
              type="button"
              onClick={() => {
                if (redirectNote.trim()) {
                  setBusinessHours(redirectNote.trim());
                  setRedirectNote('');
                  setStatus('approved');
                }
              }}
              className="cursor-pointer rounded-[6px] bg-[#062f65] px-3 py-2 text-[13px] font-medium text-white"
            >
              Send
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-start gap-[12px]" data-node-id="1:259">
        <ActionButton
          label={status === 'approved' ? 'Approved' : 'Approve details'}
          arrow="↗"
          variant="navy"
          onClick={() => setStatus('approved')}
          data-node-id="1:260"
        />
        <ActionButton
          label="Redirect"
          arrow="→"
          variant="outline"
          onClick={() => setStatus((prev) => (prev === 'redirecting' ? 'pending' : 'redirecting'))}
          data-node-id="1:261"
        />
      </div>
    </div>
  );
}
