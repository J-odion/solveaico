import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AiWaveform } from './AiVisualPrimitives';
import { OrbitGraphic } from './OrbitGraphic';
import type { RouteScreen, ThemeMode } from '../types/app';

type PaletteAction = {
  id: string;
  label: string;
  group: 'Quick Actions' | 'Workspace' | 'Configuration';
  hint: string;
  onRun: () => void;
};

export function CommandPaletteModal({
  open,
  onClose,
  onSelect,
  onSimulateCall,
  onChangeTheme,
  onOpenAutonomyConfig,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (screen: RouteScreen) => void;
  onSimulateCall?: () => void;
  onChangeTheme?: (theme: ThemeMode) => void;
  onOpenAutonomyConfig?: () => void;
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions: PaletteAction[] = useMemo(
    () => [
      ...(onSimulateCall
        ? [
            {
              id: 'sim-call',
              label: 'Simulate live incoming customer call',
              group: 'Quick Actions' as const,
              hint: 'Voice + Neural Guardrails demo',
              onRun: () => onSimulateCall(),
            },
          ]
        : []),
      ...(onOpenAutonomyConfig
        ? [
            {
              id: 'autonomy-slider',
              label: 'Adjust Autonomy & Hybrid Mode',
              group: 'Quick Actions' as const,
              hint: 'Settings → Configuration',
              onRun: () => onOpenAutonomyConfig(),
            },
          ]
        : []),
      ...(onChangeTheme
        ? [
            {
              id: 'theme-light',
              label: 'Switch theme to Light (Porcelain)',
              group: 'Quick Actions' as const,
              hint: 'Appearance',
              onRun: () => onChangeTheme('Light'),
            },
            {
              id: 'theme-dark',
              label: 'Switch theme to Dark (Obsidian)',
              group: 'Quick Actions' as const,
              hint: 'Appearance',
              onRun: () => onChangeTheme('Dark'),
            },
            {
              id: 'theme-solar',
              label: 'Switch theme to Solar (Warm Amber)',
              group: 'Quick Actions' as const,
              hint: 'Appearance',
              onRun: () => onChangeTheme('Solar'),
            },
          ]
        : []),
      { id: 'dashboard-home', label: 'Amara Desk', group: 'Workspace', hint: 'Talk with Amara', onRun: () => onSelect('dashboard-home') },
      { id: 'dashboard-analytics', label: 'Insights & Autonomy Overview', group: 'Workspace', hint: 'Metrics & activity', onRun: () => onSelect('dashboard-analytics') },
      { id: 'dashboard-approvals', label: 'Decision Queue', group: 'Workspace', hint: 'Approvals, escalations & follow-ups', onRun: () => onSelect('dashboard-approvals') },
      { id: 'dashboard-calls', label: 'Call Intelligence Log', group: 'Workspace', hint: 'Calls, recordings & outcomes', onRun: () => onSelect('dashboard-calls') },
      { id: 'dashboard-whatsapp', label: 'WhatsApp Inbox', group: 'Workspace', hint: 'Live threads & AI handoff', onRun: () => onSelect('dashboard-whatsapp') },
      { id: 'dashboard-sequences', label: 'Playbooks & Batch Calls', group: 'Workspace', hint: 'Simultaneous & 300-contact campaigns', onRun: () => onSelect('dashboard-sequences') },
      { id: 'dashboard-contacts', label: 'Contacts & Leads', group: 'Workspace', hint: 'Leads, sources & categories', onRun: () => onSelect('dashboard-contacts') },
      { id: 'dashboard-agents', label: 'Persona Studio', group: 'Workspace', hint: 'Voice, dialect, personality & training', onRun: () => onSelect('dashboard-agents') },
      { id: 'dashboard-calendars', label: 'Calendars & Booking', group: 'Workspace', hint: 'Google, Apple & native availability', onRun: () => onSelect('dashboard-calendars') },
      { id: 'dashboard-numbers', label: 'Phone Numbers & Trust', group: 'Workspace', hint: 'Local, toll-free & Caller ID', onRun: () => onSelect('dashboard-numbers') },
      { id: 'dashboard-billing', label: 'Billing & Minutes', group: 'Workspace', hint: 'Plan, USD/NGN rates & cards', onRun: () => onSelect('dashboard-billing') },
      { id: 'dashboard-subaccounts', label: 'Client Workspaces', group: 'Workspace', hint: 'Sub-accounts', onRun: () => onSelect('dashboard-subaccounts') },
      { id: 'dashboard-settings', label: 'Settings & Configuration', group: 'Configuration', hint: 'Autonomy, guardrails & appearance', onRun: () => onSelect('dashboard-settings') },
      { id: 'dashboard-guide', label: 'Documentation & Help', group: 'Configuration', hint: 'Guides & changelog', onRun: () => onSelect('dashboard-guide') },
    ],
    [onSelect, onSimulateCall, onChangeTheme, onOpenAutonomyConfig]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onRun();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  const groups = ['Quick Actions', 'Workspace', 'Configuration'] as const;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#041e42]/45 p-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="ai-glass-card w-full max-w-[600px] overflow-hidden rounded-[22px] backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#dbe4f0]/80 px-4 py-3.5">
          <div className="size-7 shrink-0">
            <OrbitGraphic state="listening" />
          </div>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask Amara, jump to a screen, switch theme, or simulate a call…"
            className="flex-1 bg-transparent text-[14.5px] font-medium text-[#041e42] placeholder-[#5a708c] outline-none"
          />
          <AiWaveform active bars={5} colorClass="bg-[#2563eb]" heightClass="h-3.5" />
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[#dbe4f0] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#536477] hover:bg-[#eff6ff]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2.5">
          {groups.map((group) => {
            const items = filtered.filter((i) => i.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="mb-2.5 last:mb-0">
                <p className="px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5a708c]">
                  {group}
                </p>
                {items.map((item) => {
                  const flatIndex = filtered.findIndex((f) => f.id === item.id);
                  const isActive = flatIndex === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(flatIndex)}
                      onClick={() => {
                        item.onRun();
                        onClose();
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] px-3 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-[#2563eb]/12 text-[#1d4ed8]' : 'text-[#041e42] hover:bg-[#eff6ff]/70'
                      }`}
                    >
                      <span className="text-[13.5px] font-semibold">{item.label}</span>
                      <span className="font-mono text-[11px] text-[#5a708c]">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-[13.5px] text-[#5a708c]">
              No matching commands or screens
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#dbe4f0]/80 px-4 py-2 font-mono text-[10.5px] text-[#5a708c]">
          <span>↑↓ Navigate · ↵ Run</span>
          <span>Amara Command Bar · ⌘K</span>
        </div>
      </motion.div>
    </div>
  );
}
