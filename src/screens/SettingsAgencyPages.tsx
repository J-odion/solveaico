import { useState } from 'react';
import { ActionButton } from '../components/ActionButton';
import type { BusinessProfile, ConnectionsState, RouteScreen } from '../types/app';

type McpToolSpec = {
  name: string;
  hint: string;
  badge: string;
  badgeBg: string;
  builtBy: string;
  website: string;
  ctaLabel: string;
  overview: string;
  steps: { title: string; code?: string; note?: string }[];
  askButton?: string;
  askNote: string;
};

const MCP_TOOLS: McpToolSpec[] = [
  {
    name: 'Claude',
    hint: 'One click',
    badge: '✦',
    badgeBg: 'bg-[#d97757] text-white',
    builtBy: 'Anthropic',
    website: 'claude.ai',
    ctaLabel: 'Add to Claude ↗',
    overview:
      'Claude is an AI assistant from Anthropic. Once connected, Claude can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Click Add to Claude. Claude opens with everything filled in.' },
      {
        title: 'Click Continue, then Add. Sign in when asked.',
        note: 'On a Team or Enterprise plan, an owner must add it for the organisation first.',
      },
    ],
    askButton: 'Ask Claude ↗',
    askNote: 'Claude opens with a question ready. It walks you through each step.',
  },
  {
    name: 'Claude Code',
    hint: 'One command',
    badge: '⌘',
    badgeBg: 'bg-[#d97757] text-white',
    builtBy: 'Anthropic',
    website: 'code.claude.com',
    ctaLabel: 'Copy command',
    overview:
      'Claude Code is a coding agent from Anthropic that runs in your terminal. Once connected, Claude Code can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      {
        title: 'Run this command.',
        code: 'claude mcp add --transport http solveai https://api.solveai.co/api/mcp',
      },
      { title: 'Open a Claude Code session and run /mcp to sign in.' },
    ],
    askNote: 'Claude Code connects itself from this prompt.',
  },
  {
    name: 'ChatGPT',
    hint: 'Paste one link',
    badge: '◎',
    badgeBg: 'bg-[#101828] text-white',
    builtBy: 'OpenAI',
    website: 'chatgpt.com',
    ctaLabel: 'Open plugins ↗',
    overview:
      'ChatGPT is an AI assistant from OpenAI. Once connected, ChatGPT can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Go to the plugins page. Click the plus button, then Add custom MCP server.' },
      {
        title: 'Enter a name and paste this URL.',
        code: 'https://api.solveai.co/api/mcp/openai',
      },
      { title: 'Choose OAuth, confirm the warning, then click Create as a plugin. Sign in when asked.' },
    ],
    askButton: 'Ask ChatGPT ↗',
    askNote: 'ChatGPT opens with a question ready. It walks you through each step.',
  },
  {
    name: 'Codex',
    hint: 'One command',
    badge: '◈',
    badgeBg: 'bg-[#101828] text-white',
    builtBy: 'OpenAI',
    website: 'developers.openai.com',
    ctaLabel: 'Copy command',
    overview:
      'Codex is a coding agent from OpenAI for your terminal and your editor. Once connected, Codex can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      {
        title: 'Run this command.',
        code: 'codex mcp add solveai --url https://api.solveai.co/api/mcp',
      },
      {
        title: 'Then run this to sign in. Your browser opens.',
        code: 'codex mcp login solveai',
      },
    ],
    askButton: 'Ask Codex',
    askNote: 'Codex connects itself from this prompt.',
  },
  {
    name: 'Cursor',
    hint: 'One click',
    badge: '❖',
    badgeBg: 'bg-[#1e293b] text-white',
    builtBy: 'Anysphere',
    website: 'cursor.com',
    ctaLabel: 'Add to Cursor',
    overview:
      'Cursor is an AI coding agent. It works in its app, in your terminal and in the cloud. Once connected, Cursor can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Click Add to Cursor. Cursor opens.' },
      { title: 'Click Install, then sign in when asked.' },
    ],
    askButton: 'Ask Cursor',
    askNote: 'Cursor connects itself from this prompt.',
  },
  {
    name: 'Grok Bot',
    hint: 'Paste one link',
    badge: '◉',
    badgeBg: 'bg-[#334155] text-white',
    builtBy: 'xAI',
    website: 'x.ai/bot',
    ctaLabel: 'Open integrations ↗',
    overview:
      'Grok Bot is an AI coworker from xAI. Its Bots do real work for you on their own computer. Once connected, Grok Bot can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'In Grok Bot, open Connect apps. Click Add a custom connector at the bottom.' },
      {
        title: 'Enter a name, choose Remote HTTPS and paste this URL. Click Add plugin.',
        code: 'https://api.solveai.co/api/mcp',
      },
      { title: 'Sign in when asked.' },
    ],
    askNote: 'Grok Bot connects itself from this prompt.',
  },
  {
    name: 'Grok',
    hint: 'Paste one link',
    badge: '⊘',
    badgeBg: 'bg-[#0f172a] text-white',
    builtBy: 'xAI',
    website: 'grok.com',
    ctaLabel: 'Open connectors ↗',
    overview:
      'Grok is an AI assistant from xAI. Once connected, Grok can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Go to the connectors page. Click New Connector, then Custom.' },
      {
        title: 'Paste this URL. Sign in when asked.',
        code: 'https://api.solveai.co/api/mcp',
        note: 'On a Business or Enterprise plan, an admin must add it in the xAI console first.',
      },
    ],
    askNote: 'Copy this prompt and paste it into Grok. It walks you through each step.',
  },
  {
    name: 'Muse',
    hint: 'One prompt',
    badge: 'M',
    badgeBg: 'bg-[#2563eb] text-white',
    builtBy: 'Meta',
    website: 'muse.ai',
    ctaLabel: 'Open Muse ↗',
    overview:
      'Muse is a personal AI agent from Meta. Once connected, Muse can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Open Muse and start a new chat.' },
      {
        title: 'Copy this prompt and paste it into the chat. Muse builds the connector.',
        code: 'Connect to the Solve AI MCP server at https://api.solveai.co/api/mcp',
      },
      { title: 'Sign in when asked.' },
    ],
    askNote: 'Muse builds the connector automatically from the prompt.',
  },
  {
    name: 'Hermes Agent',
    hint: 'One click',
    badge: 'H',
    badgeBg: 'bg-[#0f172a] text-white',
    builtBy: 'Nous Research',
    website: 'hermes-agent.nousresearch.com',
    ctaLabel: 'Add to Hermes',
    overview:
      'Hermes Agent is an open-source AI agent from Nous Research. It runs on your computer or your server. Once connected, Hermes Agent can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Click Add to Hermes. Hermes opens.' },
      { title: 'Confirm the server, then click Authorize to sign in.' },
    ],
    askNote: 'Hermes Agent connects itself from this prompt.',
  },
  {
    name: 'OpenClaw',
    hint: 'One command',
    badge: '🦀',
    badgeBg: 'bg-[#dc2626] text-white',
    builtBy: 'OpenClaw',
    website: 'openclaw.dev',
    ctaLabel: 'Copy command',
    overview:
      'OpenClaw connects your local coding workflow to Solve AI reps, campaigns, and contacts over MCP.',
    steps: [
      {
        title: 'Run this command in your terminal.',
        code: 'openclaw mcp add solveai https://api.solveai.co/api/mcp',
      },
      { title: 'Confirm OAuth login in your browser.' },
    ],
    askNote: 'OpenClaw connects itself from this prompt.',
  },
  {
    name: 'Poke',
    hint: 'Link and key',
    badge: '🌴',
    badgeBg: 'bg-[#1d4ed8] text-white',
    builtBy: 'The Interaction Company',
    website: 'poke.com',
    ctaLabel: 'Open integrations ↗',
    overview:
      'Poke is an AI assistant you talk to by text message. Once connected, Poke can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      {
        title: 'Go to the new integration page. Enter a name and paste this URL.',
        code: 'https://api.solveai.co/api/mcp',
      },
      {
        title: 'Create a key under Keys on the API & MCP page. Paste it into API Key, then click Create Integration.',
        note: 'Keep the key private. It works like a password.',
      },
    ],
    askNote: 'Copy this prompt and paste it into Poke. It walks you through each step.',
  },
  {
    name: 'Viktor',
    hint: 'Paste one link',
    badge: 'V',
    badgeBg: 'bg-[#6366f1] text-white',
    builtBy: 'Zeta AI',
    website: 'viktor.com',
    ctaLabel: 'Open integrations ↗',
    overview:
      'Viktor is an AI coworker that works in Slack and Microsoft Teams. Once connected, Viktor can work with your reps, campaigns and contacts. It can do only what your login can do.',
    steps: [
      { title: 'Go to the integrations page. Click Add Custom, choose MCP Server, then click Next.' },
      {
        title: 'Paste this URL, then click Connect.',
        code: 'https://api.solveai.co/api/mcp',
      },
      {
        title: 'Give it a nickname. Sign in when asked.',
        note: 'If Add Custom is missing, ask an admin to turn on Connect new integrations.',
      },
    ],
    askNote: 'Copy this prompt and paste it into Viktor. It walks you through each step.',
  },
];

export function SettingsApiMcpPage({
  onSaved,
  onNavigate,
  onSwitchSection,
}: {
  onSaved: (msg: string) => void;
  onNavigate: (screen: RouteScreen) => void;
  onSwitchSection: (section: 'connected-apps') => void;
}) {
  const [keys, setKeys] = useState<{ id: string; name: string; prefix: string; created: string }[]>([]);
  const [healthMs, setHealthMs] = useState(516);
  const [selectedToolName, setSelectedToolName] = useState<string | null>(null);

  const selectedTool = MCP_TOOLS.find((t) => t.name === selectedToolName) ?? null;

  const copyText = (text: string, msg: string) => {
    navigator.clipboard?.writeText(text);
    onSaved(msg);
  };

  if (selectedTool) {
    return (
      <div className="max-w-[760px]" data-node-id="1:5854">
        <button
          type="button"
          onClick={() => setSelectedToolName(null)}
          className="cursor-pointer text-[13px] font-medium text-[#536477] hover:text-[#062f65]"
        >
          ‹ API &amp; MCP
        </button>

        <div className="mt-5 flex items-center gap-4">
          <div
            className={`flex size-[48px] shrink-0 items-center justify-center rounded-[12px] text-[20px] font-bold ${selectedTool.badgeBg}`}
          >
            {selectedTool.badge}
          </div>
          <div>
            <h1 className="text-[26px] font-medium text-[#062f65]">{selectedTool.name}</h1>
            <p className="text-[13px] text-[#536477]">
              Connect {selectedTool.name} to the Solve AI MCP server.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[12px] border border-[#dde5ef] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#536477]">BUILT BY</p>
                <p className="mt-1 text-[13px] font-medium text-[#062f65]">{selectedTool.builtBy}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-[#536477]">WEBSITE</p>
                <p className="mt-1 text-[13px] font-medium text-[#062f65]">{selectedTool.website} ↗</p>
              </div>
            </div>
            <ActionButton
              label={selectedTool.ctaLabel}
              variant="navy"
              onClick={() =>
                copyText('https://api.solveai.co/api/mcp', `${selectedTool.name} setup link copied`)
              }
            />
          </div>

          <div className="mt-6">
            <h2 className="text-[14px] font-semibold text-[#062f65]">Overview</h2>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#536477]">{selectedTool.overview}</p>
          </div>

          <div className="mt-6">
            <h2 className="text-[14px] font-semibold text-[#062f65]">Setup instructions</h2>
            <div className="mt-3 flex flex-col gap-4">
              {selectedTool.steps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-3">
                  <span className="mt-0.5 w-4 shrink-0 text-[12px] font-semibold text-[#536477]">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-[#062f65]">{step.title}</p>
                    {step.code && (
                      <div className="mt-2 flex items-center justify-between gap-3 rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] px-3.5 py-2.5">
                        <code className="truncate font-mono text-[12px] text-[#062f65]">{step.code}</code>
                        <button
                          type="button"
                          onClick={() => copyText(step.code!, 'Copied to clipboard')}
                          className="shrink-0 cursor-pointer text-[12px] font-medium text-[#536477] hover:text-[#062f65]"
                        >
                          Copy
                        </button>
                      </div>
                    )}
                    {step.note && <p className="mt-2 text-[12px] text-[#536477]">{step.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[#dde5ef] pt-5">
            <h2 className="text-[14px] font-semibold text-[#062f65]">Or ask {selectedTool.name} to help</h2>
            <p className="mt-1 text-[12px] text-[#536477]">{selectedTool.askNote}</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {selectedTool.askButton && (
                <button
                  type="button"
                  onClick={() => onSaved(`Opening ${selectedTool.name} assistant`)}
                  className="h-[34px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-[#f0f4f9] px-3.5 text-[12px] font-medium text-[#062f65] hover:bg-[#e5edf7]"
                >
                  {selectedTool.askButton}
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  copyText(
                    `Connect to Solve AI MCP at https://api.solveai.co/api/mcp and guide me through sign-in.`,
                    'Prompt copied to clipboard'
                  )
                }
                className="h-[34px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-white px-3.5 text-[12px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
              >
                ❐ Copy prompt
              </button>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[12px] text-[#536477]">
          After you connect, the app shows in{' '}
          <button
            type="button"
            onClick={() => onSwitchSection('connected-apps')}
            className="cursor-pointer font-medium text-[#062f65] underline"
          >
            Connected Apps
          </button>
          .
        </p>
      </div>
    );
  }

  return (
    <div data-node-id="1:5854">
      <h1 className="text-[30px] font-medium text-[#062f65]">API &amp; MCP</h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-[14px] font-medium text-[#062f65]">⚡ MCP</span>
        <div className="flex flex-wrap gap-2.5">
          <ActionButton
            label="Connected Apps"
            variant="outline"
            onClick={() => onSwitchSection('connected-apps')}
          />
          <ActionButton
            label="MCP guide"
            arrow="↗"
            variant="outline"
            onClick={() => onNavigate('dashboard-guide')}
          />
        </div>
      </div>

      {/* 12 AI Tools Grid */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MCP_TOOLS.map((tool) => (
          <button
            key={tool.name}
            type="button"
            onClick={() => setSelectedToolName(tool.name)}
            className="flex cursor-pointer items-center justify-between rounded-[10px] border border-[#dde5ef] bg-white px-4 py-3 text-left transition-colors hover:border-[#062f65]/40 hover:bg-[#f8fafc]"
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex size-[34px] shrink-0 items-center justify-center rounded-[8px] text-[14px] font-bold ${tool.badgeBg}`}
              >
                {tool.badge}
              </span>
              <div>
                <p className="text-[14px] font-medium text-[#062f65]">{tool.name}</p>
                <p className="text-[12px] text-[#536477]">{tool.hint}</p>
              </div>
            </div>
            <span className="text-[16px] text-[#536477]">›</span>
          </button>
        ))}
      </div>

      {/* Any other tool */}
      <div className="mt-5 rounded-[12px] border border-[#dde5ef] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[15px] font-medium text-[#062f65]">Any other tool</h2>
            <p className="mt-1 text-[13px] text-[#536477]">
              Copy this prompt and paste it into your coding agent. It connects itself.
            </p>
          </div>
          <ActionButton
            label="Copy prompt"
            variant="outline"
            onClick={() =>
              copyText('https://api.solveai.co/api/mcp', 'MCP endpoint copied to clipboard')
            }
          />
        </div>
        <div className="mt-4 border-t border-[#dde5ef] pt-3.5">
          <p className="text-[10px] font-bold tracking-wider text-[#536477]">SERVER URL</p>
          <div className="mt-1 flex items-center gap-2">
            <code className="font-mono text-[12px] text-[#062f65]">https://api.solveai.co/api/mcp</code>
            <button
              type="button"
              onClick={() => copyText('https://api.solveai.co/api/mcp', 'Server URL copied')}
              className="cursor-pointer text-[12px] text-[#536477] hover:text-[#062f65]"
            >
              ❐
            </button>
          </div>
        </div>
      </div>

      {/* API Health */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[16px] font-medium text-[#062f65]">{'{ }'} API</h2>
          <div className="flex gap-2.5">
            <ActionButton
              label="API reference"
              arrow="↗"
              variant="outline"
              onClick={() => onNavigate('dashboard-guide')}
            />
            <ActionButton
              label="Docs"
              arrow="↗"
              variant="outline"
              onClick={() => onNavigate('dashboard-guide')}
            />
          </div>
        </div>

        <div className="mt-4 rounded-[12px] border border-[#dde5ef] bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#536477]">BASE URL</p>
              <p className="mt-1 font-mono text-[13px] text-[#062f65]">https://api.solveai.co</p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-wider text-[#536477]">STATUS</p>
              <div className="mt-1 flex items-center gap-3 text-[13px]">
                <span className="font-medium text-[#26734c]">● Healthy {healthMs} ms</span>
                <button
                  type="button"
                  onClick={() => {
                    setHealthMs(Math.floor(420 + Math.random() * 180));
                    onSaved('API health check passed');
                  }}
                  className="cursor-pointer text-[12px] font-medium text-[#536477] hover:text-[#062f65] hover:underline"
                >
                  ↻ Check again
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#536477]">Terminal</span>
              <button
                type="button"
                onClick={() =>
                  copyText('curl https://api.solveai.co/api/health', 'Terminal command copied')
                }
                className="cursor-pointer text-[12px] text-[#536477] hover:text-[#062f65]"
              >
                ❐
              </button>
            </div>
            <code className="mt-1.5 block font-mono text-[12px] text-[#062f65]">
              curl https://api.solveai.co/api/health
            </code>
          </div>
        </div>
      </div>

      {/* Keys */}
      <div className="mt-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[16px] font-medium text-[#062f65]">Keys</h2>
          <ActionButton
            label="+ Create key"
            variant="navy"
            onClick={() => {
              const suffix = Math.random().toString(36).slice(2, 8);
              setKeys((prev) => [
                ...prev,
                {
                  id: `key-${Date.now()}`,
                  name: `Workspace key ${prev.length + 1}`,
                  prefix: `slv_live_${suffix}••••`,
                  created: 'Dec 2, 2026',
                },
              ]);
              onSaved('New API key created');
            }}
          />
        </div>

        {keys.length === 0 ? (
          <p className="mt-3 text-[13px] text-[#536477]">No API keys created yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-[#dde5ef] rounded-[12px] border border-[#dde5ef] bg-white">
            {keys.map((k) => (
              <div key={k.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-[14px] font-medium text-[#062f65]">{k.name}</p>
                  <p className="font-mono text-[12px] text-[#536477]">{k.prefix}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[12px] text-[#536477]">{k.created}</span>
                  <button
                    type="button"
                    onClick={() => setKeys((prev) => prev.filter((item) => item.id !== k.id))}
                    className="cursor-pointer text-[12px] font-medium text-[#536477] hover:text-[#062f65]"
                  >
                    Revoke
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function SettingsConfigurationPage({
  profile,
  connections,
  onUpdateProfile,
  onToggleConnection,
  onSaved,
  autonomyLevel,
  onChangeAutonomy,
}: {
  profile: BusinessProfile;
  connections: ConnectionsState;
  onUpdateProfile: (patch: Partial<BusinessProfile>) => void;
  onToggleConnection: (channel: keyof ConnectionsState) => void;
  onSaved: (msg: string) => void;
  autonomyLevel: number;
  onChangeAutonomy: (val: number) => void;
}) {
  const [form, setForm] = useState({
    name: profile.name,
    website: profile.website,
    services: profile.services,
    location: profile.location,
    hours: profile.hours,
    languages: profile.languages,
    directionNote: profile.directionNote,
  });

  const setAutonomyLevel = (val: number) => {
    onChangeAutonomy(val);
  };

  const autonomyLabel =
    autonomyLevel <= 25
      ? 'Supervised · Drafts & asks before acting'
      : autonomyLevel <= 60
      ? 'Balanced · Handles routine tasks, asks on exceptions'
      : autonomyLevel <= 85
      ? 'High Autonomy · Acts within policy, summarizes after'
      : 'Full Autopilot · Executes end-to-end 24/7';

  return (
    <div>
      <h1 className="text-[30px] font-medium text-[#062f65]">Configuration</h1>
      <p className="mt-1 text-[14px] text-[#536477]">
        Update your business profile, opening hours, approval boundaries, and channel connections.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="flex flex-col gap-6 xl:col-span-8">
          {/* Business profile card */}
          <form
            className="rounded-[12px] border border-[#dde5ef] bg-white p-6"
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateProfile({
                name: form.name,
                website: form.website,
                services: form.services,
                location: form.location,
                hours: form.hours,
                languages: form.languages,
                hoursVerified: true,
              });
              onSaved('Business configuration updated');
            }}
          >
            <h2 className="text-[18px] font-medium text-[#062f65]">Business profile</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-[#062f65]">Business name</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-[#062f65]">Website</span>
                <input
                  type="text"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-[13px] font-medium text-[#062f65]">Services</span>
                <input
                  type="text"
                  value={form.services}
                  onChange={(e) => setForm({ ...form, services: e.target.value })}
                  className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-[#062f65]">Location &amp; timezone</span>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-[#062f65]">Opening hours</span>
                <input
                  type="text"
                  value={form.hours}
                  onChange={(e) => setForm({ ...form, hours: e.target.value })}
                  className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-[13px] font-medium text-[#062f65]">Languages</span>
                <input
                  type="text"
                  value={form.languages}
                  onChange={(e) => setForm({ ...form, languages: e.target.value })}
                  className="h-[42px] rounded-[8px] border border-[#dde5ef] px-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
                />
              </label>
            </div>
            <div className="mt-5 flex justify-end border-t border-[#dde5ef] pt-4">
              <ActionButton type="submit" label="Save configuration" arrow="↗" variant="navy" />
            </div>
          </form>

          {/* Direction & Boundaries */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <h2 className="text-[18px] font-medium text-[#062f65]">Amara’s direction &amp; boundaries</h2>
            <p className="mt-1 text-[13px] text-[#536477]">
              Adjust how Amara qualifies enquiries and when she waits for your approval.
            </p>
            <textarea
              rows={3}
              value={form.directionNote}
              onChange={(e) => setForm({ ...form, directionNote: e.target.value })}
              className="mt-4 w-full rounded-[8px] border border-[#dde5ef] p-3.5 text-[14px] text-[#062f65] outline-none focus:border-[#062f65]"
            />
            <div className="mt-4 flex justify-end">
              <ActionButton
                label="Update direction"
                arrow="↗"
                variant="outline"
                onClick={() => {
                  onUpdateProfile({ directionNote: form.directionNote, directionApplied: true });
                  onSaved('Amara direction updated');
                }}
              />
            </div>
          </div>

          {/* Autonomy Level Slider */}
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[18px] font-medium text-[#062f65]">Autonomy level</h2>
                <p className="mt-1 text-[13px] text-[#536477]">
                  Slide to set how independently Amara handles calls, chats, and bookings.
                </p>
              </div>
              <span className="rounded-full bg-[#eff6ff] px-3 py-1 text-[12px] font-semibold text-[#062f65]">
                {autonomyLevel}%
              </span>
            </div>

            <div className="mt-5">
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={autonomyLevel}
                onChange={(e) => setAutonomyLevel(Number(e.target.value))}
                aria-label="Amara autonomy level"
                className="h-2 w-full cursor-pointer accent-[#062f65]"
              />
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { label: 'Supervised', val: 25 },
                  { label: 'Balanced', val: 50 },
                  { label: 'High', val: 75 },
                  { label: 'Autopilot', val: 100 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setAutonomyLevel(preset.val)}
                    className={`cursor-pointer rounded-[8px] border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                      autonomyLevel === preset.val
                        ? 'border-[#062f65] bg-[#062f65] text-white'
                        : 'border-[#dde5ef] bg-[#f8fafc] text-[#062f65] hover:bg-[#f0f4f9]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[13px] font-medium text-[#062f65]">{autonomyLabel}</p>
            </div>

            <div className="mt-4 flex justify-end border-t border-[#dde5ef] pt-4">
              <ActionButton
                label="Apply autonomy"
                arrow="↗"
                variant="navy"
                onClick={() => onSaved(`Autonomy level set to ${autonomyLevel}%`)}
              />
            </div>
          </div>
        </div>

        {/* Right column: Channel connections */}
        <div className="flex flex-col gap-6 xl:col-span-4">
          <div className="rounded-[12px] border border-[#dde5ef] bg-white p-6">
            <h2 className="text-[18px] font-medium text-[#062f65]">Channel connections</h2>
            <p className="mt-1 text-[13px] text-[#536477]">
              Toggle which channels Amara can access.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {(
                [
                  { key: 'email', label: 'Email inbox', desc: 'Customer enquiries' },
                  { key: 'phone', label: 'Business number', desc: 'Calls & SMS' },
                  { key: 'whatsapp', label: 'WhatsApp Business', desc: '24/7 chats & voice notes' },
                  { key: 'calendar', label: 'Calendar', desc: 'Discovery call booking' },
                ] as const
              ).map((ch) => {
                const active = connections[ch.key];
                return (
                  <div
                    key={ch.key}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-[#dde5ef] p-3.5"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-[#062f65]">{ch.label}</p>
                      <p className="text-[12px] text-[#536477]">{ch.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleConnection(ch.key);
                        onSaved(`${ch.label} ${active ? 'disconnected' : 'connected'}`);
                      }}
                      className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[12px] font-medium ${
                        active ? 'bg-[#062f65] text-white' : 'bg-[#f0f4f9] text-[#062f65]'
                      }`}
                    >
                      {active ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[12px] bg-[#eff6ff] p-6">
            <h3 className="text-[17px] font-medium text-[#062f65]">Your final say</h3>
            <p className="mt-2 text-[13px] leading-[1.45] text-[#536477]">
              Changes here take effect immediately without restarting your workspace. Pricing exceptions and sensitive enquiries always wait for your approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
