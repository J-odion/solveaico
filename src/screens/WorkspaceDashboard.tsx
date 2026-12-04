import { useEffect, useState, type ReactNode } from 'react';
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
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import { WorkspaceProvider, useWorkspace } from '../context/WorkspaceContext';
import { HomeConversationScreen } from './HomeConversationScreen';
import { ApprovalsScreen } from './ApprovalsScreen';
import { BillingScreen } from './BillingScreen';
import { DashboardAnalyticsScreen } from './DashboardAnalyticsScreen';
import { CallHistoryScreen } from './CallHistoryScreen';
import { WhatsAppChatsScreen } from './WhatsAppChatsScreen';
import { CallSequencesScreen } from './CallSequencesScreen';
import { ContactsScreen } from './ContactsScreen';
import { RoadmapScreen } from './RoadmapScreen';
import { SubAccountsScreen } from './SubAccountsScreen';
import { AgentBuilderScreen } from './AgentBuilderScreen';
import { CalendarsScreen } from './CalendarsScreen';
import { PhoneNumbersScreen } from './PhoneNumbersScreen';
import { SettingsScreen, type SettingsSectionId } from './SettingsScreen';
import { GuideDocumentationScreen } from './GuideDocumentationScreen';
import type { BusinessProfile, ConnectionsState, RouteScreen, ThemeMode } from '../types/app';

export type WorkspaceTab =
  | 'dashboard-home'
  | 'dashboard-analytics'
  | 'dashboard-approvals'
  | 'dashboard-billing'
  | 'dashboard-calls'
  | 'dashboard-whatsapp'
  | 'dashboard-sequences'
  | 'dashboard-contacts'
  | 'dashboard-roadmap'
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
  onToggleCompact: () => void;
  onOpenCommandPalette: () => void;
  onOpenSettingsSection: (section: SettingsSectionId) => void;
  rightAction: ReactNode;
  onNavigate: (screen: RouteScreen) => void;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { autonomyTier, autonomyLevel, pendingApprovalsCount: livePending } = useWorkspace();
  const badgeCount = livePending || pendingApprovalsCount;

  const navGroups: {
    group: string;
    items: { id: WorkspaceTab; iconSrc: string; label: string; badge?: number }[];
  }[] = [
    {
      group: 'Command',
      items: [
        { id: 'dashboard-home', iconSrc: imgHomeIcon, label: 'Amara Hub' },
        {
          id: 'dashboard-approvals',
          iconSrc: imgApprovalIcon,
          label: 'Approvals',
          badge: badgeCount > 0 ? badgeCount : undefined,
        },
        { id: 'dashboard-analytics', iconSrc: imgDashboardIcon, label: 'Insights' },
      ],
    },
    {
      group: 'Conversations',
      items: [
        { id: 'dashboard-calls', iconSrc: imgCallsIcon, label: 'Calls' },
        { id: 'dashboard-whatsapp', iconSrc: imgConversationIcon, label: 'WhatsApp' },
        { id: 'dashboard-calendars', iconSrc: imgCalendarIcon, label: 'Calendars' },
      ],
    },
    {
      group: 'Operations',
      items: [
        { id: 'dashboard-contacts', iconSrc: imgContactsIcon, label: 'Contacts' },
        { id: 'dashboard-sequences', iconSrc: imgRoadmapIcon, label: 'Sequences' },
        { id: 'dashboard-agents', iconSrc: imgAgentsIcon, label: 'Agents' },
        { id: 'dashboard-numbers', iconSrc: imgCallsIcon, label: 'Numbers' },
      ],
    },
    {
      group: 'Workspace',
      items: [
        { id: 'dashboard-subaccounts', iconSrc: imgAccountsIcon, label: 'Workspaces' },
        { id: 'dashboard-billing', iconSrc: imgBillingIcon, label: 'Billing' },
        { id: 'dashboard-roadmap', iconSrc: imgRoadmapIcon, label: 'Roadmap' },
        { id: 'dashboard-settings', iconSrc: imgSettingsIcon, label: 'Settings' },
      ],
    },
  ];
  const navItems = navGroups.flatMap((g) => g.items);

  const noContentPadding = activeTab === 'dashboard-settings' || activeTab === 'dashboard-guide';

  return (
    <div className={`relative min-h-screen w-full bg-white text-[#062f65] ${isDark ? 'theme-dark' : ''}`}>
      <SubtleConnectionBackdrop />
      <header className="sticky top-0 z-30 w-full border-b border-[#dde5ef] bg-white">
        <div className="flex h-[88px] w-full items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 lg:gap-10">
            <div className="flex w-[124px] shrink-0 items-center sm:w-[142px] lg:w-[200px]">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="relative h-[46px] w-[124px] shrink-0 cursor-pointer sm:h-[52px] sm:w-[142px]"
              >
                <img alt="Solve AI" className="h-full w-full object-cover" src={imgOfficialSolveAiLogo} />
              </button>
            </div>
            <p className="hidden text-[13px] text-[#536477] sm:block whitespace-pre-wrap">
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
                <span>🎁</span>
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
                <span>↩</span>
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
          <div className="absolute inset-x-0 top-[88px] z-40 max-h-[calc(100vh-88px)] overflow-y-auto border-b border-[#dde5ef] bg-white px-4 py-4 shadow-xl lg:hidden">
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
                      isActive ? 'bg-[#e8f0fb] font-medium text-[#062f65]' : 'text-[#062f65] hover:bg-[#f0f4f9]'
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
          className={`hidden shrink-0 flex-col justify-between border-r border-[#dde5ef] bg-[#f0f4f9] px-2 py-3 transition-all duration-200 lg:sticky lg:top-[88px] lg:z-50 lg:flex lg:h-[calc(100vh-88px)] lg:overflow-visible ${
            isCompact ? 'lg:w-[58px]' : 'lg:w-[196px]'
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
                <div key={grp.group} className="flex flex-col gap-0.5">
                  {!isCompact && (
                    <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#536477]/80">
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
                        className={`group relative flex h-[32px] shrink-0 cursor-pointer items-center rounded-[7px] text-left text-[12.5px] transition-colors ${
                          isCompact ? 'justify-center px-0 lg:w-full' : 'justify-between px-2.5'
                        } ${
                          isActive
                            ? 'bg-[#e8f0fb] font-semibold text-[#062f65]'
                            : 'bg-transparent font-normal text-[#062f65] hover:bg-white/70'
                        }`}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-[7px] hidden h-[18px] w-[3px] rounded-r bg-[#062f65] lg:block" />
                        )}
                        <span className="flex items-center gap-2.5">
                          <img alt="" className="size-[15px] shrink-0" src={item.iconSrc} />
                          {!isCompact && <span className="whitespace-nowrap">{item.label}</span>}
                        </span>
                        {!isCompact && item.badge !== undefined && (
                          <span className="rounded-full bg-[#062f65] px-1.5 py-0.2 text-[10px] font-bold text-white">
                            {item.badge}
                          </span>
                        )}

                        {isCompact && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute left-full z-[9999] ml-3 hidden whitespace-nowrap rounded-[6px] bg-[#062f65] px-2.5 py-1.5 text-[12px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block"
                          >
                            {item.label}
                            {item.badge !== undefined ? ` (${item.badge})` : ''}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>

            {!isCompact && (
              <div className="mt-5 hidden rounded-[12px] border border-[#dde5ef] bg-white p-3.5 lg:block">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#062f65]">
                    <span className="amara-pulse inline-block size-[7px] rounded-full bg-emerald-500" />
                    AMARA ACTIVE
                  </span>
                  <span className="rounded-full bg-[#ecfdf5] px-2 py-0.5 text-[10px] font-semibold text-[#065f46]">
                    {autonomyTier} · {autonomyLevel}%
                  </span>
                </div>
                <p className="mt-2 text-[11.5px] leading-[1.4] text-[#536477]">
                  Amara configures routine workflows automatically and pauses for your approval on exceptions.
                </p>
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
                <span>🎁</span>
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
                <span>↩</span>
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
        <main className={noContentPadding ? 'min-w-0 flex-1' : 'min-w-0 flex-1 px-6 py-7 lg:px-8'}>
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

export function WorkspaceDashboard(props: WorkspaceDashboardProps) {
  return (
    <WorkspaceProvider businessName={props.profile.name}>
      <WorkspaceDashboardInner {...props} />
    </WorkspaceProvider>
  );
}

function WorkspaceDashboardInner({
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
  const [settingsSection, setSettingsSection] = useState<SettingsSectionId>('profile');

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
    <button
      type="button"
      onClick={() => onNavigate('dashboard-guide')}
      className="cursor-pointer text-[14px] font-medium text-[#062f65] hover:opacity-75"
    >
      Help &amp; support
    </button>
  );

  const shellProps = {
    businessName: profile.name,
    pendingApprovalsCount,
    isCompact,
    isDark,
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

    if (screen === 'dashboard-roadmap') {
      return (
        <WorkspaceShell activeTab="dashboard-roadmap" breadcrumbLabel="Roadmap" rightAction={helpButton} {...shellProps}>
          <RoadmapScreen />
        </WorkspaceShell>
      );
    }

    if (screen === 'dashboard-subaccounts') {
      return (
        <WorkspaceShell activeTab="dashboard-subaccounts" breadcrumbLabel="Workspaces" rightAction={helpButton} {...shellProps}>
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
        <WorkspaceShell activeTab="dashboard-approvals" breadcrumbLabel="Approvals" rightAction={helpButton} {...shellProps}>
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
          onNavigate={onNavigate}
          onOpenSettingsSection={openSettingsSection}
        />
      </WorkspaceShell>
    );
  };

  return (
    <>
      {renderScreen()}
      <CommandPaletteModal
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelect={onNavigate}
      />
    </>
  );
}
