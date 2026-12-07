import { useState } from 'react';
import imgAgentsIcon from '../assets/icon-agents.svg';
import imgCallsIcon from '../assets/icon-calls.svg';
import imgCalendarIcon from '../assets/icon-calendar.svg';
import imgContactsIcon from '../assets/icon-contacts.svg';
import imgSettingsIcon from '../assets/icon-settings.svg';
import { AmaraLiveWidget } from '../components/AmaraLiveWidget';

const DOC_ARTICLES = [
  'Overview',
  'Quickstart',
  'Glossary',
  'Find your module',
  'How Solve AI works',
  'More than a voice agent',
  'Agents',
  'Amara Live',
  'Campaigns',
  'Phone Numbers',
  'Voices',
  'CRM connections',
  'Calls',
  'Contacts',
  'Analytics',
  'Billing',
];

export function GuideDocumentationScreen() {
  const [tab, setTab] = useState<'docs' | 'changelog'>('docs');
  const [selectedArticle, setSelectedArticle] = useState('Overview');

  return (
    <div className="flex min-h-[calc(100vh-88px)] flex-col pb-24 lg:flex-row" data-node-id="1:2445">
      {/* Docs Sidebar */}
      <aside className="w-full shrink-0 border-b border-[#dde5ef] bg-white px-4 py-6 lg:w-[248px] lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-4 border-b border-[#dde5ef] pb-3 text-[13px]">
          <button
            type="button"
            onClick={() => setTab('docs')}
            className={`cursor-pointer ${
              tab === 'docs' ? 'font-medium text-[#062f65]' : 'text-[#536477]'
            }`}
          >
            Documentation
          </button>
          <button
            type="button"
            onClick={() => setTab('changelog')}
            className={`cursor-pointer ${
              tab === 'changelog' ? 'font-medium text-[#062f65]' : 'text-[#536477]'
            }`}
          >
            Changelog
          </button>
        </div>

        <p className="mt-5 px-2 text-[12px] font-medium text-[#536477]">Start here</p>
        <div className="mt-2 flex flex-row gap-1 overflow-x-auto lg:flex-col">
          {DOC_ARTICLES.map((article) => {
            const active = selectedArticle === article;
            return (
              <button
                key={article}
                type="button"
                onClick={() => setSelectedArticle(article)}
                className={`shrink-0 cursor-pointer rounded-[6px] px-3 py-1.5 text-left text-[13px] ${
                  active ? 'bg-[#fff8e5] font-medium text-[#062f65]' : 'text-[#536477] hover:bg-[#f0f4f9]'
                }`}
              >
                {article}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Center Article */}
      <div className="min-w-0 flex-1 px-6 py-7 lg:px-10">
        {tab === 'changelog' ? (
          <div className="max-w-[690px]">
            <p className="text-[11px] font-bold text-[#536477]">CHANGELOG</p>
            <h1 className="mt-2 text-[34px] font-medium text-[#062f65]">Latest updates</h1>
            <div className="mt-6 flex flex-col gap-4">
              {[
                { date: 'Dec 2026', title: 'Balanced Autonomy & Approvals', desc: 'Approve exceptions in one click while routine enquiries run automatically.' },
                { date: 'Nov 2026', title: 'Multi-language Voice Support', desc: 'English, Nigerian Pidgin, Yoruba, Hausa, and Igbo.' },
              ].map((entry) => (
                <div key={entry.title} className="rounded-[12px] border border-[#dde5ef] p-5">
                  <p className="text-[12px] font-medium text-[#536477]">{entry.date}</p>
                  <p className="mt-1 text-[18px] font-medium text-[#062f65]">{entry.title}</p>
                  <p className="mt-1 text-[14px] text-[#536477]">{entry.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-[690px]">
            <p className="text-[11px] font-bold text-[#536477]">START HERE</p>
            <h1 className="mt-2 text-[34px] font-medium leading-[1.2] text-[#062f65]">
              {selectedArticle === 'Overview' ? 'Solve AI documentation' : selectedArticle}
            </h1>
            <p className="mt-4 text-[17px] leading-[1.5] text-[#536477]">
              Voice agents that call every lead in your sub-account, qualify enquiries, and book calls within your approved availability.
            </p>
            <p className="mt-4 text-[15px] leading-[1.5] text-[#062f65]">
              A lead fills in a form at 9:04. At 9:05 they’re on the phone with Amara, booked onto your calendar, with the outcome saved to their contact record.
            </p>

            {/* Lead to booked flow */}
            <div className="mt-8 grid grid-cols-2 gap-4 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-5 sm:grid-cols-5">
              {[
                { time: '9:04', label: 'Form filled', icon: imgSettingsIcon },
                { time: '', label: 'Trigger tag added', icon: imgAgentsIcon },
                { time: '9:05', label: 'On the phone', icon: imgCallsIcon },
                { time: '', label: 'Booked', icon: imgCalendarIcon },
                { time: '', label: 'Result saved', icon: imgContactsIcon },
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

            {/* Start here cards */}
            <h2 className="mt-10 text-[24px] font-medium text-[#062f65]">Start here</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Quickstart',
                  desc: 'Create an agent, give it a number, hear it call.',
                  icon: imgAgentsIcon,
                },
                {
                  title: 'How it works',
                  desc: 'Agent, campaign, project and number, and how they connect.',
                  icon: imgCallsIcon,
                },
                {
                  title: 'Authentication',
                  desc: 'Connect securely with your API key.',
                  icon: imgSettingsIcon,
                },
                {
                  title: 'Conventions',
                  desc: 'The standards used across the API.',
                  icon: imgContactsIcon,
                },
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
      <div className="hidden w-[240px] shrink-0 px-6 py-7 xl:block">
        <p className="text-[12px] font-medium text-[#062f65]">On this page</p>
        <div className="mt-4 flex flex-col gap-3 border-l border-[#dde5ef] pl-3 text-[13px] text-[#536477]">
          <span className="font-medium text-[#062f65]">Start here</span>
          <span>What do you want to do?</span>
          <span>How the pieces fit</span>
          <span>The API</span>
        </div>
      </div>

      <AmaraLiveWidget />
    </div>
  );
}
