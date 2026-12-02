import { useState } from 'react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { ThemedSelect } from '../components/ThemedSelect';

type SubAccount = {
  id: string;
  name: string;
  locationId: string;
  campaigns: number;
  status: 'Live' | 'Paused';
};

export function SubAccountsScreen({ businessName }: { businessName: string }) {
  const [accounts, setAccounts] = useState<SubAccount[]>([
    {
      id: 'sub-1',
      name: businessName,
      locationId: 'nat_47b3765b938ba3640e74',
      campaigns: 1,
      status: 'Live',
    },
  ]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');

  const filtered = accounts.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.locationId.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All statuses' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div data-node-id="1:3402">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">{businessName}</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Keep your client workspaces and campaigns organised.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-[8px] border border-[#dde5ef] bg-[#f0f4f9] px-4 py-2 text-[13px] font-medium text-[#062f65] whitespace-pre-wrap">
            {`Total  ${accounts.length}`}
          </span>
          <ActionButton
            label="Add sub-account"
            arrow="↗"
            variant="navy"
            onClick={() => setShowAdd((p) => !p)}
          />
        </div>
      </div>

      {showAdd && (
        <form
          className="mt-5 flex flex-wrap items-end gap-3 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!newName.trim()) return;
            setAccounts((prev) => [
              ...prev,
              {
                id: `sub-${Date.now()}`,
                name: newName.trim(),
                locationId: `nat_${Math.random().toString(16).slice(2, 18)}`,
                campaigns: 0,
                status: 'Live',
              },
            ]);
            setNewName('');
            setShowAdd(false);
          }}
        >
          <label className="flex flex-1 flex-col gap-1 text-[12px] font-medium text-[#062f65]">
            Sub-account name
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Arc Studio"
              className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[14px] outline-none focus:border-[#062f65]"
            />
          </label>
          <ActionButton type="submit" label="Create sub-account" arrow="↗" variant="navy" />
        </form>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search sub-accounts…"
          className="h-[38px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] sm:w-[310px]"
        />
        <ThemedSelect
          ariaLabel="Filter by status"
          value={statusFilter}
          options={['All statuses', 'Live', 'Paused']}
          onChange={setStatusFilter}
        />
      </div>

      <div className="mt-6 overflow-x-auto rounded-[12px] border border-[#dde5ef] bg-white">
        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-[#dde5ef] bg-[#f0f4f9] text-[12px] font-medium text-[#536477]">
            <tr>
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Location</th>
              <th className="px-6 py-3.5">Campaigns</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dde5ef]">
            {filtered.map((acc) => (
              <tr key={acc.id}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img alt="" className="h-[26px] w-[72px] object-contain" src={imgOfficialSolveAiLogo} />
                    <span className="font-medium text-[#062f65]">{acc.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-[12px] text-[#536477]">{acc.locationId}</td>
                <td className="px-6 py-4 text-[#062f65]">{acc.campaigns}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-[12px] font-medium ${
                      acc.status === 'Live'
                        ? 'bg-[#e8f4ed] text-[#26734c]'
                        : 'bg-[#f0f4f9] text-[#536477]'
                    }`}
                  >
                    • {acc.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    type="button"
                    onClick={() =>
                      setAccounts((prev) =>
                        prev.map((a) =>
                          a.id === acc.id ? { ...a, status: a.status === 'Live' ? 'Paused' : 'Live' } : a
                        )
                      )
                    }
                    className="cursor-pointer text-[13px] font-medium text-[#062f65] hover:underline"
                  >
                    {acc.status === 'Live' ? 'Pause' : 'Resume'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-[13px] text-[#536477]">
        {filtered.length} {filtered.length === 1 ? 'sub-account' : 'sub-accounts'}
      </p>
    </div>
  );
}
