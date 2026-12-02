import { useEffect, useState } from 'react';
import type { RouteScreen } from '../types/app';

type CommandItem = {
  id: RouteScreen;
  label: string;
  group: 'Workspace' | 'Configuration (Command Palette only)';
  hint: string;
};

const COMMAND_ITEMS: CommandItem[] = [
  { id: 'dashboard-home', label: 'Home — Conversation', group: 'Workspace', hint: 'Talk with Amara' },
  { id: 'dashboard-analytics', label: 'Dashboard', group: 'Workspace', hint: 'Metrics & activity' },
  { id: 'dashboard-approvals', label: 'Actions', group: 'Workspace', hint: 'Approvals, escalations & follow-ups' },
  { id: 'dashboard-billing', label: 'Billing', group: 'Workspace', hint: 'Plan, minutes & cards' },
  { id: 'dashboard-calls', label: 'Call history', group: 'Workspace', hint: 'Calls & outcomes' },
  { id: 'dashboard-whatsapp', label: 'WhatsApp chats', group: 'Workspace', hint: 'WhatsApp threads & replies' },
  { id: 'dashboard-sequences', label: 'Call sequences', group: 'Workspace', hint: 'Simultaneous & 300-contact batch calls' },
  { id: 'dashboard-contacts', label: 'Contacts', group: 'Workspace', hint: 'Leads & records' },
  { id: 'dashboard-roadmap', label: 'Roadmap', group: 'Workspace', hint: 'Upcoming features' },
  { id: 'dashboard-subaccounts', label: 'Sub-accounts', group: 'Workspace', hint: 'Client workspaces' },
  { id: 'dashboard-agents', label: 'Agent builder', group: 'Workspace', hint: 'Voice agents' },
  { id: 'dashboard-calendars', label: 'Calendars', group: 'Workspace', hint: 'Availability & booking' },
  { id: 'dashboard-numbers', label: 'Phone numbers', group: 'Workspace', hint: 'Business lines' },
  { id: 'dashboard-settings', label: 'Settings', group: 'Workspace', hint: 'Account & agency' },
  { id: 'dashboard-guide', label: 'Documentation & Help', group: 'Workspace', hint: 'Guides & changelog' },
  {
    id: 'dashboard-settings',
    label: 'Business configuration',
    group: 'Configuration (Command Palette only)',
    hint: 'Edit profile, hours & boundaries',
  },
  {
    id: 'dashboard-settings',
    label: 'Connections & permissions',
    group: 'Configuration (Command Palette only)',
    hint: 'Email, phone & calendar access',
  },
  {
    id: 'dashboard-home',
    label: 'Workspace hub',
    group: 'Configuration (Command Palette only)',
    hint: 'Return to Amara main workspace',
  },
];

export function CommandPaletteModal({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (screen: RouteScreen) => void;
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const filtered = COMMAND_ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  const groups = ['Configuration (Command Palette only)', 'Workspace'] as const;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#062f65]/35 p-4 pt-20 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] overflow-hidden rounded-[16px] border border-[#dde5ef] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#dde5ef] px-4 py-3.5">
          <span className="text-[14px] text-[#536477]">⌘K</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Go anywhere or open Business configuration…"
            className="flex-1 bg-transparent text-[15px] text-[#062f65] placeholder-[#536477] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded px-2 py-0.5 text-[12px] text-[#536477] hover:bg-[#f0f4f9]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          {groups.map((group) => {
            const items = filtered.filter((i) => i.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="mb-2">
                <p className="px-3 py-1.5 text-[11px] font-bold tracking-wide text-[#536477]">
                  {group.toUpperCase()}
                </p>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item.id);
                      onClose();
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-[8px] px-3 py-2.5 text-left hover:bg-[#f0f4f9]"
                  >
                    <span className="text-[14px] font-medium text-[#062f65]">{item.label}</span>
                    <span className="text-[12px] text-[#536477]">{item.hint}</span>
                  </button>
                ))}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="px-3 py-6 text-center text-[13px] text-[#536477]">No matching screens</p>
          )}
        </div>
      </div>
    </div>
  );
}
