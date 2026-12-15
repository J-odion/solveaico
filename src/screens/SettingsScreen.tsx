import { useEffect, useState } from 'react';
import imgApprovalIcon from '../assets/icon-approval-small.svg';
import { ActionButton } from '../components/ActionButton';
import { ThemedSelect } from '../components/ThemedSelect';
import { SettingsAgentsAndVoice } from './SettingsAgentsAndVoice';
import { SettingsApiMcpPage, SettingsConfigurationPage } from './SettingsAgencyPages';
import {
  SettingsReferEarnPage,
  SettingsUserManagementPage,
  SettingsWebhooksPage,
} from './SettingsRealignedPages';
import { SettingsNotificationsPage } from './SettingsNotificationsPage';
import type { BusinessProfile, ConnectionsState, RouteScreen } from '../types/app';

export type ThemeMode = 'Light' | 'Dark' | 'Solar' | 'System';

export type SettingsSectionId =
  | 'profile'
  | 'appearance'
  | 'command-palette'
  | 'security'
  | 'connected-apps'
  | 'refer-earn'
  | 'user-management'
  | 'reps'
  | 'api-mcp'
  | 'webhooks'
  | 'notifications'
  | 'agents'
  | 'connections'
  | 'configuration';

const ACCOUNT_ITEMS: { id: SettingsSectionId; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'appearance', label: 'Appearance' },
  { id: 'command-palette', label: 'Command Palette' },
  { id: 'security', label: 'Security' },
  { id: 'connected-apps', label: 'Connected Apps' },
  { id: 'refer-earn', label: 'Refer & Earn' },
];

const AGENCY_ITEMS: { id: SettingsSectionId; label: string }[] = [
  { id: 'user-management', label: 'User Management' },
  { id: 'reps', label: 'Reps' },
  { id: 'api-mcp', label: 'API & MCP' },
  { id: 'webhooks', label: 'Webhooks' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'agents', label: 'Agents' },
  { id: 'connections', label: 'Connections' },
  { id: 'configuration', label: 'Configuration' },
];

type SettingsScreenProps = {
  profile: BusinessProfile;
  connections: ConnectionsState;
  theme: ThemeMode;
  autonomyLevel: number;
  onChangeAutonomy: (val: number) => void;
  initialSection?: SettingsSectionId;
  onChangeTheme: (mode: ThemeMode) => void;
  onOpenCommandPalette: () => void;
  onUpdateProfile: (patch: Partial<BusinessProfile>) => void;
  onToggleConnection: (channel: keyof ConnectionsState) => void;
  onNavigate: (screen: RouteScreen) => void;
};

export function SettingsScreen({
  profile,
  connections,
  theme,
  autonomyLevel,
  onChangeAutonomy,
  initialSection,
  onChangeTheme,
  onOpenCommandPalette,
  onUpdateProfile,
  onToggleConnection,
  onNavigate,
}: SettingsScreenProps) {
  const [section, setSection] = useState<SettingsSectionId>(initialSection ?? 'profile');

  useEffect(() => {
    if (initialSection) setSection(initialSection);
  }, [initialSection]);
  const [firstName, setFirstName] = useState('Jaff');
  const [lastName, setLastName] = useState('Emmanuel');
  const [phone, setPhone] = useState('+234 916 262 2433');
  const [agencyName, setAgencyName] = useState(profile.name);
  const [newEmail, setNewEmail] = useState('');
  const [actionToast, setActionToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Appearance state
  const [startPage, setStartPage] = useState('Home');
  const [dashLang, setDashLang] = useState('English (default)');
  const [agencyLang, setAgencyLang] = useState('Default (English)');
  const [showSubPages, setShowSubPages] = useState(false);

  // Command palette settings state
  const [learnUsage, setLearnUsage] = useState(true);
  const [pinnedCommands, setPinnedCommands] = useState<string[]>([]);
  const [aliases, setAliases] = useState<{ alias: string; target: string }[]>([]);
  const [newAlias, setNewAlias] = useState('');

  // Security state
  const [twoFactor, setTwoFactor] = useState(false);
  const [passkeys, setPasskeys] = useState<string[]>([]);

  // Connected apps, reps, notifications
  const [connectedApps, setConnectedApps] = useState<Record<string, boolean>>({
    'Google Calendar': true,
    Slack: false,
    HubSpot: false,
    Twilio: false,
  });
  const [reps, setReps] = useState([{ name: 'Amara AI Rep', channel: 'Voice & Email', status: 'Active' }]);
  const [newRepName, setNewRepName] = useState('');

  const showToast = (type: 'success' | 'error', message: string) => {
    setActionToast({ type, message });
    setTimeout(() => {
      setActionToast((current) => (current?.message === message ? null : current));
    }, 3200);
  };

  const flashSaved = (msg: string) => showToast('success', msg);
  const flashFailed = (msg: string) => showToast('error', msg);

  return (
    <div className="flex min-h-[calc(100vh-88px)] flex-col md:flex-row" data-node-id="1:4535">
      {actionToast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 top-4 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-3 rounded-[10px] border px-4 py-2.5 text-[13px] font-medium shadow-lg backdrop-blur-sm ${
            actionToast.type === 'success'
              ? 'border-[#26734c]/30 bg-[#e8f4ed] text-[#14532d]'
              : 'border-[#dc2626]/30 bg-[#fef2f2] text-[#991b1b]'
          }`}
        >
          <span>{actionToast.type === 'success' ? '✓' : '✕'}</span>
          <span>{actionToast.message}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setActionToast(null)}
            className="ml-1 cursor-pointer opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* Settings Sub-navigation */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-b border-[#dbe4f0] bg-white/95 px-3 py-5 backdrop-blur-xs md:sticky md:top-[68px] md:h-[calc(100vh-68px)] md:w-[228px] md:overflow-y-auto md:border-b-0 md:border-r">
        <div>
          <p className="px-2.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2563eb]">SETTINGS</p>

          <p className="mt-5 px-2.5 text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">Account</p>
          <div className="mt-2 flex flex-row gap-1 overflow-x-auto md:flex-col">
            {ACCOUNT_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex h-[36px] shrink-0 cursor-pointer items-center gap-2.5 rounded-[8px] px-3 text-left text-[13px] transition-colors ${
                    active ? 'bg-[#eff6ff] font-semibold text-[#041e42]' : 'text-[#041e42] hover:bg-[#f4f7fb]'
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${active ? 'bg-[#2563eb]' : 'bg-current opacity-40'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 px-2.5 text-[11px] font-bold uppercase tracking-wider text-[#4b5e76]">Workspace &amp; AI</p>
          <div className="mt-2 flex flex-row gap-1 overflow-x-auto md:flex-col">
            {AGENCY_ITEMS.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex h-[36px] shrink-0 cursor-pointer items-center gap-2.5 rounded-[8px] px-3 text-left text-[13px] transition-colors ${
                    active ? 'bg-[#eff6ff] font-semibold text-[#041e42]' : 'text-[#041e42] hover:bg-[#f4f7fb]'
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${active ? 'bg-[#2563eb]' : 'bg-current opacity-40'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 hidden border-t border-[#dbe4f0] pt-4 md:block">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-3 py-2 text-left text-[13px] font-medium text-[#4b5e76] hover:bg-[#f4f7fb] hover:text-[#041e42]"
          >
            <svg className="size-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Log out</span>
          </button>
        </div>
      </aside>

      {/* Settings Content */}
      <div className="ai-grid-bg min-w-0 flex-1 bg-white/70 px-6 py-7 md:px-8">
        {section === 'profile' && (
          <div>
            <h1 className="text-[30px] font-medium leading-[1.3] text-[#062f65]">Profile</h1>
            <p className="mt-1 text-[14px] text-[#536477]">
              Your name and the account you are signed in with.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="flex flex-col gap-6 xl:col-span-8">
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[18px] font-medium text-[#062f65]">Personal details</h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-medium text-[#062f65]">First name</span>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-medium text-[#062f65]">Last name</span>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                      />
                    </label>
                  </div>
                  <label className="mt-4 flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#062f65]">Phone number</span>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                    />
                  </label>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#dde5ef] pt-4">
                    <p className="text-[12px] text-[#536477]">
                      Leave both names blank to go by your email address.
                    </p>
                    <ActionButton
                      label="Save"
                      arrow="↗"
                      variant="navy"
                      onClick={() => flashSaved('Personal details saved')}
                    />
                  </div>
                </div>

                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="text-[18px] font-medium text-[#062f65]">Agency name</h2>
                      <p className="mt-1 text-[13px] text-[#536477]">
                        The name everyone in your agency sees.
                      </p>
                    </div>
                    <input
                      type="text"
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      className="h-[42px] w-full rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65] sm:w-[280px]"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#dde5ef] pt-4">
                    <p className="text-[12px] text-[#536477]">
                      Leave it empty to use the name your account started with.
                    </p>
                    <ActionButton
                      label="Save"
                      arrow="↗"
                      variant="navy"
                      onClick={() => {
                        if (agencyName.trim()) onUpdateProfile({ name: agencyName.trim() });
                        flashSaved('Workspace name updated');
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[18px] font-medium text-[#062f65]">Change your sign-in email</h2>
                  <p className="mt-1 text-[13px] text-[#536477]">
                    Currently emmyjaff22@gmail.com. I’ll confirm the new address before switching.
                  </p>
                  <label className="mt-4 flex flex-col gap-1.5">
                    <span className="text-[13px] font-medium text-[#062f65]">New email address</span>
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="Enter your new email address"
                      className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65]"
                    />
                  </label>
                  <div className="mt-4 flex justify-end">
                    <ActionButton
                      label="Send confirmation"
                      arrow="↗"
                      variant="outline"
                      onClick={() => flashSaved('Confirmation link sent to new email')}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-6 xl:col-span-4">
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[18px] font-medium text-[#062f65]">Your account</h2>
                  <div className="mt-5">
                    <p className="text-[12px] text-[#536477]">Email address</p>
                    <p className="mt-1 text-[14px] font-medium text-[#062f65]">emmyjaff22@gmail.com</p>
                  </div>
                  <div className="my-4 h-px bg-[#dde5ef]" />
                  <div>
                    <p className="text-[12px] text-[#536477]">Role</p>
                    <p className="mt-1 text-[14px] font-medium text-[#062f65]">Agency Admin</p>
                  </div>
                  <div className="mt-4">
                    <p className="text-[12px] text-[#536477]">Project</p>
                    <p className="mt-1 text-[14px] font-medium text-[#062f65]">{profile.name}</p>
                  </div>
                  <p className="mt-5 text-[12px] leading-[1.4] text-[#536477]">
                    Only a platform admin can change your role or project assignment.
                  </p>
                </div>

                <div className="rounded-[12px] bg-[#f0f4f9] p-6">
                  <img alt="" className="size-[22px]" src={imgApprovalIcon} />
                  <h3 className="mt-4 text-[17px] font-medium text-[#062f65]">Your details stay yours</h3>
                  <p className="mt-2 text-[13px] leading-[1.4] text-[#536477]">
                    Keep your account information current so important approvals and notifications reach you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'appearance' && (
          <div data-node-id="1:4705">
            <h1 className="text-[30px] font-medium text-[#062f65]">Appearance</h1>
            <p className="mt-1 text-[14px] text-[#536477]">Make Solve feel like your workspace.</p>

            {/* Colour theme */}
            <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
              <h2 className="text-[18px] font-medium text-[#062f65]">Colour theme</h2>
              <p className="mt-1 text-[13px] text-[#536477]">Choose how Solve looks on this device.</p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {(['Light', 'Dark', 'Solar', 'System'] as const).map((mode) => {
                  const selected = theme === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        onChangeTheme(mode);
                        flashSaved(`Theme switched to ${mode}`);
                      }}
                      className="cursor-pointer text-left"
                    >
                      {/* Mini UI Preview */}
                      <div
                        className={`relative h-[124px] overflow-hidden rounded-[12px] border-2 transition-all ${
                          selected ? 'border-[#2563eb]' : 'border-[#dbe4f0]'
                        } ${
                          mode === 'Dark'
                            ? 'bg-[#071120]'
                            : mode === 'Solar'
                              ? 'bg-[#fffbeb]'
                              : 'bg-white'
                        }`}
                      >
                        <div
                          className={`absolute inset-y-0 left-0 w-[56px] p-3 ${
                            mode === 'Dark'
                              ? 'bg-[#10213c]'
                              : mode === 'Solar'
                                ? 'bg-[#fef3c7]'
                                : 'bg-[#f4f7fb]'
                          }`}
                        >
                          <div className={`h-1 w-8 rounded ${mode === 'Solar' ? 'bg-[#b45309]/50' : 'bg-[#536477]/40'}`} />
                          <div className={`mt-3 h-1 w-7 rounded ${mode === 'Solar' ? 'bg-[#b45309]/35' : 'bg-[#536477]/30'}`} />
                          <div className={`mt-3 h-1 w-6 rounded ${mode === 'Solar' ? 'bg-[#b45309]/35' : 'bg-[#536477]/30'}`} />
                        </div>
                        <div className="ml-[56px] p-4">
                          <div className={`h-1 w-24 rounded ${mode === 'Solar' ? 'bg-[#78350f]/45' : 'bg-[#536477]/40'}`} />
                          <div className={`mt-2.5 h-1 w-20 rounded ${mode === 'Solar' ? 'bg-[#78350f]/25' : 'bg-[#536477]/25'}`} />
                          <div className={`mt-2.5 h-1 w-16 rounded ${mode === 'Solar' ? 'bg-[#78350f]/25' : 'bg-[#536477]/25'}`} />
                          <div className={`mt-7 h-4 w-12 rounded ${mode === 'Solar' ? 'bg-[#d97706]' : 'bg-[#2563eb]'}`} />
                        </div>
                        {mode === 'System' && (
                          <div className="absolute inset-y-0 right-0 w-1/2 bg-[#071120] p-4">
                            <div className="h-1 w-16 rounded bg-white/35" />
                            <div className="mt-2.5 h-1 w-14 rounded bg-white/20" />
                            <div className="mt-2.5 h-1 w-10 rounded bg-white/20" />
                          </div>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex size-4 items-center justify-center rounded-full border ${
                              selected ? 'border-[#2563eb]' : 'border-[#536477]'
                            }`}
                          >
                            {selected && <span className="size-2 rounded-full bg-[#2563eb]" />}
                          </span>
                          <span className="text-[13.5px] font-semibold text-[#041e42]">
                            {mode === 'Solar' ? 'Solar (Yellow)' : mode}
                          </span>
                        </div>
                        {selected && (
                          <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 text-[10.5px] font-semibold text-[#1d4ed8]">
                            Active
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="flex flex-col gap-6 xl:col-span-8">
                {/* Workspace preferences */}
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[18px] font-medium text-[#062f65]">Workspace preferences</h2>

                  <div className="mt-5 divide-y divide-[#dde5ef]">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
                      <div>
                        <p className="text-[15px] font-medium text-[#062f65]">Start page</p>
                        <p className="text-[13px] text-[#536477]">The page that opens when you sign in.</p>
                      </div>
                      <ThemedSelect
                        ariaLabel="Start page"
                        value={startPage}
                        options={['Home', 'Dashboard', 'Agent', 'Calls']}
                        onChange={(val) => {
                          setStartPage(val);
                          flashSaved(`Start page set to ${val}`);
                        }}
                        className="w-[220px]"
                        fullWidth
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                      <div>
                        <p className="text-[15px] font-medium text-[#062f65]">Language</p>
                        <p className="text-[13px] text-[#536477]">The language of your dashboard.</p>
                      </div>
                      <ThemedSelect
                        ariaLabel="Language"
                        value={dashLang}
                        options={['English (default)', 'Nigerian Pidgin', 'Yoruba']}
                        onChange={(val) => {
                          setDashLang(val);
                          flashSaved(`Dashboard language set to ${val}`);
                        }}
                        className="w-[220px]"
                        fullWidth
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                      <div>
                        <p className="text-[15px] font-medium text-[#062f65]">Agency language</p>
                        <p className="text-[13px] text-[#536477]">The default for your team and sub-accounts.</p>
                      </div>
                      <ThemedSelect
                        ariaLabel="Agency language"
                        value={agencyLang}
                        options={['Default (English)', 'Nigerian Pidgin']}
                        onChange={(val) => {
                          setAgencyLang(val);
                          flashSaved(`Agency language set to ${val}`);
                        }}
                        className="w-[220px]"
                        fullWidth
                      />
                    </div>
                  </div>
                </div>

                {/* Sub-account pages */}
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-[17px] font-medium text-[#062f65]">Sub-account pages</h2>
                      <p className="mt-1 text-[13px] text-[#536477]">
                        Choose which pages appear in their menu.
                      </p>
                    </div>
                    <ActionButton
                      label={showSubPages ? 'Done' : 'Manage'}
                      arrow="→"
                      variant="outline"
                      onClick={() => setShowSubPages((v) => !v)}
                    />
                  </div>
                  {showSubPages && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#dde5ef] pt-4">
                      {['Dashboard', 'Call history', 'Contacts', 'Calendars', 'Phone numbers'].map((p) => (
                        <span
                          key={p}
                          className="rounded-full bg-[#f0f4f9] px-3 py-1 text-[12px] font-medium text-[#062f65]"
                        >
                          ✓ {p}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="xl:col-span-4">
                <div className="rounded-[12px] bg-[#f0f4f9] p-6">
                  <h3 className="text-[19px] font-medium text-[#062f65]">A workspace that follows you</h3>
                  <p className="mt-5 text-[11px] font-bold text-[#536477]">ON THIS DEVICE</p>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-[#536477]">
                    Your colour theme is saved to this browser so every visit matches your preference.
                  </p>
                  <p className="mt-5 text-[11px] font-bold text-[#536477]">ON EVERY DEVICE</p>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-[#536477]">
                    Your start page and language preferences follow your account wherever you sign in.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'command-palette' && (
          <div data-node-id="1:4906">
            <h1 className="text-[30px] font-medium text-[#062f65]">Command palette</h1>
            <p className="mt-1 text-[14px] text-[#536477]">Your fastest route from intent to action.</p>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="flex flex-col gap-5 xl:col-span-8">
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-[18px] font-medium text-[#062f65]">Learn from what you use</h2>
                      <p className="mt-2 text-[14px] text-[#536477]">
                        Put your most-used pages and actions at the top of the command palette.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLearnUsage((v) => !v);
                        flashSaved('Command palette learning updated');
                      }}
                      className={`h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full p-0.5 transition-colors ${
                        learnUsage ? 'bg-[#062f65]' : 'bg-[#dde5ef]'
                      }`}
                    >
                      <span
                        className={`block size-[20px] rounded-full bg-white transition-transform ${
                          learnUsage ? 'translate-x-[18px]' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#dde5ef] pt-4">
                    <p className="text-[13px] text-[#536477]">Suggestion history lives in this browser only.</p>
                    <ActionButton
                      label="Clear history"
                      arrow="→"
                      variant="outline"
                      onClick={() => flashSaved('Suggestion history cleared')}
                    />
                  </div>
                </div>

                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[17px] font-medium text-[#062f65]">Pinned</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setPinnedCommands((p) =>
                          p.includes('Business configuration') ? p : [...p, 'Business configuration']
                        )
                      }
                      className="cursor-pointer text-[12px] font-medium text-[#062f65] hover:underline"
                    >
                      + Pin Configuration
                    </button>
                  </div>
                  {pinnedCommands.length === 0 ? (
                    <p className="mt-3 text-[14px] text-[#536477]">
                      Nothing pinned yet. Select a row in the palette and press ⌘↵ to pin it.
                    </p>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {pinnedCommands.map((cmd) => (
                        <span
                          key={cmd}
                          className="rounded-full bg-[#f0f4f9] px-3 py-1 text-[12px] font-medium text-[#062f65]"
                        >
                          📌 {cmd}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="mt-4 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
                    Pinned rows sit above everything else in the palette.
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[17px] font-medium text-[#062f65]">Aliases</h2>
                  <form
                    className="mt-3 flex flex-wrap gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newAlias.trim()) return;
                      setAliases((p) => [...p, { alias: newAlias.trim(), target: 'Business configuration' }]);
                      setNewAlias('');
                      flashSaved('Alias added');
                    }}
                  >
                    <input
                      type="text"
                      value={newAlias}
                      onChange={(e) => setNewAlias(e.target.value)}
                      placeholder="Add short alias (e.g. cfg)…"
                      className="h-[38px] flex-1 rounded-[8px] border border-[#dde5ef] px-3 text-[13px] outline-none focus:border-[#062f65]"
                    />
                    <ActionButton type="submit" label="Add alias" arrow="↗" variant="outline" />
                  </form>
                  {aliases.length === 0 ? (
                    <p className="mt-3 text-[13px] text-[#536477]">No aliases yet.</p>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {aliases.map((a) => (
                        <span
                          key={a.alias}
                          className="rounded-[6px] bg-[#f0f4f9] px-2.5 py-1 text-[12px] text-[#062f65]"
                        >
                          <code>{a.alias}</code> → {a.target}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[17px] font-medium text-[#062f65]">Shortcuts</h2>
                  <p className="mt-2 text-[14px] text-[#536477]">
                    No shortcuts yet. Select a page or command in the palette to record a shortcut.
                  </p>
                  <p className="mt-4 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
                    Shortcuts run from anywhere in Solve.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-5 xl:col-span-4">
                <div className="rounded-[12px] bg-[#f0f4f9] p-6">
                  <h3 className="text-[20px] font-medium text-[#062f65]">A shortcut to everything</h3>
                  <p className="mt-4 text-[13px] text-[#536477]">Open the command palette</p>
                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="mt-3 inline-flex cursor-pointer items-center justify-center rounded-[10px] border border-[#dde5ef] bg-white px-6 py-3 text-[22px] font-medium text-[#062f65] shadow-xs hover:bg-[#eff6ff]"
                  >
                    ⌘ K
                  </button>
                  <p className="mt-4 text-[13px] leading-[1.45] text-[#536477]">
                    Search a page, find a command, or jump straight to Business configuration.
                  </p>
                </div>

                <div className="rounded-[12px] bg-[#f0f4f9] p-6">
                  <h3 className="text-[18px] font-medium text-[#062f65]">When a shortcut is taken</h3>
                  <p className="mt-2 text-[13px] text-[#536477]">
                    Try Hyper: Control + Option + Shift + Command.
                  </p>
                  <h4 className="mt-5 text-[15px] font-medium text-[#062f65]">Keep shortcuts dependable</h4>
                  <p className="mt-1.5 text-[13px] leading-[1.45] text-[#536477]">
                    Agents, sub-accounts and contacts cannot take over a global navigation shortcut.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'security' && (
          <div data-node-id="1:5074">
            <h1 className="text-[30px] font-medium text-[#062f65]">Security</h1>
            <p className="mt-1 text-[14px] text-[#536477]">
              Manage how you sign in and keep your account protected.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
              <div className="flex flex-col gap-5 xl:col-span-8">
                {/* Sign-in methods */}
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[18px] font-medium text-[#062f65]">Sign-in methods</h2>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[15px] font-medium text-[#062f65]">Email and password</p>
                      <p className="text-[13px] text-[#536477]">emmyjaff22@gmail.com</p>
                    </div>
                    <span className="rounded-full bg-[#f0f4f9] px-3 py-1 text-[12px] font-medium text-[#536477]">
                      Not set
                    </span>
                  </div>
                  <div className="my-4 h-px bg-[#dde5ef]" />
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[15px] font-medium text-[#062f65]">Google</p>
                      <p className="text-[13px] text-[#536477]">
                        Sign in with your Google account instead of a password.
                      </p>
                    </div>
                    <span className="rounded-full bg-[#e8f4ed] px-3 py-1 text-[12px] font-medium text-[#26734c]">
                      Connected
                    </span>
                  </div>
                </div>

                {/* Two-factor */}
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <h2 className="text-[18px] font-medium text-[#062f65]">Two-factor authentication</h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          twoFactor ? 'bg-[#e8f4ed] text-[#26734c]' : 'bg-[#f0f4f9] text-[#536477]'
                        }`}
                      >
                        {twoFactor ? 'On' : 'Off'}
                      </span>
                    </div>
                    <ActionButton
                      label={twoFactor ? 'Disable' : 'Enable'}
                      arrow="↗"
                      variant={twoFactor ? 'outline' : 'navy'}
                      onClick={() => {
                        setTwoFactor((v) => !v);
                        flashSaved(twoFactor ? 'Two-factor disabled' : 'Two-factor authentication enabled');
                      }}
                    />
                  </div>
                  <p className="mt-3 text-[14px] text-[#536477]">
                    Add a six-digit code from an authenticator app whenever you sign in.
                  </p>
                </div>

                {/* Passkeys */}
                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h2 className="text-[18px] font-medium text-[#062f65]">Passkeys</h2>
                  {passkeys.length === 0 ? (
                    <p className="mt-2 text-[14px] text-[#536477]">
                      No passkeys yet. Add one to sign in without typing a password.
                    </p>
                  ) : (
                    <div className="mt-3 flex flex-col gap-2">
                      {passkeys.map((pk) => (
                        <div key={pk} className="rounded-[8px] bg-[#f0f4f9] px-3.5 py-2 text-[13px] text-[#062f65]">
                          🔑 {pk}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#dde5ef] pt-4">
                    <p className="text-[13px] text-[#536477]">Use your fingerprint, face or a security key.</p>
                    <ActionButton
                      label="Add a passkey"
                      arrow="↗"
                      variant="outline"
                      onClick={() => {
                        setPasskeys((p) => [...p, `MacBook Pro Touch ID (${p.length + 1})`]);
                        flashSaved('Passkey added');
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5 xl:col-span-4">
                <div className="rounded-[12px] bg-[#f0f4f9] p-6">
                  <h3 className="text-[19px] font-medium text-[#062f65]">Add an extra layer of protection</h3>
                  <p className="mt-2 text-[13px] leading-[1.45] text-[#536477]">
                    Turn on two-factor authentication to help keep your workspace secure.
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
                  <h3 className="text-[18px] font-medium text-[#062f65]">Active sessions</h3>
                  <p className="mt-4 text-[16px] font-medium text-[#062f65]">Chrome on macOS</p>
                  <span className="mt-2 inline-block rounded-full bg-[#e8f4ed] px-2.5 py-0.5 text-[11px] font-medium text-[#26734c]">
                    This device
                  </span>
                  <p className="mt-3 font-mono text-[13px] text-[#536477]">102.91.135.148</p>
                  <p className="mt-1 text-[12px] text-[#536477]">Last active 2m ago</p>
                  <p className="mt-4 border-t border-[#dde5ef] pt-3 text-[12px] text-[#536477]">
                    1 active session
                  </p>
                </div>

                <ActionButton
                  label="Sign out everywhere"
                  arrow="→"
                  variant="outline"
                  className="w-full justify-center"
                  onClick={() => flashSaved('Signed out of all other sessions')}
                />
              </div>
            </div>
          </div>
        )}

        {section === 'connected-apps' && (
          <div data-node-id="1:5254" className="max-w-[820px]">
            <h1 className="text-[30px] font-medium text-[#062f65]">Connected Apps</h1>
            <p className="mt-1 text-[14px] text-[#536477]">
              Connect the tools your team already uses so Amara stays in sync.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {Object.entries(connectedApps).map(([app, isConn]) => (
                <div
                  key={app}
                  className="flex items-center justify-between rounded-[12px] border border-[#dde5ef] bg-white p-5"
                >
                  <div>
                    <p className="text-[16px] font-medium text-[#062f65]">{app}</p>
                    <p className="text-[12px] text-[#536477]">{isConn ? 'Connected ✓' : 'Not connected'}</p>
                  </div>
                  <ActionButton
                    label={isConn ? 'Disconnect' : 'Connect'}
                    arrow="→"
                    variant={isConn ? 'navy' : 'outline'}
                    onClick={() => {
                      setConnectedApps((p) => ({ ...p, [app]: !isConn }));
                      flashSaved(`${app} ${isConn ? 'disconnected' : 'connected'}`);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'refer-earn' && <SettingsReferEarnPage onSaved={flashSaved} />}

        {section === 'user-management' && (
          <SettingsUserManagementPage businessName={profile.name} onSaved={flashSaved} />
        )}

        {section === 'reps' && (
          <div data-node-id="1:5710" className="max-w-[820px]">
            <h1 className="text-[30px] font-medium text-[#062f65]">Reps</h1>
            <p className="mt-1 text-[14px] text-[#536477]">
              Manage human-in-the-loop reps who receive warm transfers and approvals.
            </p>
            <form
              className="mt-6 flex flex-wrap gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!newRepName.trim()) return;
                setReps((p) => [...p, { name: newRepName.trim(), channel: 'Phone & Email', status: 'Active' }]);
                setNewRepName('');
                flashSaved('Rep added');
              }}
            >
              <input
                type="text"
                required
                value={newRepName}
                onChange={(e) => setNewRepName(e.target.value)}
                placeholder="Rep full name"
                className="h-[42px] flex-1 rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] outline-none focus:border-[#062f65]"
              />
              <ActionButton type="submit" label="Add a rep" arrow="↗" variant="navy" />
            </form>
            <div className="mt-5 divide-y divide-[#dde5ef] rounded-[12px] border border-[#dde5ef] bg-white">
              {reps.map((r) => (
                <div key={r.name} className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-[15px] font-medium text-[#062f65]">{r.name}</p>
                    <p className="text-[12px] text-[#536477]">{r.channel}</p>
                  </div>
                  <span className="rounded-full bg-[#e8f4ed] px-3 py-1 text-[12px] font-medium text-[#26734c]">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'api-mcp' && (
          <SettingsApiMcpPage
            onSaved={flashSaved}
            onNavigate={onNavigate}
            onSwitchSection={(s) => setSection(s)}
          />
        )}

        {section === 'webhooks' && <SettingsWebhooksPage onSaved={flashSaved} />}

        {section === 'notifications' && (
          <SettingsNotificationsPage
            onSaved={flashSaved}
            onFailed={flashFailed}
            onContactSupport={() => onNavigate('dashboard-guide')}
          />
        )}

        {section === 'agents' && <SettingsAgentsAndVoice onSaved={flashSaved} />}

        {section === 'connections' && (
          <div className="max-w-[920px]" data-node-id="1:1872">
            <p className="text-[11px] font-bold tracking-wider text-[#536477]">CONNECTIONS</p>
            <h1 className="mt-1 text-[30px] font-medium text-[#062f65]">Give Amara a way to help.</h1>
            <p className="mt-1 text-[14px] text-[#536477]">
              Connect only what you need. Amara takes care of the setup after you grant access.
            </p>

            <div className="mt-5 rounded-[12px] bg-[#eff6ff] px-5 py-4">
              <p className="text-[11px] font-bold text-[#536477]">START WITH ONE CHANNEL</p>
              <p className="mt-1 text-[15px] font-medium text-[#062f65]">
                Connect an inbox or business number so Amara can receive enquiries.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex flex-col gap-4 lg:col-span-8">
                {[
                  {
                    key: 'email' as const,
                    title: 'Email inbox',
                    badge: 'Gmail & Outlook',
                    desc: 'Receive customer emails and let Amara draft replies within your approval rules.',
                    buttonLabel: 'Connect inbox',
                  },
                  {
                    key: 'phone' as const,
                    title: 'Phone & Voice Line',
                    badge: 'Inbound & Outbound Calls',
                    desc: 'Answer incoming calls and handle follow-up voice calls automatically.',
                    buttonLabel: 'Connect number',
                  },
                  {
                    key: 'whatsapp' as const,
                    title: 'WhatsApp Business',
                    badge: 'Meta Cloud API · Chats & Voice Notes',
                    desc: 'Connect your WhatsApp Business number so Amara replies 24/7 and syncs chats.',
                    buttonLabel: 'Connect WhatsApp',
                  },
                  {
                    key: 'calendar' as const,
                    title: 'Calendar',
                    badge: 'Google, Apple & Cal.com',
                    desc: 'Let Amara check live availability and book consultations directly.',
                    buttonLabel: 'Connect calendar',
                  },
                ].map((card) => {
                  const isConnected = connections[card.key];
                  return (
                    <div
                      key={card.key}
                      className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#dde5ef] bg-white p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-[17px] font-medium text-[#062f65]">{card.title}</p>
                        <p className="mt-0.5 text-[12px] text-[#536477]">
                          {card.badge} · {isConnected ? 'Connected ✓' : 'Not connected'}
                        </p>
                        <p className="mt-2 text-[13px] text-[#536477]">{card.desc}</p>
                      </div>
                      <ActionButton
                        label={isConnected ? 'Disconnect' : card.buttonLabel}
                        arrow="→"
                        variant={isConnected ? 'navy' : 'outline'}
                        onClick={() => {
                          onToggleConnection(card.key);
                          flashSaved(
                            `${card.title} ${isConnected ? 'disconnected' : 'connected'}`
                          );
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="rounded-[12px] bg-[#f0f4f9] p-6 lg:col-span-4">
                <h2 className="text-[20px] font-medium text-[#062f65]">You stay in control.</h2>
                <p className="mt-2 text-[13px] leading-[1.45] text-[#536477]">
                  Amara will ask for permission before connecting any account.
                </p>
                <div className="mt-6 flex flex-col gap-4">
                  {[
                    { num: '01', title: 'Review access', desc: 'See what Amara needs and why.' },
                    { num: '02', title: 'Approve securely', desc: 'Authorize with your account provider.' },
                    { num: '03', title: 'Leave setup to Amara', desc: 'Disconnect whenever you want.' },
                  ].map((step) => (
                    <div key={step.num} className="flex items-start gap-3">
                      <span className="text-[12px] font-bold text-[#062f65]">{step.num}</span>
                      <div>
                        <p className="text-[14px] font-medium text-[#062f65]">{step.title}</p>
                        <p className="text-[12px] text-[#536477]">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {section === 'configuration' && (
          <SettingsConfigurationPage
            profile={profile}
            connections={connections}
            autonomyLevel={autonomyLevel}
            onChangeAutonomy={onChangeAutonomy}
            onUpdateProfile={onUpdateProfile}
            onToggleConnection={onToggleConnection}
            onSaved={flashSaved}
          />
        )}
      </div>
    </div>
  );
}
