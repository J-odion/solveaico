import { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import { ThemedSelect } from '../components/ThemedSelect';

export function SettingsReferEarnPage({ onSaved }: { onSaved: (msg: string) => void }) {
  const [linkRevealed, setLinkRevealed] = useState(false);
  const referralUrl = 'https://solve.ai/r/northstar-studio';

  return (
    <div data-node-id="1:5391">
      <h1 className="text-[30px] font-medium text-[#062f65]">Refer &amp; Earn</h1>
      <p className="mt-1 text-[14px] text-[#536477]">
        Share Solve AI with other businesses and earn recurring rewards.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Referral invitation */}
        <div className="flex flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-8 xl:col-span-8">
          <div>
            <p className="text-[11px] font-bold tracking-wide text-[#062f65]">GROW TOGETHER</p>
            <h2 className="mt-4 text-[36px] font-medium leading-[1.12] text-[#062f65] sm:text-[44px]">
              Good work is worth
              <br />
              sharing.
            </h2>
            <p className="mt-4 max-w-[520px] text-[16px] leading-[1.45] text-[#536477]">
              Get your link, share it, and earn on everyone who joins Solve through your invitation.
            </p>
          </div>

          <div className="mt-8">
            {linkRevealed ? (
              <div className="flex flex-wrap items-center gap-3">
                <input
                  readOnly
                  value={referralUrl}
                  className="h-[42px] min-w-[240px] flex-1 rounded-[8px] border border-[#dde5ef] bg-white px-3.5 font-mono text-[13px] text-[#062f65]"
                />
                <ActionButton
                  label="Copy link"
                  arrow="↗"
                  variant="navy"
                  onClick={() => {
                    navigator.clipboard?.writeText(referralUrl);
                    onSaved('Referral link copied to clipboard');
                  }}
                />
              </div>
            ) : (
              <ActionButton
                label="Get my link"
                arrow="↗"
                variant="navy"
                onClick={() => {
                  setLinkRevealed(true);
                  navigator.clipboard?.writeText(referralUrl);
                  onSaved('Personal referral link ready & copied');
                }}
              />
            )}
          </div>
        </div>

        {/* Rewards cards */}
        <div className="flex flex-col gap-6 xl:col-span-4">
          <div className="flex flex-1 flex-col justify-center rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <p className="text-[44px] font-medium leading-none text-[#062f65]">30%</p>
            <p className="mt-3 text-[16px] leading-[1.35] text-[#536477]">
              of their plan, every month they stay.
            </p>
          </div>
          <div className="flex flex-1 flex-col justify-center rounded-[12px] border border-[#dde5ef] bg-[#eff6ff] p-6">
            <p className="text-[44px] font-medium leading-none text-[#062f65]">+$750</p>
            <p className="mt-3 text-[16px] leading-[1.35] text-[#536477]">
              when they choose the done-for-you plan.
            </p>
          </div>
        </div>
      </div>

      {/* How referrals work */}
      <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
        <h2 className="text-[20px] font-medium text-[#062f65]">Three steps to your next reward</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { num: '01', title: 'Get your link', desc: 'Your personal referral link.' },
            { num: '02', title: 'Share Solve', desc: 'Invite your network to join.' },
            { num: '03', title: 'Earn every month', desc: 'Get rewarded while they stay.' },
          ].map((step) => (
            <div key={step.num} className="flex items-start gap-4">
              <span className="text-[14px] font-bold text-[#062f65]">{step.num}</span>
              <div>
                <p className="text-[16px] font-medium text-[#062f65]">{step.title}</p>
                <p className="mt-1 text-[14px] text-[#536477]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type TeamUser = {
  id: string;
  email: string;
  meta: string;
  role: 'Agency Admin' | 'Super Admin' | 'Project User' | 'Rep';
  tenant: string;
  workspace: string;
  status: 'Active' | 'Invited';
  lastLogin: string;
  ip: string;
};

export function SettingsUserManagementPage({
  businessName,
  onSaved,
}: {
  businessName: string;
  onSaved: (msg: string) => void;
}) {
  const [users, setUsers] = useState<TeamUser[]>([
    {
      id: 'u-1',
      email: 'emmyjaff22@gmail.com',
      meta: 'Created 11/18/2026 · You',
      role: 'Agency Admin',
      tenant: businessName,
      workspace: `${businessName} workspace`,
      status: 'Active',
      lastLogin: '11/27/2026',
      ip: '102.91.135.148',
    },
  ]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All roles');
  const [statusFilter, setStatusFilter] = useState('All status');
  const [showCreate, setShowCreate] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<TeamUser['role']>('Project User');

  const filtered = users.filter((u) => {
    const matchesEmail = u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All roles' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'All status' || u.status === statusFilter;
    return matchesEmail && matchesRole && matchesStatus;
  });

  const stats = [
    { label: 'Total users', value: users.length },
    { label: 'Active', value: users.filter((u) => u.status === 'Active').length },
    { label: 'Super admins', value: users.filter((u) => u.role === 'Super Admin').length },
    { label: 'Agency admins', value: users.filter((u) => u.role === 'Agency Admin').length },
    { label: 'Project users', value: users.filter((u) => u.role === 'Project User').length },
    { label: 'Reps', value: users.filter((u) => u.role === 'Rep').length },
  ];

  return (
    <div data-node-id="1:5537">
      <h1 className="text-[30px] font-medium text-[#062f65]">User Management</h1>
      <p className="mt-1 text-[14px] text-[#536477]">
        Manage users, roles, and workspace access across your agency.
      </p>

      {/* Current user banner */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] px-6 py-5">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-[#536477]">CURRENTLY LOGGED IN</p>
          <p className="mt-1 text-[20px] font-medium text-[#062f65]">emmyjaff22@gmail.com</p>
        </div>
        <span className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#062f65]">
          Agency Admin
        </span>
      </div>

      {/* 6 KPI cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex h-[104px] flex-col justify-between rounded-[12px] border border-[#dde5ef] bg-white p-4"
          >
            <p className="text-[12px] text-[#536477]">{s.label}</p>
            <p className="text-[28px] font-medium leading-none text-[#062f65]">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by email…"
            className="h-[40px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] sm:w-[278px]"
          />
          <ThemedSelect
            ariaLabel="All roles"
            value={roleFilter}
            options={['All roles', 'Agency Admin', 'Super Admin', 'Project User', 'Rep']}
            onChange={setRoleFilter}
          />
          <ThemedSelect
            ariaLabel="All status"
            value={statusFilter}
            options={['All status', 'Active', 'Invited']}
            onChange={setStatusFilter}
          />
        </div>
        <ActionButton
          label="+ Create user"
          arrow="↗"
          variant="navy"
          onClick={() => setShowCreate((p) => !p)}
        />
      </div>

      {showCreate && (
        <form
          className="mt-4 flex flex-wrap items-end gap-3 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!newEmail.trim()) return;
            setUsers((p) => [
              ...p,
              {
                id: `u-${Date.now()}`,
                email: newEmail.trim(),
                meta: 'Invited just now',
                role: newRole,
                tenant: businessName,
                workspace: `${businessName} workspace`,
                status: 'Invited',
                lastLogin: '—',
                ip: 'Pending',
              },
            ]);
            setNewEmail('');
            setShowCreate(false);
            onSaved('User invited to workspace');
          }}
        >
          <label className="flex flex-1 flex-col gap-1 text-[12px] font-medium text-[#062f65]">
            Email address
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="teammate@company.com"
              className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none"
            />
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
            Role
            <ThemedSelect
              value={newRole}
              options={['Project User', 'Agency Admin', 'Super Admin', 'Rep']}
              onChange={(val) => setNewRole(val as TeamUser['role'])}
            />
          </label>
          <ActionButton type="submit" label="Create user" arrow="↗" variant="navy" />
        </form>
      )}

      {/* Team Directory Table */}
      <div className="mt-6 overflow-x-auto rounded-[12px] border border-[#dde5ef] bg-white">
        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-[#dde5ef] bg-[#f0f4f9] text-[12px] font-medium text-[#536477]">
            <tr>
              <th className="px-6 py-3.5">User</th>
              <th className="px-6 py-3.5">Role</th>
              <th className="px-6 py-3.5">Tenant</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Last login</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dde5ef]">
            {filtered.map((u) => (
              <tr key={u.id}>
                <td className="px-6 py-4">
                  <p className="font-medium text-[#062f65]">{u.email}</p>
                  <p className="mt-0.5 text-[12px] text-[#536477]">{u.meta}</p>
                </td>
                <td className="px-6 py-4 text-[#062f65]">{u.role}</td>
                <td className="px-6 py-4">
                  <p className="font-medium text-[#062f65]">{u.tenant}</p>
                  <p className="mt-0.5 text-[12px] text-[#536477]">{u.workspace}</p>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[12px] font-medium ${
                      u.status === 'Active'
                        ? 'bg-[#e8f4ed] text-[#26734c]'
                        : 'bg-[#eff6ff] text-[#805900]'
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-[#062f65]">{u.lastLogin}</p>
                  <p className="mt-0.5 font-mono text-[12px] text-[#536477]">{u.ip}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-[13px] text-[#536477]">
        {filtered.length} {filtered.length === 1 ? 'user' : 'users'} in this workspace
      </p>
    </div>
  );
}

type WebhookItem = {
  id: string;
  name: string;
  url: string;
  events: string[];
  allProjects: boolean;
};

export function SettingsWebhooksPage({ onSaved }: { onSaved: (msg: string) => void }) {
  const [webhooks, setWebhooks] = useState<WebhookItem[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [callStarted, setCallStarted] = useState(false);
  const [callEnded, setCallEnded] = useState(true);
  const [allProjects, setAllProjects] = useState(true);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    const events: string[] = [];
    if (callStarted) events.push('call_started');
    if (callEnded) events.push('call_ended');

    setWebhooks((prev) => [
      ...prev,
      {
        id: `wh-${Date.now()}`,
        name: name.trim() || 'CRM sync',
        url: url.trim(),
        events: events.length > 0 ? events : ['call_ended'],
        allProjects,
      },
    ]);
    setName('');
    setUrl('');
    setCallStarted(false);
    setCallEnded(true);
    setAllProjects(true);
    setDialogOpen(false);
    onSaved('Webhook added');
  };

  return (
    <div data-node-id="1:6052">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium text-[#062f65]">Webhooks</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Receive real-time signed HTTP notifications when calls start or finish.
          </p>
        </div>
        <ActionButton
          label="+ Add webhook"
          arrow="↗"
          variant="navy"
          onClick={() => setDialogOpen(true)}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          {webhooks.length === 0 ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-[12px] border border-[#dde5ef] bg-white p-8 text-center">
              <p className="text-[22px] font-medium text-[#062f65]">No webhooks yet</p>
              <p className="mt-2 text-[16px] text-[#062f65]">Keep your systems in sync.</p>
              <p className="mt-2 max-w-[460px] text-[14px] text-[#536477]">
                Receive a POST whenever a call starts or ends, with signed payloads and automatic retries.
              </p>
              <div className="mt-6">
                <ActionButton
                  label="Create your first webhook"
                  arrow="↗"
                  variant="navy"
                  onClick={() => setDialogOpen(true)}
                />
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#dde5ef] rounded-[12px] border border-[#dde5ef] bg-white">
              {webhooks.map((wh) => (
                <div key={wh.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <p className="text-[16px] font-medium text-[#062f65]">{wh.name}</p>
                    <p className="mt-1 font-mono text-[13px] text-[#536477]">{wh.url}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {wh.events.map((ev) => (
                        <span
                          key={ev}
                          className="rounded-full bg-[#f0f4f9] px-2.5 py-0.5 text-[11px] font-medium text-[#062f65]"
                        >
                          {ev}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWebhooks((p) => p.filter((item) => item.id !== wh.id))}
                    className="cursor-pointer text-[13px] font-medium text-[#536477] hover:text-[#062f65]"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Delivery details */}
        <div className="rounded-[12px] bg-[#f0f4f9] p-6 xl:col-span-4">
          <h2 className="text-[20px] font-medium text-[#062f65]">Built for reliable delivery</h2>
          <div className="mt-6 flex flex-col gap-5">
            {[
              {
                num: '01',
                title: 'Signed payloads',
                desc: 'Verify every event comes from Solve.',
              },
              {
                num: '02',
                title: 'Automatic retries',
                desc: 'Failed deliveries are retried.',
              },
              {
                num: '03',
                title: 'Delivery logs',
                desc: 'See what happened to each event.',
              },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-3.5">
                <span className="text-[12px] font-bold text-[#062f65]">{item.num}</span>
                <div>
                  <p className="text-[15px] font-medium text-[#062f65]">{item.title}</p>
                  <p className="mt-0.5 text-[13px] text-[#536477]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Webhook Dialog (1:6197) */}
      {dialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#062f65]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          data-node-id="1:6197"
          onClick={() => setDialogOpen(false)}
        >
          <form
            className="w-full max-w-[600px] overflow-hidden rounded-[16px] border border-[#dde5ef] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAdd}
          >
            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-[24px] font-medium text-[#062f65]">Add webhook</h2>
                  <p className="mt-1 text-[14px] text-[#536477]">
                    We POST a signed JSON body to this URL. It must return 2xx.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  aria-label="Close dialog"
                  className="cursor-pointer rounded-full px-2.5 py-1 text-[18px] text-[#536477] hover:bg-[#f0f4f9]"
                >
                  ×
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-[#062f65]">Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. CRM sync"
                    className="h-[44px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-[#062f65]">Endpoint URL</span>
                  <input
                    type="url"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/hooks/calls"
                    className="h-[44px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                  />
                </label>

                <div>
                  <p className="text-[13px] font-medium text-[#062f65]">Events</p>
                  <div className="mt-2 divide-y divide-[#dde5ef] rounded-[10px] border border-[#dde5ef]">
                    <label className="flex cursor-pointer items-start gap-3 p-4">
                      <input
                        type="checkbox"
                        checked={callStarted}
                        onChange={(e) => setCallStarted(e.target.checked)}
                        className="mt-1 size-4 accent-[#062f65]"
                      />
                      <div>
                        <p className="text-[14px] font-medium text-[#062f65]">call_started</p>
                        <p className="text-[12px] text-[#536477]">
                          Sends when a call connects, with caller and campaign context.
                        </p>
                      </div>
                    </label>
                    <label className="flex cursor-pointer items-start gap-3 p-4">
                      <input
                        type="checkbox"
                        checked={callEnded}
                        onChange={(e) => setCallEnded(e.target.checked)}
                        className="mt-1 size-4 accent-[#062f65]"
                      />
                      <div>
                        <p className="text-[14px] font-medium text-[#062f65]">call_ended</p>
                        <p className="text-[12px] text-[#536477]">
                          Sends once analysed: transcript, summary, disposition, and duration.
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <p className="text-[13px] font-medium text-[#062f65]">Projects</p>
                  <label className="mt-2 flex cursor-pointer items-center gap-2.5 text-[14px] text-[#062f65]">
                    <input
                      type="checkbox"
                      checked={allProjects}
                      onChange={(e) => setAllProjects(e.target.checked)}
                      className="size-4 accent-[#062f65]"
                    />
                    <span>All projects</span>
                  </label>
                  <p className="mt-1.5 text-[12px] text-[#536477]">
                    A project added later does not join this webhook automatically unless All projects is selected.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#dde5ef] bg-[#f0f4f9] px-7 py-5">
              <ActionButton
                label="Cancel"
                arrow="→"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              />
              <ActionButton type="submit" label="Add webhook" arrow="↗" variant="navy" />
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
