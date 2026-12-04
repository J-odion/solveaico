import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type AutonomyTier = 'Supervised' | 'Balanced' | 'Autonomous';

export type WorkspaceItem = {
  id: string;
  name: string;
  workspaceCode: string;
  workflows: number;
  status: 'Live' | 'Paused';
};

export type AgentItem = {
  id: string;
  name: string;
  badge?: string;
  type: 'Outbound' | 'Inbound';
  enabled: boolean;
  workspace: string;
  created: string;
};

export type ContactItem = {
  id: string;
  name: string;
  phone: string;
  email: string;
  workspace: string;
  category: string;
  leadSource: string;
  outcome: 'Qualified' | 'Pending' | 'Booked';
  lastTouch: string;
  nextCall: string;
  daysAgo: number;
  isInternal?: boolean;
};

export type ApprovalStatus = 'pending' | 'approved' | 'hold' | 'manual';

export type ApprovalItem = {
  id: string;
  title: string;
  contactName: string;
  channel: 'Call' | 'WhatsApp' | 'Calendar' | 'Sequence';
  summary: string;
  proposedAction: string;
  confidence: string;
  requestedAt: string;
  status: ApprovalStatus;
};

export type CampaignRunItem = {
  id: string;
  name: string;
  contactsCount: number;
  scheduleSlot: string;
  reminderChannel: string;
  status: 'Scheduled' | 'Running';
  createdAt: string;
};

export type WorkspaceTargetScreen =
  | 'dashboard-approvals'
  | 'dashboard-analytics'
  | 'dashboard-calendars'
  | 'dashboard-whatsapp'
  | 'dashboard-calls'
  | 'dashboard-sequences'
  | 'dashboard-contacts'
  | 'dashboard-agents';

export type AmaraFeedItem = {
  id: string;
  title: string;
  detail: string;
  mode: 'Autonomous' | 'Needs Approval' | 'Manual Override';
  timestamp: string;
  targetScreen?: WorkspaceTargetScreen;
};

export type ConversationFunctionCall = {
  name: string;
  status: 'Executed' | 'Needs Approval' | 'Report';
  summary: string;
  targetScreen?: WorkspaceTargetScreen;
};

export type ConversationMessage = {
  id: string;
  sender: 'user' | 'amara';
  text: string;
  timestamp: string;
  functionCall?: ConversationFunctionCall;
};

type PersistedWorkspaceState = {
  autonomyLevel: number;
  workspaces: WorkspaceItem[];
  agents: AgentItem[];
  contacts: ContactItem[];
  approvals: ApprovalItem[];
  campaigns: CampaignRunItem[];
  feed: AmaraFeedItem[];
  conversation: ConversationMessage[];
};

const STORAGE_KEY = 'amara_workspace_state_v2';

const DEFAULT_WORKSPACES: WorkspaceItem[] = [
  {
    id: 'ws-1',
    name: 'Northstar Studio',
    workspaceCode: 'amr_47b3765b938ba364',
    workflows: 3,
    status: 'Live',
  },
];

const DEFAULT_AGENTS: AgentItem[] = [
  {
    id: 'agent-amara-inbound',
    name: 'Amara Inbound',
    badge: 'Primary',
    type: 'Inbound',
    enabled: true,
    workspace: 'Northstar Studio',
    created: 'Nov 27, 2026',
  },
  {
    id: 'agent-amara-outbound',
    name: 'Amara Follow-Up',
    badge: 'Adaptive',
    type: 'Outbound',
    enabled: true,
    workspace: 'Northstar Studio',
    created: 'Dec 1, 2026',
  },
];

const DEFAULT_CONTACTS: ContactItem[] = [
  {
    id: 'c-1',
    name: 'Chidi Okafor',
    phone: '+234 803 412 8890',
    email: 'chidi@koraatelier.ng',
    workspace: 'Northstar Studio',
    category: 'Brand Retainer',
    leadSource: 'Website Form',
    outcome: 'Qualified',
    lastTouch: 'Today, 09:12',
    nextCall: 'Tomorrow, 10:00',
    daysAgo: 0,
  },
  {
    id: 'c-2',
    name: 'Zainab Bello',
    phone: '+234 809 218 4410',
    email: 'zainab@vervefoods.co',
    workspace: 'Northstar Studio',
    category: 'Web Redesign',
    leadSource: 'WhatsApp Inbound',
    outcome: 'Booked',
    lastTouch: 'Yesterday',
    nextCall: 'Fri, 14:30',
    daysAgo: 1,
  },
  {
    id: 'c-3',
    name: 'Tunde Adeyemi',
    phone: '+234 812 554 0091',
    email: 'tunde@oakridge.ng',
    workspace: 'Northstar Studio',
    category: 'VIP Enquiry',
    leadSource: 'Instagram DM',
    outcome: 'Pending',
    lastTouch: '2 days ago',
    nextCall: 'Unscheduled',
    daysAgo: 2,
  },
  {
    id: 'c-4',
    name: 'Amaka Nwosu (Internal)',
    phone: '+234 802 100 3311',
    email: 'amaka@northstar.studio',
    workspace: 'Northstar Studio',
    category: 'Team',
    leadSource: 'Internal',
    outcome: 'Qualified',
    lastTouch: '5 days ago',
    nextCall: 'None',
    daysAgo: 5,
    isInternal: true,
  },
];

const DEFAULT_APPROVALS: ApprovalItem[] = [
  {
    id: 'apr-1',
    title: 'Confirm VIP discovery call booking',
    contactName: 'Tunde Adeyemi',
    channel: 'Calendar',
    summary:
      'Amara qualified Tunde on WhatsApp for a full brand + web scope (₦4.5M budget, January launch) and held Friday 11:00am WAT.',
    proposedAction: 'Send Google Calendar invite & WhatsApp confirmation',
    confidence: '96% match to approval rule',
    requestedAt: '4 mins ago',
    status: 'pending',
  },
  {
    id: 'apr-2',
    title: 'Approve custom pricing range reply',
    contactName: 'Chidi Okafor',
    channel: 'WhatsApp',
    summary:
      'Chidi asked for a multi-brand retainer discount. Under Balanced Autonomy, Amara drafted a response without sending it.',
    proposedAction: 'Reply with tiered retainer options & invite to 15-min review',
    confidence: 'Flagged: custom pricing exception',
    requestedAt: '18 mins ago',
    status: 'pending',
  },
];

const DEFAULT_CAMPAIGNS: CampaignRunItem[] = [
  {
    id: 'camp-initial-1',
    name: 'Discovery Call + Reminder Sequence',
    contactsCount: 3,
    scheduleSlot: '15 mins after call (09:00 – 17:00 WAT)',
    reminderChannel: 'WhatsApp + SMS',
    status: 'Running',
    createdAt: 'Today, 09:05',
  },
];

const DEFAULT_FEED: AmaraFeedItem[] = [
  {
    id: 'feed-1',
    title: 'Auto-configured business hours & Lagos WAT timezone',
    detail: 'Applied Mon–Sat, 9:00am–6:00pm across inbound calls and WhatsApp auto-replies.',
    mode: 'Autonomous',
    timestamp: 'Just now',
    targetScreen: 'dashboard-calendars',
  },
  {
    id: 'feed-2',
    title: 'Held VIP discovery booking for Tunde Adeyemi',
    detail: 'Waiting on your 1-click sign-off before sending the calendar invite.',
    mode: 'Needs Approval',
    timestamp: '4 mins ago',
    targetScreen: 'dashboard-approvals',
  },
  {
    id: 'feed-3',
    title: 'Drafted 2-step call + WhatsApp reminder sequence',
    detail: 'Pre-loaded with Northstar Studio qualification script and 15-min reminder window.',
    mode: 'Autonomous',
    timestamp: '22 mins ago',
    targetScreen: 'dashboard-sequences',
  },
];

const DEFAULT_CONVERSATION: ConversationMessage[] = [
  {
    id: 'msg-init-1',
    sender: 'amara',
    text: 'I’m online and managing your workspace under Balanced Autonomy (65%). Ask me for a live report, or prompt me to add contacts, launch sequences, create agents, or resolve approvals.',
    timestamp: 'Just now',
    functionCall: {
      name: 'workspace_bootstrap',
      status: 'Executed',
      summary: 'Synced 4 contacts, 2 active agents, and 2 pending approval gates.',
      targetScreen: 'dashboard-analytics',
    },
  },
];

function loadInitialState(): PersistedWorkspaceState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedWorkspaceState>;
        return {
          autonomyLevel: typeof parsed.autonomyLevel === 'number' ? parsed.autonomyLevel : 65,
          workspaces: Array.isArray(parsed.workspaces) && parsed.workspaces.length > 0 ? parsed.workspaces : DEFAULT_WORKSPACES,
          agents: Array.isArray(parsed.agents) && parsed.agents.length > 0 ? parsed.agents : DEFAULT_AGENTS,
          contacts: Array.isArray(parsed.contacts) && parsed.contacts.length > 0 ? parsed.contacts : DEFAULT_CONTACTS,
          approvals: Array.isArray(parsed.approvals) && parsed.approvals.length > 0 ? parsed.approvals : DEFAULT_APPROVALS,
          campaigns: Array.isArray(parsed.campaigns) && parsed.campaigns.length > 0 ? parsed.campaigns : DEFAULT_CAMPAIGNS,
          feed: Array.isArray(parsed.feed) && parsed.feed.length > 0 ? parsed.feed : DEFAULT_FEED,
          conversation: Array.isArray(parsed.conversation) && parsed.conversation.length > 0 ? parsed.conversation : DEFAULT_CONVERSATION,
        };
      }
    } catch {
      // Fall back to defaults on malformed storage
    }
  }
  return {
    autonomyLevel: 65,
    workspaces: DEFAULT_WORKSPACES,
    agents: DEFAULT_AGENTS,
    contacts: DEFAULT_CONTACTS,
    approvals: DEFAULT_APPROVALS,
    campaigns: DEFAULT_CAMPAIGNS,
    feed: DEFAULT_FEED,
    conversation: DEFAULT_CONVERSATION,
  };
}

export function getAutonomyTier(level: number): AutonomyTier {
  if (level < 35) return 'Supervised';
  if (level < 75) return 'Balanced';
  return 'Autonomous';
}

type WorkspaceContextValue = {
  autonomyLevel: number;
  autonomyTier: AutonomyTier;
  setAutonomyLevel: (level: number) => void;
  workspaces: WorkspaceItem[];
  addWorkspace: (name: string) => void;
  toggleWorkspaceStatus: (id: string) => void;
  agents: AgentItem[];
  addAgent: (name: string, type: 'Inbound' | 'Outbound', workspace?: string) => void;
  toggleAgentEnabled: (id: string) => void;
  contacts: ContactItem[];
  addContact: (contact: Omit<ContactItem, 'id' | 'lastTouch' | 'daysAgo'>) => void;
  approvals: ApprovalItem[];
  pendingApprovalsCount: number;
  resolveApproval: (id: string, status: ApprovalStatus) => void;
  pushApproval: (item: Omit<ApprovalItem, 'id' | 'requestedAt' | 'status'>) => void;
  campaigns: CampaignRunItem[];
  addCampaign: (campaign: Omit<CampaignRunItem, 'id' | 'createdAt'>) => void;
  feed: AmaraFeedItem[];
  pushFeedItem: (item: Omit<AmaraFeedItem, 'id' | 'timestamp'>) => void;
  conversation: ConversationMessage[];
  clearConversation: () => void;
  runAmaraInstruction: (instruction: string) => string;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({
  businessName,
  children,
}: {
  businessName: string;
  children: ReactNode;
}) {
  const [state, setState] = useState<PersistedWorkspaceState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    setState((prev) => ({
      ...prev,
      workspaces: prev.workspaces.map((ws, idx) =>
        idx === 0 && ws.name !== businessName ? { ...ws, name: businessName } : ws
      ),
    }));
  }, [businessName]);

  const setAutonomyLevel = (level: number) => {
    const clamped = Math.max(0, Math.min(100, level));
    const tier = getAutonomyTier(clamped);
    setState((prev) => ({
      ...prev,
      autonomyLevel: clamped,
      feed: [
        {
          id: `feed-${Date.now()}`,
          title: `Autonomy set to ${tier} (${clamped}%)`,
          detail:
            tier === 'Supervised'
              ? 'Amara will prepare drafts and pause for approval before sending or booking.'
              : tier === 'Balanced'
                ? 'Routine enquiries run automatically; pricing and VIP bookings require approval.'
                : 'Amara executes calls, WhatsApp replies, and calendar bookings end-to-end.',
          mode: tier === 'Supervised' ? 'Needs Approval' : 'Autonomous',
          timestamp: 'Just now',
          targetScreen: 'dashboard-approvals',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const addWorkspace = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      workspaces: [
        ...prev.workspaces,
        {
          id: `ws-${Date.now()}`,
          name: clean,
          workspaceCode: `amr_${Math.random().toString(16).slice(2, 16)}`,
          workflows: 1,
          status: 'Live',
        },
      ],
      feed: [
        {
          id: `feed-${Date.now()}`,
          title: `Provisioned workspace "${clean}"`,
          detail: 'Default inbound rules and qualification templates cloned automatically.',
          mode: 'Autonomous',
          timestamp: 'Just now',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const toggleWorkspaceStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      workspaces: prev.workspaces.map((ws) =>
        ws.id === id ? { ...ws, status: ws.status === 'Live' ? 'Paused' : 'Live' } : ws
      ),
    }));
  };

  const addAgent = (name: string, type: 'Inbound' | 'Outbound', workspace?: string) => {
    const clean = name.trim();
    if (!clean) return;
    const targetWs = workspace || state.workspaces[0]?.name || businessName;
    setState((prev) => ({
      ...prev,
      agents: [
        ...prev.agents,
        {
          id: `agent-${Date.now()}`,
          name: clean,
          type,
          enabled: true,
          workspace: targetWs,
          created: 'Dec 4, 2026',
        },
      ],
      feed: [
        {
          id: `feed-${Date.now()}`,
          title: `Created ${type.toLowerCase()} agent "${clean}"`,
          detail: `Assigned to ${targetWs} and ready for routing.`,
          mode: 'Autonomous',
          timestamp: 'Just now',
          targetScreen: 'dashboard-agents',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const toggleAgentEnabled = (id: string) => {
    setState((prev) => ({
      ...prev,
      agents: prev.agents.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)),
    }));
  };

  const addContact = (contact: Omit<ContactItem, 'id' | 'lastTouch' | 'daysAgo'>) => {
    setState((prev) => ({
      ...prev,
      contacts: [
        {
          ...contact,
          id: `c-${Date.now()}`,
          lastTouch: 'Just now',
          daysAgo: 0,
        },
        ...prev.contacts,
      ],
      feed: [
        {
          id: `feed-${Date.now()}`,
          title: `Added ${contact.name} (${contact.category || 'Lead'})`,
          detail: `Source: ${contact.leadSource || 'Manual'} · Queued for Amara qualification.`,
          mode: 'Manual Override',
          timestamp: 'Just now',
          targetScreen: 'dashboard-contacts',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const resolveApproval = (id: string, status: ApprovalStatus) => {
    setState((prev) => {
      const target = prev.approvals.find((a) => a.id === id);
      const nextApprovals = prev.approvals.map((a) => (a.id === id ? { ...a, status } : a));
      const label =
        status === 'approved'
          ? 'Approved'
          : status === 'manual'
            ? 'Took over manually'
            : 'Placed on hold';
      return {
        ...prev,
        approvals: nextApprovals,
        feed: target
          ? [
              {
                id: `feed-${Date.now()}`,
                title: `${label}: ${target.contactName}`,
                detail: target.proposedAction,
                mode: status === 'manual' ? 'Manual Override' : 'Autonomous',
                timestamp: 'Just now',
                targetScreen: 'dashboard-approvals',
              },
              ...prev.feed.slice(0, 9),
            ]
          : prev.feed,
      };
    });
  };

  const pushApproval = (item: Omit<ApprovalItem, 'id' | 'requestedAt' | 'status'>) => {
    setState((prev) => ({
      ...prev,
      approvals: [
        {
          ...item,
          id: `apr-${Date.now()}`,
          requestedAt: 'Just now',
          status: 'pending',
        },
        ...prev.approvals,
      ],
      feed: [
        {
          id: `feed-${Date.now()}`,
          title: `Queued for approval: ${item.contactName}`,
          detail: item.title,
          mode: 'Needs Approval',
          timestamp: 'Just now',
          targetScreen: 'dashboard-approvals',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const addCampaign = (campaign: Omit<CampaignRunItem, 'id' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      campaigns: [
        {
          ...campaign,
          id: `camp-${Date.now()}`,
          createdAt: 'Just now',
        },
        ...prev.campaigns,
      ],
      feed: [
        {
          id: `feed-${Date.now()}`,
          title: `Launched sequence "${campaign.name}"`,
          detail: `${campaign.contactsCount} contacts · ${campaign.reminderChannel} (${campaign.scheduleSlot})`,
          mode: 'Autonomous',
          timestamp: 'Just now',
          targetScreen: 'dashboard-sequences',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const pushFeedItem = (item: Omit<AmaraFeedItem, 'id' | 'timestamp'>) => {
    setState((prev) => ({
      ...prev,
      feed: [
        {
          ...item,
          id: `feed-${Date.now()}`,
          timestamp: 'Just now',
        },
        ...prev.feed.slice(0, 9),
      ],
    }));
  };

  const clearConversation = () => {
    setState((prev) => ({
      ...prev,
      conversation: DEFAULT_CONVERSATION,
    }));
  };

  const runAmaraInstruction = (instruction: string): string => {
    const clean = instruction.trim();
    if (!clean) return 'Please enter an instruction for Amara.';
    const lower = clean.toLowerCase();
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMsg: ConversationMessage = {
      id: `msg-u-${Date.now()}`,
      sender: 'user',
      text: clean,
      timestamp: nowTime,
    };

    let replyText = '';
    let fnCall: ConversationFunctionCall = {
      name: 'apply_workspace_rule',
      status: 'Executed',
      summary: 'Updated workspace routing rules.',
    };

    if (lower.includes('report') || lower.includes('overview') || lower.includes('summary') || lower.includes('status')) {
      const pending = state.approvals.filter((a) => a.status === 'pending').length;
      const qualified = state.contacts.filter((c) => c.outcome === 'Qualified' || c.outcome === 'Booked').length;
      const activeAgents = state.agents.filter((a) => a.enabled).length;
      replyText = `Here is your live ${businessName} report: ${activeAgents} active agents are running at ${getAutonomyTier(state.autonomyLevel)} (${state.autonomyLevel}%). ${qualified} of ${state.contacts.length} contacts are qualified or booked, ${state.campaigns.length} call sequence(s) are active, and ${pending} item(s) await your approval.`;
      fnCall = {
        name: 'generate_workspace_report',
        status: 'Report',
        summary: `${qualified}/${state.contacts.length} qualified · ${pending} waiting approval · ${activeAgents} active agents`,
        targetScreen: 'dashboard-analytics',
      };
    } else if (lower.includes('add contact') || lower.includes('new contact') || lower.includes('create contact')) {
      const nameMatch = clean.replace(/^(add|new|create)\s+contact\s*/i, '').trim();
      const contactName = nameMatch ? nameMatch.split(/[,\-]/)[0].trim() : 'New Studio Lead';
      addContact({
        name: contactName,
        phone: '+234 803 555 0199',
        email: '',
        workspace: state.workspaces[0]?.name || businessName,
        category: 'Inbound Lead',
        leadSource: 'Amara Prompt',
        outcome: 'Pending',
        nextCall: 'Tomorrow, 10:00',
      });
      replyText = `Added "${contactName}" to Contacts and queued them for qualification.`;
      fnCall = {
        name: 'create_contact',
        status: 'Executed',
        summary: `Contact "${contactName}" created in ${businessName}`,
        targetScreen: 'dashboard-contacts',
      };
    } else if (lower.includes('approve') && (lower.includes('all') || lower.includes('pending') || lower.includes('vip') || lower.includes('booking'))) {
      const firstPending = state.approvals.find((a) => a.status === 'pending');
      if (firstPending) {
        resolveApproval(firstPending.id, 'approved');
        replyText = `Approved and executed "${firstPending.title}" for ${firstPending.contactName}.`;
        fnCall = {
          name: 'resolve_approval',
          status: 'Executed',
          summary: `Executed: ${firstPending.proposedAction}`,
          targetScreen: 'dashboard-approvals',
        };
      } else {
        replyText = 'There are no pending approvals right now — everything is already resolved.';
        fnCall = {
          name: 'check_approvals',
          status: 'Report',
          summary: '0 pending approvals in queue',
          targetScreen: 'dashboard-approvals',
        };
      }
    } else if (lower.includes('sequence') || lower.includes('campaign') || lower.includes('follow up') || lower.includes('follow-up')) {
      const count = Math.max(1, state.contacts.length);
      addCampaign({
        name: 'Amara Prompted Follow-Up',
        contactsCount: count,
        scheduleSlot: '15 mins after call (09:00 – 17:00 WAT)',
        reminderChannel: 'WhatsApp + SMS',
        status: 'Running',
      });
      replyText = `Launched "Amara Prompted Follow-Up" for ${count} synced contacts with a 15-minute WhatsApp + SMS reminder.`;
      fnCall = {
        name: 'launch_call_sequence',
        status: 'Executed',
        summary: `Started sequence across ${count} contacts`,
        targetScreen: 'dashboard-sequences',
      };
    } else if (lower.includes('autonom') || lower.includes('supervis') || lower.includes('manual')) {
      const nextLevel = lower.includes('supervis') || lower.includes('strict') ? 25 : lower.includes('full') || lower.includes('high') ? 88 : 65;
      setAutonomyLevel(nextLevel);
      const tier = getAutonomyTier(nextLevel);
      replyText = `Updated workspace autonomy to ${tier} (${nextLevel}%).`;
      fnCall = {
        name: 'update_autonomy_rule',
        status: 'Executed',
        summary: `Autonomy set to ${tier} (${nextLevel}%)`,
        targetScreen: 'dashboard-approvals',
      };
    } else if (lower.includes('agent') || lower.includes('voice')) {
      const agentName = `Amara ${lower.includes('outbound') ? 'Outbound' : 'Concierge'}`;
      addAgent(agentName, lower.includes('outbound') ? 'Outbound' : 'Inbound');
      replyText = `Created and activated "${agentName}" for ${businessName}.`;
      fnCall = {
        name: 'create_voice_agent',
        status: 'Executed',
        summary: `Activated ${agentName}`,
        targetScreen: 'dashboard-agents',
      };
    } else if (lower.includes('hold') || lower.includes('vip') || lower.includes('review') || lower.includes('route')) {
      pushApproval({
        title: 'Approval rule checkpoint added',
        contactName: 'VIP / Pricing Rule',
        channel: 'WhatsApp',
        summary: `Created from your prompt: "${clean}"`,
        proposedAction: 'Hold for human review before confirming booking',
        confidence: 'Custom rule active',
      });
      replyText = 'Added a new human approval checkpoint and queued it for your review.';
      fnCall = {
        name: 'create_approval_gate',
        status: 'Needs Approval',
        summary: clean,
        targetScreen: 'dashboard-approvals',
      };
    } else {
      pushFeedItem({
        title: `Executed instruction: "${clean.slice(0, 48)}${clean.length > 48 ? '…' : ''}"`,
        detail: 'Amara updated routing rules and synced workspace configuration.',
        mode: 'Autonomous',
      });
      replyText = `Done — I applied "${clean}" to ${businessName} and logged it in your autonomous feed.`;
      fnCall = {
        name: 'apply_workspace_rule',
        status: 'Executed',
        summary: clean,
      };
    }

    const amaraMsg: ConversationMessage = {
      id: `msg-a-${Date.now() + 1}`,
      sender: 'amara',
      text: replyText,
      timestamp: nowTime,
      functionCall: fnCall,
    };

    setState((prev) => ({
      ...prev,
      conversation: [...prev.conversation, userMsg, amaraMsg],
    }));

    return replyText;
  };

  const pendingApprovalsCount = state.approvals.filter((a) => a.status === 'pending').length;

  return (
    <WorkspaceContext.Provider
      value={{
        autonomyLevel: state.autonomyLevel,
        autonomyTier: getAutonomyTier(state.autonomyLevel),
        setAutonomyLevel,
        workspaces: state.workspaces,
        addWorkspace,
        toggleWorkspaceStatus,
        agents: state.agents,
        addAgent,
        toggleAgentEnabled,
        contacts: state.contacts,
        addContact,
        approvals: state.approvals,
        pendingApprovalsCount,
        resolveApproval,
        pushApproval,
        campaigns: state.campaigns,
        addCampaign,
        feed: state.feed,
        pushFeedItem,
        conversation: state.conversation,
        clearConversation,
        runAmaraInstruction,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return ctx;
}
