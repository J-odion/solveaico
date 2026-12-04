import { useState } from 'react';
import imgAgentsIcon from '../assets/icon-agents.svg';
import imgCallsIcon from '../assets/icon-calls.svg';
import imgCalendarIcon from '../assets/icon-calendar.svg';
import imgContactsIcon from '../assets/icon-contacts.svg';
import imgSettingsIcon from '../assets/icon-settings.svg';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';

type DocArticle = {
  title: string;
  section: string;
  summary: string;
  body: string;
  highlights: { label: string; detail: string }[];
};

const DOC_CONTENT: DocArticle[] = [
  {
    title: 'Overview',
    section: 'START HERE',
    summary:
      'Amara is an agent-driven operations platform where AI handles setup, qualification, and follow-ups while routing key decisions to your approval queue.',
    body: 'A lead fills in a form at 9:04. By 9:05 Amara has called or messaged them on WhatsApp, checked your Google or Apple Calendar availability, and either booked the slot or queued an approval checkpoint.',
    highlights: [
      { label: 'Autonomous Setup', detail: 'Business hours, qualification rules, and reminders are pre-configured.' },
      { label: 'Human-in-the-Loop', detail: 'Adjust autonomy from Supervised to Balanced or Autonomous at any time.' },
    ],
  },
  {
    title: 'Quickstart',
    section: 'START HERE',
    summary: 'Go from workspace creation to your first live Amara conversation in under two minutes.',
    body: 'Connect WhatsApp or a phone number, verify your calendar hours, and type a plain-English instruction in Amara Hub such as "Hold VIP bookings for my approval."',
    highlights: [
      { label: '1. Set Autonomy', detail: 'Use the slider in Amara Hub or Settings → Configuration.' },
      { label: '2. Connect Channels', detail: 'Link Google Calendar, Apple Calendar, and WhatsApp.' },
    ],
  },
  {
    title: 'Amara Live',
    section: 'CORE PLATFORM',
    summary: 'Real-time voice and conversational intelligence powered by Solve AI.',
    body: 'Amara Live adapts tone, pacing, and language—including English, Nigerian Pidgin, Yoruba, Hausa, and Igbo—while logging every transcript and outcome.',
    highlights: [
      { label: 'Low-Latency Voice', detail: 'Natural turn-taking with instant interruption handling.' },
      { label: 'Instant Takeover', detail: 'Pause Amara and step into any call or WhatsApp thread manually.' },
    ],
  },
  {
    title: 'Autonomy & Approvals',
    section: 'CORE PLATFORM',
    summary: 'Control exactly what Amara executes automatically vs. what requires your sign-off.',
    body: 'Under Balanced Autonomy, routine enquiries and reminders run automatically while custom pricing, VIP bookings, and exceptions pause in your Approvals queue.',
    highlights: [
      { label: 'Supervised (<35%)', detail: 'Amara drafts replies and holds every booking for review.' },
      { label: 'Autonomous (75%+)', detail: 'Amara executes end-to-end within your calendar and script guardrails.' },
    ],
  },
  {
    title: 'How Solve AI works',
    section: 'ARCHITECTURE',
    summary: 'One unified context connecting Contacts, Sequences, Calendars, Calls, and WhatsApp.',
    body: 'Every update you make—whether via the Amara Hub instruction bar or directly in a screen—synchronizes across your workspace immediately.',
    highlights: [
      { label: 'Unified State', detail: 'Contacts added in Operations are immediately available in Sequences.' },
      { label: 'Audit Trail', detail: 'Every autonomous action and manual override is logged on your Home feed.' },
    ],
  },
  {
    title: 'Agents',
    section: 'OPERATIONS',
    summary: 'Inbound and outbound Amara agents tailored to each workspace.',
    body: 'Create specialized agents in Operations → Agents, assign them to a workspace, and pause or launch them in one click.',
    highlights: [
      { label: 'Inbound Agents', detail: 'Answer incoming calls and qualify new enquiries immediately.' },
      { label: 'Outbound Follow-Up', detail: 'Run multi-step call + WhatsApp reminder sequences.' },
    ],
  },
  {
    title: 'Sequences',
    section: 'OPERATIONS',
    summary: 'Coordinate simultaneous calls and scheduled WhatsApp/SMS reminders for up to 300 contacts.',
    body: 'Define a call script, attach a follow-up reminder message and time slot, and launch batch outreach with full category and lead-source tracking.',
    highlights: [
      { label: 'Batch Capacity', detail: 'Select up to 300 contacts per sequence run.' },
      { label: 'Multi-Channel', detail: 'Combine voice outreach with timed reminder messages.' },
    ],
  },
  {
    title: 'Phone Numbers',
    section: 'CHANNELS',
    summary: 'Provision local or international numbers and link them to your Amara agents.',
    body: 'Assign dedicated inbound and outbound numbers per workspace so callers always see a consistent business identity.',
    highlights: [
      { label: 'Caller ID', detail: 'Display your verified business name and number.' },
      { label: 'Fallback Routing', detail: 'Forward unanswered calls directly to a human rep.' },
    ],
  },
  {
    title: 'Voices',
    section: 'CHANNELS',
    summary: 'Choose regional Nigerian or international voices—or clone your own team voice.',
    body: 'Preview voices like Adaeze, Tunde, Amina, Chidi, River, and Heath directly from Amara Hub or Settings → Agents & Voice.',
    highlights: [
      { label: 'Local Accents', detail: 'Built for natural Lagos and international conversations.' },
      { label: 'Custom Voice', detail: 'Record a 20-second sample and review before activating.' },
    ],
  },
  {
    title: 'Calendars',
    section: 'CHANNELS',
    summary: 'Two-way sync with Google Calendar and Apple Calendar.',
    body: 'Amara respects your working hours, buffers, and approval rules before confirming any discovery call.',
    highlights: [
      { label: 'Google & Apple', detail: 'Connect either or both calendars in Conversations → Calendars.' },
      { label: 'Timezone Aware', detail: 'Automatically converts WAT, GMT, and EST slots.' },
    ],
  },
  {
    title: 'WhatsApp',
    section: 'CHANNELS',
    summary: 'View live WhatsApp conversations alongside call history with instant human takeover.',
    body: 'Monitor how Amara qualifies leads on WhatsApp, inspect drafted replies, or pause automation to reply personally.',
    highlights: [
      { label: 'Unified Threads', detail: 'See qualification tags and approval status inline.' },
      { label: 'One-Click Handoff', detail: 'Switch between Amara and Manual mode per conversation.' },
    ],
  },
  {
    title: 'Contacts',
    section: 'OPERATIONS',
    summary: 'Filterable contact directory with category, lead source, and outcome tracking.',
    body: 'Search by name or phone and filter by Workspace, Date Range, Outcome, Contact Scope, or Next Call schedule.',
    highlights: [
      { label: 'CSV Import', detail: 'Bulk-load leads into your workspace in seconds.' },
      { label: 'Lead Attribution', detail: 'Track Website, WhatsApp, Instagram, and Internal sources.' },
    ],
  },
  {
    title: 'Billing',
    section: 'WORKSPACE',
    summary: 'Transparent usage tracking, plan management, and invoice history.',
    body: 'Monitor voice minutes, active workspaces, and monthly plan allowances under Workspace → Billing.',
    highlights: [
      { label: 'Usage Alerts', detail: 'Automatic notifications before reaching plan thresholds.' },
      { label: 'Flexible Tiers', detail: 'Scale seats and batch capacity as your team grows.' },
    ],
  },
];

export function GuideDocumentationScreen() {
  const [tab, setTab] = useState<'docs' | 'changelog'>('docs');
  const [selectedArticle, setSelectedArticle] = useState('Overview');

  const activeDoc = DOC_CONTENT.find((d) => d.title === selectedArticle) ?? DOC_CONTENT[0];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-[calc(100vh-88px)] flex-col pb-24 lg:flex-row" data-node-id="1:2445">
      {/* Docs Sidebar */}
      <aside className="w-full shrink-0 border-b border-[#dde5ef] bg-white px-4 py-6 lg:w-[248px] lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-4 border-b border-[#dde5ef] pb-3 text-[13px]">
          <button
            type="button"
            onClick={() => setTab('docs')}
            className={`cursor-pointer ${
              tab === 'docs' ? 'font-semibold text-[#062f65]' : 'text-[#536477]'
            }`}
          >
            Documentation
          </button>
          <button
            type="button"
            onClick={() => setTab('changelog')}
            className={`cursor-pointer ${
              tab === 'changelog' ? 'font-semibold text-[#062f65]' : 'text-[#536477]'
            }`}
          >
            Changelog
          </button>
        </div>

        <p className="mt-5 px-2 text-[11px] font-bold uppercase tracking-wider text-[#536477]">Guides</p>
        <div className="mt-2 flex flex-row gap-1 overflow-x-auto lg:flex-col">
          {DOC_CONTENT.map((article) => {
            const active = selectedArticle === article.title;
            return (
              <button
                key={article.title}
                type="button"
                onClick={() => {
                  setTab('docs');
                  setSelectedArticle(article.title);
                }}
                className={`shrink-0 cursor-pointer rounded-[6px] px-3 py-1.5 text-left text-[13px] ${
                  active ? 'bg-[#e8f0fb] font-medium text-[#062f65]' : 'text-[#536477] hover:bg-[#f0f4f9]'
                }`}
              >
                {article.title}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Center Article */}
      <div className="min-w-0 flex-1 px-6 py-7 lg:px-10">
        {tab === 'changelog' ? (
          <div className="max-w-[690px]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536477]">CHANGELOG</p>
            <h1 className="mt-2 text-[34px] font-medium text-[#062f65]">Latest Amara updates</h1>
            <div className="mt-6 flex flex-col gap-4">
              {[
                {
                  date: 'Dec 2026',
                  title: 'Amara Hub & Unified Autonomy Controls',
                  desc: 'Natural-language setup bar, live autonomous action stream, and 1-click human approvals.',
                },
                {
                  date: 'Nov 2026',
                  title: 'Multi-language Voice Support & WhatsApp Sync',
                  desc: 'English, Nigerian Pidgin, Yoruba, Hausa, and Igbo with Google & Apple Calendar integration.',
                },
              ].map((entry) => (
                <div key={entry.title} className="rounded-[12px] border border-[#dde5ef] bg-white p-5">
                  <p className="text-[12px] font-medium text-[#536477]">{entry.date}</p>
                  <p className="mt-1 text-[18px] font-medium text-[#062f65]">{entry.title}</p>
                  <p className="mt-1 text-[14px] text-[#536477]">{entry.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-[690px]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#536477]">{activeDoc.section}</p>
            <h1 className="mt-2 text-[34px] font-medium leading-[1.2] text-[#062f65]">
              {activeDoc.title === 'Overview' ? 'Amara documentation' : activeDoc.title}
            </h1>
            <p id="doc-summary" className="mt-4 text-[17px] leading-[1.5] text-[#536477]">
              {activeDoc.summary}
            </p>
            <p className="mt-4 text-[15px] leading-[1.55] text-[#062f65]">{activeDoc.body}</p>

            {/* Lead to booked flow */}
            <div
              id="doc-flow"
              className="mt-8 grid grid-cols-2 gap-4 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-5 sm:grid-cols-5"
            >
              {[
                { time: '9:04', label: 'Enquiry arrives', icon: imgSettingsIcon },
                { time: '', label: 'Amara qualifies', icon: imgAgentsIcon },
                { time: '9:05', label: 'Call / WhatsApp', icon: imgCallsIcon },
                { time: '', label: 'Approval / Book', icon: imgCalendarIcon },
                { time: '', label: 'Synced to CRM', icon: imgContactsIcon },
              ].map((step) => (
                <div key={step.label} className="flex flex-col items-center text-center">
                  <span className="h-4 text-[11px] font-medium text-[#536477]">{step.time}</span>
                  <div className="mt-1 flex size-[46px] items-center justify-center rounded-full bg-white shadow-xs">
                    <img alt="" className="size-[22px]" src={step.icon} />
                  </div>
                  <p className="mt-2 text-[12px] font-medium text-[#062f65]">{step.label}</p>
                </div>
              ))}
            </div>

            {/* Key capabilities for selected article */}
            <h2 id="doc-highlights" className="mt-10 text-[22px] font-medium text-[#062f65]">
              Key capabilities
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activeDoc.highlights.map((h) => (
                <div key={h.label} className="rounded-[12px] border border-[#dde5ef] bg-white p-5">
                  <p className="text-[15px] font-medium text-[#062f65]">{h.label}</p>
                  <p className="mt-1.5 text-[13px] text-[#536477]">{h.detail}</p>
                </div>
              ))}
            </div>

            {/* Quick jump cards */}
            <h2 id="doc-next" className="mt-10 text-[22px] font-medium text-[#062f65]">
              Explore next
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { title: 'Quickstart', desc: 'Set autonomy, connect channels, and run your first flow.', icon: imgAgentsIcon },
                { title: 'Autonomy & Approvals', desc: 'Configure what Amara executes vs. what you approve.', icon: imgCallsIcon },
                { title: 'Calendars', desc: 'Sync Google Calendar and Apple Calendar slots.', icon: imgCalendarIcon },
                { title: 'Sequences', desc: 'Batch outreach with scheduled WhatsApp reminders.', icon: imgContactsIcon },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => setSelectedArticle(card.title)}
                  className="cursor-pointer rounded-[12px] border border-[#dde5ef] bg-white p-5 text-left hover:bg-[#f0f4f9]"
                >
                  <div className="flex items-center gap-3">
                    <img alt="" className="size-[20px]" src={card.icon} />
                    <p className="text-[16px] font-medium text-[#062f65]">{card.title}</p>
                  </div>
                  <p className="mt-2 text-[13px] text-[#536477]">{card.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Outline */}
      {tab === 'docs' && (
        <div className="hidden w-[240px] shrink-0 px-6 py-7 xl:block">
          <p className="text-[12px] font-medium text-[#062f65]">On this page</p>
          <div className="mt-4 flex flex-col gap-3 border-l border-[#dde5ef] pl-3 text-left text-[13px] text-[#536477]">
            {[
              { id: 'doc-summary', label: 'Overview' },
              { id: 'doc-flow', label: 'Autonomous flow' },
              { id: 'doc-highlights', label: 'Key capabilities' },
              { id: 'doc-next', label: 'Explore next' },
            ].map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => scrollToSection(anchor.id)}
                className="cursor-pointer text-left hover:text-[#062f65]"
              >
                {anchor.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <AmaraLiveWidget />
    </div>
  );
}
