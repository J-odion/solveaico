import { useState } from 'react';
import imgAgentsIcon from '../assets/icon-agents.svg';
import imgCallsIcon from '../assets/icon-calls.svg';
import { ActionButton } from '../components/ActionButton';
import { ThemedSelect } from '../components/ThemedSelect';

type AgentRow = {
  id: string;
  name: string;
  badge?: string;
  type: 'Outbound' | 'Inbound';
  enabled: boolean;
  subAccount: string;
  created: string;
};

export function AgentBuilderScreen({ businessName }: { businessName: string }) {
  const [agents, setAgents] = useState<AgentRow[]>([
    {
      id: 'agent-tars',
      name: 'Tars',
      badge: 'Beta model',
      type: 'Outbound',
      enabled: false,
      subAccount: businessName,
      created: 'Nov 27, 2026',
    },
  ]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<'Outbound' | 'Inbound'>('Inbound');

  const filtered = agents.filter((a) => {
    const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || a.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div data-node-id="1:3503">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">Agent Builder</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            Create, manage, and launch the voice agents that handle your calls.
          </p>
        </div>
        <ActionButton
          label="New agent"
          arrow="↗"
          variant="navy"
          onClick={() => setShowCreate((prev) => !prev)}
        />
      </div>

      {showCreate && (
        <form
          className="mt-5 flex flex-wrap items-end gap-3 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!newName.trim()) return;
            setAgents((prev) => [
              ...prev,
              {
                id: `agent-${Date.now()}`,
                name: newName.trim(),
                type: newType,
                enabled: true,
                subAccount: businessName,
                created: 'Dec 1, 2026',
              },
            ]);
            setNewName('');
            setShowCreate(false);
          }}
        >
          <label className="flex flex-1 flex-col gap-1 text-[12px] font-medium text-[#062f65]">
            Agent name
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Amara Inbound"
              className="h-[38px] rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[14px] outline-none focus:border-[#062f65]"
            />
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-medium text-[#062f65]">
            Type
            <ThemedSelect
              value={newType}
              options={['Inbound', 'Outbound']}
              onChange={(val) => setNewType(val as 'Outbound' | 'Inbound')}
            />
          </label>
          <ActionButton type="submit" label="Create agent" arrow="↗" variant="navy" />
        </form>
      )}

      <div className="mt-[24px] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-[12px]">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search agents…"
            className="h-[38px] w-full rounded-[8px] border border-[#dde5ef] bg-white px-3 text-[13px] text-[#062f65] placeholder-[#536477] outline-none focus:border-[#062f65] sm:w-[310px]"
          />
          <ThemedSelect
            ariaLabel="Filter by type"
            value={typeFilter === 'All' ? 'Type' : typeFilter}
            options={['Type', 'Outbound', 'Inbound']}
            onChange={(val) => setTypeFilter(val === 'Type' ? 'All' : val)}
          />
          <ThemedSelect
            ariaLabel="Sub-account"
            value="Sub-account"
            options={['Sub-account', businessName]}
            onChange={() => {}}
          />
        </div>
        <span className="text-[13px] text-[#536477]">
          {filtered.length} {filtered.length === 1 ? 'agent' : 'agents'}
        </span>
      </div>

      {/* Agents Table */}
      <div className="mt-[22px] overflow-x-auto rounded-[12px] border border-[#dde5ef] bg-white">
        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-[#dde5ef] bg-[#f0f4f9] text-[12px] font-medium text-[#536477]">
            <tr>
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Type</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Sub-account</th>
              <th className="px-6 py-3.5">Created</th>
              <th className="px-6 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dde5ef]">
            {filtered.map((agent) => (
              <tr key={agent.id}>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <img alt="" className="size-[24px]" src={imgAgentsIcon} />
                    <span className="text-[16px] font-medium text-[#062f65]">{agent.name}</span>
                    {agent.badge && (
                      <span className="rounded-full bg-[#f0f4f9] px-3 py-1 text-[11px] font-medium text-[#062f65]">
                        {agent.badge}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-[#062f65]">
                    <img alt="" className="size-[18px]" src={imgCallsIcon} />
                    <span>{agent.type}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() =>
                      setAgents((prev) =>
                        prev.map((a) => (a.id === agent.id ? { ...a, enabled: !a.enabled } : a))
                      )
                    }
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-medium ${
                      agent.enabled
                        ? 'bg-[#e8f4ed] text-[#26734c]'
                        : 'bg-[#f0f4f9] text-[#536477]'
                    }`}
                  >
                    {agent.enabled ? '● Active' : 'Ⅱ  Disabled'}
                  </button>
                </td>
                <td className="px-6 py-5 text-[#062f65]">{agent.subAccount}</td>
                <td className="px-6 py-5 text-[#536477]">{agent.created}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3 text-[13px] font-medium text-[#062f65]">
                    <button
                      type="button"
                      onClick={() =>
                        setAgents((prev) =>
                          prev.map((a) => (a.id === agent.id ? { ...a, enabled: !a.enabled } : a))
                        )
                      }
                      className="cursor-pointer hover:underline"
                    >
                      {agent.enabled ? 'Pause' : 'Launch'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAgents((prev) => prev.filter((a) => a.id !== agent.id))}
                      className="cursor-pointer text-[#536477] hover:text-[#062f65]"
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
