import { useState } from 'react';
import imgContactsIcon from '../assets/icon-contacts.svg';
import { ActionButton } from '../components/ActionButton';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';
import { ThemedSelect } from '../components/ThemedSelect';
import { useWorkspace } from '../context/WorkspaceContext';

export function ContactsScreen() {
  const { contacts, addContact, workspaces } = useWorkspace();
  const [search, setSearch] = useState('');
  const [workspaceFilter, setWorkspaceFilter] = useState('All workspaces');
  const [dateFilter, setDateFilter] = useState('Last 30 days');
  const [outcomeFilter, setOutcomeFilter] = useState('All outcomes');
  const [scopeFilter, setScopeFilter] = useState('All contacts');
  const [nextCallFilter, setNextCallFilter] = useState('All schedules');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [timezone, setTimezone] = useState('Same as the workspace');
  const [showAddress, setShowAddress] = useState(false);
  const [address, setAddress] = useState('');
  const [leadStatus, setLeadStatus] = useState<'Qualified' | 'Pending' | 'Booked'>('Pending');
  const [category, setCategory] = useState('Inbound Lead');
  const [leadSource, setLeadSource] = useState('Website');
  const [selectedCsvName, setSelectedCsvName] = useState<string | null>(null);

  const workspaceOptions = ['All workspaces', ...workspaces.map((w) => w.name)];

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    const matchesWorkspace = workspaceFilter === 'All workspaces' || c.workspace === workspaceFilter;
    const matchesDate =
      dateFilter === 'Last 30 days'
        ? c.daysAgo <= 30
        : dateFilter === 'Last 7 days'
          ? c.daysAgo <= 7
          : dateFilter === 'Today'
            ? c.daysAgo === 0
            : true;
    const matchesOutcome = outcomeFilter === 'All outcomes' || c.outcome === outcomeFilter;
    const matchesScope =
      scopeFilter === 'All contacts'
        ? true
        : scopeFilter === 'Internal only'
          ? Boolean(c.isInternal)
          : !c.isInternal;
    const matchesNextCall =
      nextCallFilter === 'All schedules'
        ? true
        : nextCallFilter === 'Scheduled'
          ? c.nextCall !== 'Unscheduled' && c.nextCall !== 'None'
          : c.nextCall === 'Unscheduled' || c.nextCall === 'None';
    return (
      matchesSearch &&
      matchesWorkspace &&
      matchesDate &&
      matchesOutcome &&
      matchesScope &&
      matchesNextCall
    );
  });

  const resetAddForm = () => {
    setFirstName('');
    setLastName('');
    setNewPhone('');
    setNewEmail('');
    setTimezone('Same as the workspace');
    setShowAddress(false);
    setAddress('');
    setLeadStatus('Pending');
    setCategory('Inbound Lead');
    setLeadSource('Website');
    setShowAddModal(false);
  };

  return (
    <div className="pb-24" data-node-id="1:3092">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">Contacts</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Manage every lead and keep the next conversation moving.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ActionButton
            label="Import CSV"
            arrow="→"
            variant="outline"
            onClick={() => setShowImportModal(true)}
          />
          <ActionButton
            label="+ Add contact"
            arrow="↗"
            variant="navy"
            onClick={() => setShowAddModal(true)}
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-[22px] flex flex-wrap items-center gap-[10px]">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone or ID"
          className="h-[38px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] sm:w-[288px]"
        />
        <ThemedSelect
          ariaLabel="Workspace"
          value={workspaceFilter}
          options={workspaceOptions}
          onChange={setWorkspaceFilter}
        />
        <ThemedSelect
          ariaLabel="Date range"
          value={dateFilter}
          options={['Last 30 days', 'Last 7 days', 'Today', 'All time']}
          onChange={setDateFilter}
        />
        <ThemedSelect
          ariaLabel="Outcome"
          value={outcomeFilter}
          options={['All outcomes', 'Qualified', 'Booked', 'Pending']}
          onChange={setOutcomeFilter}
        />
        <ThemedSelect
          ariaLabel="Contact scope"
          value={scopeFilter}
          options={['All contacts', 'External leads', 'Internal only']}
          onChange={setScopeFilter}
        />
        <ThemedSelect
          ariaLabel="Next call"
          value={nextCallFilter}
          options={['All schedules', 'Scheduled', 'Unscheduled']}
          onChange={setNextCallFilter}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-[28px] flex min-h-[264px] flex-col items-center justify-center rounded-[12px] border border-[#dde5ef] bg-white p-8 text-center">
          <div className="flex size-[64px] items-center justify-center rounded-full bg-[#f0f4f9]">
            <img alt="" className="size-[32px]" src={imgContactsIcon} />
          </div>
          <h2 className="mt-5 text-[22px] font-medium text-[#062f65]">No contacts yet</h2>
          <p className="mt-2 text-[14px] text-[#536477]">Leads show up here as they come in.</p>
        </div>
      ) : (
        <div className="mt-[28px] overflow-x-auto rounded-[12px] border border-[#dde5ef] bg-white">
          <table className="w-full text-left text-[14px]">
            <thead className="border-b border-[#dde5ef] bg-[#f0f4f9] text-[12px] font-medium text-[#536477]">
              <tr>
                <th className="px-6 py-3.5">Name</th>
                <th className="px-6 py-3.5">Phone</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5">Lead source</th>
                <th className="px-6 py-3.5">Outcome</th>
                <th className="px-6 py-3.5">Added</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dde5ef]">
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td className="px-6 py-4 font-medium text-[#062f65]">{c.name}</td>
                  <td className="px-6 py-4 text-[#536477]">{c.phone}</td>
                  <td className="px-6 py-4 text-[#062f65]">{c.category}</td>
                  <td className="px-6 py-4 text-[#536477]">{c.leadSource}</td>
                  <td className="px-6 py-4 text-[#062f65]">{c.outcome}</td>
                  <td className="px-6 py-4 text-[#536477]">{c.lastTouch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Import Contacts Modal */}
      {showImportModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowImportModal(false)}
        >
          <div
            className="w-full max-w-[540px] rounded-[14px] border border-[#dde5ef] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[#062f65]">Import contacts</h2>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[#536477]">
                  Needs a Phone column. Also reads Name, First Name, Last Name, Email, Timezone, Do Not Call and any custom field by its name.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close import contacts"
                onClick={() => setShowImportModal(false)}
                className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9] hover:text-[#062f65]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[13px]">
              <span className="text-[#536477]">Sub-account</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0f4f9] px-2.5 py-0.5 font-medium text-[#062f65]">
                <span className="size-2 rounded-full bg-[#062f65]" />
                Main Workspace
              </span>
            </div>

            <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-[10px] border border-dashed border-[#c7d3e3] bg-[#f8fafc] px-4 py-10 text-center transition-colors hover:border-[#062f65] hover:bg-[#f0f4f9]">
              <input
                type="file"
                accept=".csv,text/csv"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  setSelectedCsvName(file ? file.name : 'leads_batch.csv');
                }}
              />
              <span className="text-[20px] text-[#536477]">↑</span>
              <span className="mt-2 text-[14px] font-medium text-[#062f65]">
                {selectedCsvName ?? 'Choose a CSV file'}
              </span>
              <span className="mt-1 text-[12px] text-[#536477]">Up to 5,000 rows</span>
            </label>

            <p className="mt-4 text-[12px] leading-[1.45] text-[#536477]">
              A number already here is updated, never duplicated. Blank cells erase nothing, and no one is taken off Do Not Call.
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="h-[36px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  addContact({
                    name: selectedCsvName ? `Imported (${selectedCsvName})` : 'Arc Studio',
                    phone: '+234 803 555 0142',
                    email: '',
                    workspace: workspaces[0]?.name || 'Northstar Studio',
                    category: 'Imported Batch',
                    leadSource: 'CSV Import',
                    outcome: 'Qualified',
                    nextCall: 'Unscheduled',
                  });
                  setSelectedCsvName(null);
                  setShowImportModal(false);
                }}
                className="h-[36px] cursor-pointer rounded-[8px] bg-[#062f65] px-4 text-[13px] font-medium text-white hover:opacity-90"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={resetAddForm}
        >
          <form
            className="w-full max-w-[480px] rounded-[14px] border border-[#dde5ef] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (!newPhone.trim() && !firstName.trim()) return;
              const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ') || 'New Lead';
              addContact({
                name: fullName,
                phone: newPhone.trim() || '+234 803 555 0142',
                email: newEmail.trim(),
                workspace: workspaces[0]?.name || 'Northstar Studio',
                category,
                leadSource,
                outcome: leadStatus,
                nextCall: 'Unscheduled',
              });
              resetAddForm();
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-[18px] font-semibold text-[#062f65]">Add contact</h2>
                <p className="mt-1 text-[13px] text-[#536477]">Only a phone number is required.</p>
              </div>
              <button
                type="button"
                aria-label="Close add contact"
                onClick={resetAddForm}
                className="cursor-pointer rounded-[6px] p-1 text-[#536477] hover:bg-[#f0f4f9] hover:text-[#062f65]"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2 text-[13px]">
              <span className="text-[#536477]">Workspace</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0f4f9] px-2.5 py-0.5 font-medium text-[#062f65]">
                <span className="size-2 rounded-full bg-[#062f65]" />
                {workspaces[0]?.name || 'Northstar Studio'}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                First name
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
                Last name
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              </label>
            </div>

            <label className="mt-3.5 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
              Phone
              <input
                type="text"
                required
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="+1 312 555 0142"
                className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
              />
              <span className="text-[11px] font-normal text-[#536477]">
                Include the country code outside the US and Canada.
              </span>
            </label>

            <label className="mt-3.5 flex flex-col gap-1.5 text-[12px] font-medium text-[#062f65]">
              Email
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
              />
            </label>

            <div className="mt-3.5 flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#062f65]">Their timezone</span>
              <ThemedSelect
                ariaLabel="Their timezone"
                value={timezone}
                options={[
                  'Same as the sub-account',
                  'America/New_York',
                  'America/Chicago',
                  'Europe/London',
                  'Africa/Lagos',
                ]}
                onChange={setTimezone}
                className="w-full"
              />
            </div>

            <div className="mt-3.5 border-y border-[#dde5ef] py-2.5">
              <button
                type="button"
                onClick={() => setShowAddress((prev) => !prev)}
                className="flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#536477] hover:text-[#062f65]"
              >
                <span>{showAddress ? '▾' : '›'}</span>
                <span>Address</span>
              </button>
              {showAddress && (
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, city, state, postal code"
                  className="mt-2.5 h-[36px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] outline-none focus:border-[#062f65]"
                />
              )}
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-[#062f65]">Category</span>
                <ThemedSelect
                  ariaLabel="Category"
                  value={category}
                  options={['Inbound Lead', 'VIP Client', 'Renewal', 'Partner', 'Prospect']}
                  onChange={setCategory}
                  className="w-full"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-[#062f65]">Lead source</span>
                <ThemedSelect
                  ariaLabel="Lead source"
                  value={leadSource}
                  options={['Website', 'WhatsApp', 'Phone Call', 'Referral', 'Instagram', 'Walk-in']}
                  onChange={setLeadSource}
                  className="w-full"
                />
              </div>
            </div>

            <div className="mt-3.5 flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#062f65]">Lead status</span>
              <ThemedSelect
                ariaLabel="Lead status"
                value={leadStatus}
                options={['Pending', 'Qualified', 'Booked']}
                onChange={(val) => setLeadStatus(val as 'Qualified' | 'Pending' | 'Booked')}
                className="w-full"
              />
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={resetAddForm}
                className="h-[36px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-[36px] cursor-pointer rounded-[8px] bg-[#062f65] px-4 text-[13px] font-medium text-white hover:opacity-90"
              >
                Add contact
              </button>
            </div>
          </form>
        </div>
      )}

      <AmaraLiveWidget />
    </div>
  );
}
