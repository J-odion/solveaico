import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import imgDashboardIcon from '../assets/icon-dashboard.svg';
import imgHomeIcon from '../assets/icon-home.svg';
import imgApprovalIcon from '../assets/icon-approval-small.svg';
import imgBillingIcon from '../assets/icon-billing.svg';
import imgCallsIcon from '../assets/icon-calls.svg';
import imgConversationIcon from '../assets/icon-conversation.svg';
import imgContactsIcon from '../assets/icon-contacts.svg';
import imgRoadmapIcon from '../assets/icon-roadmap.svg';
import imgAccountsIcon from '../assets/icon-accounts.svg';
import imgAgentsIcon from '../assets/icon-agents.svg';
import imgCalendarIcon from '../assets/icon-calendar.svg';
import imgSettingsIcon from '../assets/icon-settings.svg';
import { CommandPaletteModal } from '../components/CommandPaletteModal';
import { LiveCallSimulatorModal } from '../components/LiveCallSimulatorModal';
import { AiWaveform } from '../components/AiVisualPrimitives';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import { HomeConversationScreen } from './HomeConversationScreen';
import type { SettingsSectionId } from './SettingsScreen';
import type { BusinessProfile, ConnectionsState, RouteScreen, ThemeMode } from '../types/app';

const ApprovalsScreen = lazy(() => import('./ApprovalsScreen').then((m) => ({ default: m.ApprovalsScreen })));
const BillingScreen = lazy(() => import('./BillingScreen').then((m) => ({ default: m.BillingScreen })));
const DashboardAnalyticsScreen = lazy(() =>
  import('./DashboardAnalyticsScreen').then((m) => ({ default: m.DashboardAnalyticsScreen }))
);
const CallHistoryScreen = lazy(() => import('./CallHistoryScreen').then((m) => ({ default: m.CallHistoryScreen })));
const WhatsAppChatsScreen = lazy(() =>
  import('./WhatsAppChatsScreen').then((m) => ({ default: m.WhatsAppChatsScreen }))
);
const CallSequencesScreen = lazy(() =>
  import('./CallSequencesScreen').then((m) => ({ default: m.CallSequencesScreen }))
);
const ContactsScreen = lazy(() => import('./ContactsScreen').then((m) => ({ default: m.ContactsScreen })));
const SubAccountsScreen = lazy(() => import('./SubAccountsScreen').then((m) => ({ default: m.SubAccountsScreen })));
const AgentBuilderScreen = lazy(() => import('./AgentBuilderScreen').then((m) => ({ default: m.AgentBuilderScreen })));
const CalendarsScreen = lazy(() => import('./CalendarsScreen').then((m) => ({ default: m.CalendarsScreen })));
const PhoneNumbersScreen = lazy(() => import('./PhoneNumbersScreen').then((m) => ({ default: m.PhoneNumbersScreen })));
const SettingsScreen = lazy(() => import('./SettingsScreen').then((m) => ({ default: m.SettingsScreen })));
const GuideDocumentationScreen = lazy(() =>
  import('./GuideDocumentationScreen').then((m) => ({ default: m.GuideDocumentationScreen }))
);

export type WorkspaceTab =
  | 'dashboard-home'
  | 'dashboard-analytics'
  | 'dashboard-approvals'
  | 'dashboard-billing'
  | 'dashboard-calls'
  | 'dashboard-whatsapp'
  | 'dashboard-sequences'
  | 'dashboard-contacts'
  | 'dashboard-subaccounts'
  | 'dashboard-agents'
  | 'dashboard-calendars'
  | 'dashboard-numbers'
  | 'dashboard-guide'
  | 'dashboard-settings';

function WorkspaceShell({
  activeTab,
  businessName,
  breadcrumbLabel,
  pendingApprovalsCount,
  isCompact,
  isDark,
  isSolar,
  autonomyLevel,
  onToggleCompact,
  onOpenCommandPalette,
  onOpenSettingsSection,
  rightAction,
  onNavigate,
  children,
}: {
  activeTab: WorkspaceTab;
  businessName: string;
  breadcrumbLabel: string;
  pendingApprovalsCount: number;
  isCompact: boolean;
  isDark: boolean;
  isSolar: boolean;
  autonomyLevel: number;
  onChangeAutonomy: (val: number) => void;
  onToggleCompact: () => void;
  onOpenCommandPalette: () => void;
  onOpenSettingsSection: (section: SettingsSectionId) => void;
  rightAction: ReactNode;
  onNavigate: (screen: RouteScreen) => void;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHybridOrMore = autonomyLevel < 75;
  const isManualMode = autonomyLevel < 35;
  const autonomyLabel = autonomyLevel >= 75 ? 'Autonomous' : autonomyLevel >= 35 ? 'Hybrid' : 'Manual';

  const navGroups: {
    group: string;
    items: { id: WorkspaceTab; iconSrc: string; label: string; badge?: number }[];
  }[] = [
    {
      group: 'Core',
      items: [
        { id: 'dashboard-home', iconSrc: imgHomeIcon, label: 'Amara Desk' },
        { id: 'dashboard-analytics', iconSrc: imgDashboardIcon, label: 'Insights' },
        ...(isHybridOrMore
          ? [
              {
                id: 'dashboard-approvals' as WorkspaceTab,
                iconSrc: imgApprovalIcon,
                label: 'Decision Queue',
                badge: pendingApprovalsCount > 0 ? pendingApprovalsCount : undefined,
              },
            ]
          : []),
      ],
    },
    ...(isHybridOrMore
      ? [
          {
            group: 'Channels',
            items: [
              { id: 'dashboard-calls' as WorkspaceTab, iconSrc: imgCallsIcon, label: 'Calls' },
              { id: 'dashboard-whatsapp' as WorkspaceTab, iconSrc: imgConversationIcon, label: 'WhatsApp' },
              { id: 'dashboard-calendars' as WorkspaceTab, iconSrc: imgCalendarIcon, label: 'Calendars' },
            ],
          },
        ]
      : []),
    ...(isManualMode
      ? [
          {
            group: 'Studio',
            items: [
              { id: 'dashboard-agents' as WorkspaceTab, iconSrc: imgAgentsIcon, label: 'Persona Studio' },
              { id: 'dashboard-sequences' as WorkspaceTab, iconSrc: imgRoadmapIcon, label: 'Playbooks' },
              { id: 'dashboard-contacts' as WorkspaceTab, iconSrc: imgContactsIcon, label: 'Contacts' },
              { id: 'dashboard-numbers' as WorkspaceTab, iconSrc: imgCallsIcon, label: 'Numbers' },
            ],
          },
        ]
      : []),
    {
      group: 'Workspace',
      items: [
        ...(isManualMode
          ? [
              { id: 'dashboard-subaccounts' as WorkspaceTab, iconSrc: imgAccountsIcon, label: 'Workspaces' },
              { id: 'dashboard-billing' as WorkspaceTab, iconSrc: imgBillingIcon, label: 'Billing' },
            ]
          : []),
        { id: 'dashboard-settings', iconSrc: imgSettingsIcon, label: 'Settings' },
      ],
    },
  ];
  const navItems = navGroups.flatMap((g) => g.items);

  const noContentPadding =
    activeTab === 'dashboard-home' ||
    activeTab === 'dashboard-settings' ||
    activeTab === 'dashboard-guide';

  return (
    <div
      className={`relative min-h-screen w-full bg-white text-[#041e42] ${
        isDark ? 'theme-dark' : isSolar ? 'theme-solar' : ''
      }`}
    >
      <SubtleConnectionBackdrop />
      <header className="sticky top-0 z-30 w-full border-b border-[#dbe4f0] bg-white/90 backdrop-blur-md">
        <div className="flex h-[68px] w-full items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 lg:gap-8">
            <div className="flex w-[116px] shrink-0 items-center sm:w-[132px] lg:w-[180px]">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="relative h-[40px] w-[116px] shrink-0 cursor-pointer sm:h-[44px] sm:w-[130px]"
              >
                <img alt="Solve AI" className="h-full w-full object-contain" src={imgOfficialSolveAiLogo} />
              </button>
            </div>
            <p className="hidden font-mono text-[12px] text-[#4b5e76] sm:block whitespace-pre-wrap">
              {`${businessName}  /  ${breadcrumbLabel}`}
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden cursor-pointer items-center gap-2 rounded-[8px] border border-[#dde5ef] bg-[#f0f4f9]/60 px-3 py-1.5 text-[12px] text-[#536477] hover:bg-[#f0f4f9] hover:text-[#062f65] sm:flex"
            >
              <span>Search / Configure…</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#062f65]">⌘K</kbd>
            </button>

            {/* Header icon-only quick actions with tooltips */}
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => onNavigate('dashboard-numbers')}
                aria-label="Phone number"
                title="Phone number"
                className="group relative flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[#062f65] hover:bg-[#f0f4f9]"
              >
                <img alt="" className="size-[16px]" src={imgCallsIcon} />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full z-40 mt-2 hidden whitespace-nowrap rounded-[6px] bg-[#062f65] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100"
                >
                  Phone number
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenSettingsSection('refer-earn')}
                aria-label="Refer and earn"
                title="Refer and earn"
                className="group relative flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[15px] text-[#062f65] hover:bg-[#f0f4f9]"
              >
                <svg className="size-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full z-40 mt-2 hidden whitespace-nowrap rounded-[6px] bg-[#062f65] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100"
                >
                  Refer and earn
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Logout"
                title="Logout"
                className="group relative flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[15px] text-[#062f65] hover:bg-[#f0f4f9]"
              >
                <svg className="size-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full z-40 mt-2 hidden whitespace-nowrap rounded-[6px] bg-[#062f65] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100"
                >
                  Logout
                </span>
              </button>
            </div>

            <div className="hidden sm:block">{rightAction}</div>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close workspace menu' : 'Open workspace menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex size-[40px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[18px] text-[#062f65] lg:hidden"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Workspace Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute inset-x-0 top-[68px] z-40 max-h-[calc(100vh-68px)] overflow-y-auto border-b border-[#dbe4f0] bg-white px-4 py-4 shadow-xl lg:hidden">
            <div className="mb-3 flex items-center justify-between px-2">
              <div>
                <p className="text-[14px] font-medium text-[#062f65]">{businessName}</p>
                <p className="text-[12px] text-[#536477]">{breadcrumbLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette();
                }}
                className="cursor-pointer rounded-[8px] border border-[#dde5ef] bg-[#f0f4f9] px-3 py-1.5 text-[12px] font-medium text-[#062f65]"
              >
                ⌘K Search / Config
              </button>
            </div>

            <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {navItems.map((item) => {
                const isActive = item.id === activeTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(item.id);
                    }}
                    className={`flex h-[44px] cursor-pointer items-center justify-between rounded-[8px] px-3 text-left text-[14px] ${
                      isActive ? 'bg-[#eff6ff] font-semibold text-[#041e42]' : 'text-[#041e42] hover:bg-[#f4f7fb]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <img alt="" className="size-[18px] shrink-0" src={item.iconSrc} />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="rounded-full bg-[#062f65]/10 px-2 py-0.5 text-[11px] font-bold text-[#062f65]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-3 flex items-center justify-between border-t border-[#dde5ef] pt-3">
              {rightAction}
            </div>
          </div>
        )}
      </header>

      <div className="flex w-full flex-col lg:flex-row">
        {/* Desktop Left Sidebar — Ultra-compact for smaller screens */}
        <aside
          className={`hidden shrink-0 flex-col justify-between border-r border-[#dbe4f0] bg-[#f4f7fb] px-2 py-3 transition-all duration-200 lg:sticky lg:top-[68px] lg:z-50 lg:flex lg:h-[calc(100vh-68px)] lg:overflow-visible ${
            isCompact ? 'lg:w-[58px]' : 'lg:w-[204px]'
          }`}
        >
          <div>
            <div className={`flex items-center pb-2 pt-0.5 ${isCompact ? 'justify-center' : 'justify-between px-2'}`}>
              {!isCompact && (
                <p className="text-[10px] font-bold tracking-wider text-[#536477]">WORKSPACE</p>
              )}
              <button
                type="button"
                onClick={onToggleCompact}
                aria-label={isCompact ? 'Expand sidebar' : 'Compact sidebar'}
                title={isCompact ? 'Expand sidebar' : 'Compact sidebar'}
                className="hidden size-[22px] cursor-pointer items-center justify-center rounded-[6px] text-[11px] text-[#536477] hover:bg-white/80 hover:text-[#062f65] lg:flex"
              >
                {isCompact ? '»' : '«'}
              </button>
            </div>

            <nav className="flex flex-col gap-3 overflow-x-auto lg:overflow-visible">
              {navGroups.map((grp) => (
                <motion.div
                  key={grp.group}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col gap-0.5"
                >
                  {!isCompact && (
                    <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#4b5e76]/80">
                      {grp.group}
                    </p>
                  )}
                  {grp.items.map((item) => {
                    const isActive = item.id === activeTab;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        className={`group relative flex h-[32px] shrink-0 cursor-pointer items-center rounded-[8px] text-left text-[12.5px] transition-colors ${
                          isCompact ? 'justify-center px-0 lg:w-full' : 'justify-between px-2.5'
                        } ${
                          isActive
                            ? 'bg-[#eff6ff] font-semibold text-[#041e42]'
                            : 'bg-transparent font-normal text-[#041e42] hover:bg-white/80'
                        }`}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-[7px] hidden h-[18px] w-[3px] rounded-r bg-[#2563eb] lg:block" />
                        )}
                        <span className="flex items-center gap-2.5">
                          <img alt="" className="size-[15px] shrink-0" src={item.iconSrc} />
                          {!isCompact && <span className="whitespace-nowrap">{item.label}</span>}
                        </span>
                        {!isCompact && item.badge !== undefined && (
                          <span className="rounded-full bg-[#2563eb] px-1.5 py-0.2 text-[10px] font-bold text-white">
                            {item.badge}
                          </span>
                        )}

                        {isCompact && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute left-full z-[9999] ml-3 hidden whitespace-nowrap rounded-[6px] bg-[#041e42] px-2.5 py-1.5 text-[12px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block"
                          >
                            {item.label}
                            {item.badge !== undefined ? ` (${item.badge})` : ''}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              ))}
            </nav>

            {!isCompact && (
              <div className="mt-5 hidden rounded-[12px] border border-[#2563eb]/20 bg-gradient-to-br from-[#041e42] to-[#0f346b] p-3.5 text-white shadow-sm lg:block">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-[#93c5fd]">
                    <span className="inline-block size-[6px] animate-pulse rounded-full bg-emerald-400" />
                    {autonomyLabel.toUpperCase()} · {autonomyLevel}%
                  </p>
                  <AiWaveform active bars={8} colorClass="bg-[#60a5fa]" heightClass="h-3" />
                </div>
                <p className="mt-2 text-[10.5px] leading-[1.35] text-white/75">
                  {autonomyLevel >= 75
                    ? 'Minimal sidebar active.'
                    : autonomyLevel >= 35
                      ? 'Hybrid mode: channels & decisions active.'
                      : 'Co-Pilot mode: all tools visible.'}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenSettingsSection('configuration')}
                  className="mt-2.5 w-full cursor-pointer rounded-[8px] border border-white/15 bg-white/10 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Configure mode →
                </button>
              </div>
            )}
          </div>

          <div className="hidden flex-col gap-3 pt-4 lg:flex">
            <div className={`flex items-center gap-2 ${isCompact ? 'flex-col' : 'px-3'}`}>
              <button
                type="button"
                onClick={() => onOpenSettingsSection('refer-earn')}
                aria-label="Refer and earn"
                title="Refer and earn"
                className="group relative flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[15px] text-[#062f65] hover:bg-[#f0f4f9]"
              >
                <svg className="size-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute left-full z-[9999] ml-3 hidden whitespace-nowrap rounded-[6px] bg-[#062f65] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100"
                >
                  Refer and earn
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Logout"
                title="Logout"
                className="group relative flex size-[36px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white text-[15px] text-[#062f65] hover:bg-[#f0f4f9]"
              >
                <svg className="size-[16px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute left-full z-[9999] ml-3 hidden whitespace-nowrap rounded-[6px] bg-[#062f65] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:block group-hover:opacity-100"
                >
                  Logout
                </span>
              </button>
            </div>

            {!isCompact && (
              <div className="px-3 pb-2">
                <p className="text-[14px] font-medium text-[#062f65]">{businessName}</p>
                <p className="mt-0.5 text-[12px] text-[#536477]">Your workspace</p>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className={noContentPadding ? 'ai-grid-bg min-w-0 flex-1' : 'ai-grid-bg min-w-0 flex-1 px-6 py-7 lg:px-8'}>
          {children}
        </main>
      </div>
    </div>
  );
}

type WorkspaceDashboardProps = {
  screen: WorkspaceTab;
  profile: BusinessProfile;
  connections: ConnectionsState;
  theme: ThemeMode;
  isDark: boolean;
  onChangeTheme: (mode: ThemeMode) => void;
  onUpdateProfile: (patch: Partial<BusinessProfile>) => void;
  onToggleConnection: (channel: keyof ConnectionsState) => void;
  onNavigate: (screen: RouteScreen) => void;
};

export function WorkspaceDashboard({
  screen,
  profile,
  connections,
  theme,
  isDark,
  onChangeTheme,
  onUpdateProfile,
  onToggleConnection,
  onNavigate,
}: WorkspaceDashboardProps) {
  const [approvalStatus, setApprovalStatus] = useState<'pending' | 'approved' | 'hold'>('pending');
  const [isCompact, setIsCompact] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [simCallOpen, setSimCallOpen] = useState(false);
  const [settingsSection, setSettingsSection] = useState<SettingsSectionId>('profile');
  const [autonomyLevel, setAutonomyLevel] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem('amara_autonomy_level');
      if (raw !== null) {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 100) return parsed;
      }
    }
    return 88;
  });

  const handleChangeAutonomy = (val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    setAutonomyLevel(clamped);
    try {
      window.localStorage.setItem('amara_autonomy_level', String(clamped));
    } catch {
      // Ignore storage errors
    }
  };

  const openSettingsSection = (section: SettingsSectionId) => {
    setSettingsSection(section);
    onNavigate('dashboard-settings');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const pendingApprovalsCount = approvalStatus === 'approved' ? 0 : 1;

  const helpButton = (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={() => setSimCallOpen(true)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-1.5 text-[12px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20"
      >
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
        <span>Simulate Call</span>
      </button>
      <button
        type="button"
        onClick={() => onNavigate('dashboard-guide')}
        className="cursor-pointer text-[13.5px] font-medium text-[#062f65] hover:opacity-75"
      >
        Help
      </button>
    </div>
  );

  const shellProps = {
    businessName: profile.name,
    pendingApprovalsCount,
    isCompact,
    isDark,
    isSolar: theme === 'Solar',
    autonomyLevel,
    onChangeAutonomy: handleChangeAutonomy,
    onToggleCompact: () => setIsCompact((prev) => !prev),
    onOpenCommandPalette: () => setPaletteOpen(true),
    onOpenSettingsSection: openSettingsSection,
    onNavigate,
  };

  const renderScreen = () => {
    if (screen === 'dashboard-home') {
      return (
        <WorkspaceShell activeTab="dashboard-home" breadcrumbLabel="Amara Hub" rightAction={helpButton} {...shellProps}>
          <HomeConversationScreen
            businessName={profile.name}
            autonomyLevel={autonomyLevel}
            onChangeAutonomy={handleChangeAutonomy}
            onNavigate={onNavigate}
            onOpenSettingsSection={openSettingsSection}
          />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-guide') {
      return (
        <WorkspaceShell activeTab="dashboard-guide" breadcrumbLabel="Guide" rightAction={helpButton} {...shellProps}>
          <GuideDocumentationScreen />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-settings') {
      return (
        <WorkspaceShell activeTab="dashboard-settings" breadcrumbLabel="Settings" rightAction={helpButton} {...shellProps}>
          <SettingsScreen
            profile={profile}
            connections={connections}
            theme={theme}
            autonomyLevel={autonomyLevel}
            onChangeAutonomy={handleChangeAutonomy}
            initialSection={settingsSection}
            onChangeTheme={onChangeTheme}
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onUpdateProfile={onUpdateProfile}
            onToggleConnection={onToggleConnection}
            onNavigate={onNavigate}
          />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-analytics') {
      return (
        <WorkspaceShell activeTab="dashboard-analytics" breadcrumbLabel="Dashboard" rightAction={helpButton} {...shellProps}>
          <DashboardAnalyticsScreen
            onNavigate={onNavigate}
            onOpenSettingsSection={openSettingsSection}
          />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-calls') {
      return (
        <WorkspaceShell activeTab="dashboard-calls" breadcrumbLabel="Call history" rightAction={helpButton} {...shellProps}>
          <CallHistoryScreen />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-whatsapp') {
      return (
        <WorkspaceShell activeTab="dashboard-whatsapp" breadcrumbLabel="WhatsApp chats" rightAction={helpButton} {...shellProps}>
          <WhatsAppChatsScreen />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-sequences') {
      return (
        <WorkspaceShell activeTab="dashboard-sequences" breadcrumbLabel="Call sequences" rightAction={helpButton} {...shellProps}>
          <CallSequencesScreen />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-contacts') {
      return (
        <WorkspaceShell activeTab="dashboard-contacts" breadcrumbLabel="Contacts" rightAction={helpButton} {...shellProps}>
          <ContactsScreen />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-subaccounts') {
      return (
        <WorkspaceShell activeTab="dashboard-subaccounts" breadcrumbLabel="Sub-accounts" rightAction={helpButton} {...shellProps}>
          <SubAccountsScreen businessName={profile.name} />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-agents') {
      return (
        <WorkspaceShell activeTab="dashboard-agents" breadcrumbLabel="Agent builder" rightAction={helpButton} {...shellProps}>
          <AgentBuilderScreen businessName={profile.name} />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-calendars') {
      return (
        <WorkspaceShell activeTab="dashboard-calendars" breadcrumbLabel="Calendars" rightAction={helpButton} {...shellProps}>
          <CalendarsScreen businessName={profile.name} onNavigate={onNavigate} />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-numbers') {
      return (
        <WorkspaceShell activeTab="dashboard-numbers" breadcrumbLabel="Phone numbers" rightAction={helpButton} {...shellProps}>
          <PhoneNumbersScreen onNavigate={onNavigate} />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-approvals') {
      return (
        <WorkspaceShell activeTab="dashboard-approvals" breadcrumbLabel="Actions" rightAction={helpButton} {...shellProps}>
          <ApprovalsScreen
            businessName={profile.name}
            approvalStatus={approvalStatus}
            onApprove={() => setApprovalStatus('approved')}
            onHold={() => setApprovalStatus('hold')}
            onReset={() => setApprovalStatus('pending')}
            onNavigate={onNavigate}
          />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-billing') {
      return (
        <WorkspaceShell activeTab="dashboard-billing" breadcrumbLabel="Billing" rightAction={helpButton} {...shellProps}>
          <BillingScreen onNavigate={onNavigate} />
        </WorkspaceShell>
      );
    }

    return (
      <WorkspaceShell activeTab="dashboard-home" breadcrumbLabel="Amara Hub" rightAction={helpButton} {...shellProps}>
        <HomeConversationScreen
          businessName={profile.name}
          autonomyLevel={autonomyLevel}
          onChangeAutonomy={handleChangeAutonomy}
          onNavigate={onNavigate}
          onOpenSettingsSection={openSettingsSection}
        />
      </WorkspaceShell>
    );
  };

  const routeFallback = (
    <div className="flex min-h-[320px] items-center justify-center">
      <div className="ai-glass-card flex items-center gap-3 rounded-full px-5 py-2.5">
        <AiWaveform active bars={6} colorClass="bg-[#2563eb]" heightClass="h-4" />
        <span className="font-mono text-[11.5px] font-semibold text-[#4b5e76]">Loading workspace view…</span>
      </div>
    </div>
  );

  return (
    <>
      <Suspense fallback={routeFallback}>{renderScreen()}</Suspense>
      <CommandPaletteModal
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelect={onNavigate}
        onSimulateCall={() => setSimCallOpen(true)}
        onChangeTheme={onChangeTheme}
        onOpenAutonomyConfig={() => openSettingsSection('configuration')}
      />
      <LiveCallSimulatorModal
        open={simCallOpen}
        onClose={() => setSimCallOpen(false)}
        onViewCallHistory={() => onNavigate('dashboard-calls')}
      />
    </>
  );
}
