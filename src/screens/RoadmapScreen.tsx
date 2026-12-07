import { useState } from 'react';
import imgCalendarIcon from '../assets/icon-calendar.svg';
import imgCheckIcon from '../assets/icon-check.svg';
import imgRefreshIcon from '../assets/icon-refresh.svg';
import { ActionButton } from '../components/ActionButton';

type RoadmapItem = {
  id: string;
  title: string;
  desc?: string;
  votes: number;
  date?: string;
  locked?: boolean;
};

const INITIAL_ONGOING: RoadmapItem[] = [
  {
    id: 'r1',
    title: 'Human in the Loop - Reps',
    desc: 'Rep is basically our first initiative towards balanced autonomy with instant approvals.',
    votes: 17,
  },
  {
    id: 'r2',
    title: 'Create tutorial videos for all features',
    votes: 9,
  },
  {
    id: 'r3',
    title: 'Hubspot and Salesforce Integration',
    votes: 5,
  },
];

const SHIPPED_ITEMS: RoadmapItem[] = [
  {
    id: 's1',
    title: 'Multi - Language Support',
    desc: 'We’re working on adding multi-language support across voice and chat.',
    votes: 0,
    locked: true,
  },
  {
    id: 's2',
    title: 'Amara Live (BETA)',
    desc: 'More human sounding AI Agents coming soon.',
    votes: 0,
    locked: true,
  },
  {
    id: 's3',
    title: 'Docs',
    desc: 'Complete API docs with endpoint references and quickstarts.',
    votes: 0,
    date: 'Sep 2026',
    locked: true,
  },
  {
    id: 's4',
    title: 'Add more ways to trigger a campaign',
    desc: 'Currently we rely on tag update events to trigger outbound campaigns.',
    votes: 1,
    locked: true,
  },
  {
    id: 's5',
    title: 'Use ElevenLabs voices with Agents',
    votes: 0,
    locked: true,
  },
];

export function RoadmapScreen() {
  const [ongoing, setOngoing] = useState(INITIAL_ONGOING);
  const [upvoted, setUpvoted] = useState<string[]>([]);
  const [feedbackTab, setFeedbackTab] = useState<'review' | 'closed'>('review');
  const [showIdeaForm, setShowIdeaForm] = useState(false);
  const [ideaTitle, setIdeaTitle] = useState('');
  const [submittedIdeas, setSubmittedIdeas] = useState<string[]>([]);

  const toggleVote = (id: string) => {
    const already = upvoted.includes(id);
    setUpvoted((prev) => (already ? prev.filter((x) => x !== id) : [...prev, id]));
    setOngoing((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, votes: item.votes + (already ? -1 : 1) } : item
      )
    );
  };

  return (
    <div data-node-id="1:3228">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-medium leading-[1.45] text-[#062f65]">Roadmap</h1>
          <p className="mt-1 text-[14px] text-[#536477]">
            See what’s coming. Help shape what comes next.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ActionButton
            label="Share an idea"
            arrow="↗"
            variant="navy"
            onClick={() => setShowIdeaForm((p) => !p)}
          />
          <button
            type="button"
            aria-label="Refresh roadmap"
            onClick={() => setOngoing(INITIAL_ONGOING)}
            className="flex size-[38px] cursor-pointer items-center justify-center rounded-[8px] border border-[#dde5ef] bg-white hover:bg-[#f0f4f9]"
          >
            <img alt="" className="size-[18px]" src={imgRefreshIcon} />
          </button>
        </div>
      </div>

      {showIdeaForm && (
        <form
          className="mt-5 flex flex-wrap items-center gap-3 rounded-[12px] border border-[#dde5ef] bg-[#f0f4f9] p-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ideaTitle.trim()) return;
            setSubmittedIdeas((p) => [ideaTitle.trim(), ...p]);
            setIdeaTitle('');
            setShowIdeaForm(false);
          }}
        >
          <input
            type="text"
            required
            value={ideaTitle}
            onChange={(e) => setIdeaTitle(e.target.value)}
            placeholder="Describe your feature idea…"
            className="h-[40px] flex-1 rounded-[8px] border border-[#dde5ef] bg-white px-3.5 text-[14px] outline-none focus:border-[#062f65]"
          />
          <ActionButton type="submit" label="Submit idea" arrow="↗" variant="navy" />
        </form>
      )}

      {/* 4 Columns */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {/* Scheduled */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img alt="" className="size-[18px]" src={imgCalendarIcon} />
              <h2 className="text-[18px] font-medium text-[#062f65]">Scheduled</h2>
            </div>
            <span className="text-[14px] text-[#536477]">0</span>
          </div>
          <p className="mt-1 text-[12px] text-[#536477]">Committed and queued</p>
          <div className="mt-4 flex min-h-[260px] flex-1 items-center justify-center rounded-[12px] bg-[#f0f4f9] p-5 text-[13px] text-[#536477]">
            Nothing here yet
          </div>
        </div>

        {/* On going */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-medium text-[#062f65]">On going</h2>
            <span className="text-[14px] text-[#536477]">{ongoing.length}</span>
          </div>
          <p className="mt-1 text-[12px] text-[#536477]">Actively being built</p>
          <div className="mt-4 flex flex-1 flex-col gap-3 rounded-[12px] bg-[#f0f4f9] p-3">
            {ongoing.map((item) => {
              const isVoted = upvoted.includes(item.id);
              return (
                <div key={item.id} className="rounded-[10px] border border-[#dde5ef] bg-white p-4">
                  <p className="text-[15px] font-medium text-[#062f65]">{item.title}</p>
                  {item.desc && <p className="mt-2 text-[13px] text-[#536477]">{item.desc}</p>}
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => toggleVote(item.id)}
                      className={`cursor-pointer rounded-[6px] border px-2.5 py-1 text-[12px] font-medium ${
                        isVoted
                          ? 'border-[#062f65] bg-[#062f65] text-white'
                          : 'border-[#dde5ef] bg-[#f0f4f9] text-[#062f65]'
                      }`}
                    >
                      ▲ {item.votes}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Future Tasks */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-medium text-[#062f65]">Future Tasks</h2>
            <span className="text-[14px] text-[#536477]">0</span>
          </div>
          <p className="mt-1 text-[12px] text-[#536477]">Shipping shortly</p>
          <div className="mt-4 flex min-h-[260px] flex-1 items-center justify-center rounded-[12px] bg-[#f0f4f9] p-5 text-[13px] text-[#536477]">
            Nothing here yet
          </div>
        </div>

        {/* Shipped */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img alt="" className="size-[18px]" src={imgCheckIcon} />
              <h2 className="text-[18px] font-medium text-[#062f65]">Shipped</h2>
            </div>
            <span className="text-[14px] text-[#536477]">12</span>
          </div>
          <p className="mt-1 text-[12px] text-[#536477]">Live for everyone</p>
          <div className="mt-4 flex flex-1 flex-col gap-3 rounded-[12px] bg-[#f0f4f9] p-3">
            {SHIPPED_ITEMS.map((item) => (
              <div key={item.id} className="rounded-[10px] border border-[#dde5ef] bg-white p-4">
                <p className="text-[15px] font-medium text-[#062f65]">{item.title}</p>
                {item.desc && <p className="mt-1.5 text-[13px] text-[#536477]">{item.desc}</p>}
                <div className="mt-3 flex items-center justify-between text-[12px] text-[#536477]">
                  <span>{item.date ?? ''}</span>
                  <span className="rounded bg-[#f0f4f9] px-2 py-0.5">🔒 {item.votes}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[12px] text-[#536477]">12 shipped updates</p>
        </div>
      </div>

      {/* Feedback Footer */}
      <div className="mt-8 border-t border-[#dde5ef] pt-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setFeedbackTab('review')}
            className={`cursor-pointer rounded-[8px] px-3.5 py-2 text-[13px] ${
              feedbackTab === 'review' ? 'bg-[#eff6ff] font-medium text-[#062f65]' : 'text-[#536477]'
            }`}
          >
            {`Under review  ${submittedIdeas.length}`}
          </button>
          <button
            type="button"
            onClick={() => setFeedbackTab('closed')}
            className={`cursor-pointer rounded-[8px] px-3.5 py-2 text-[13px] ${
              feedbackTab === 'closed' ? 'bg-[#eff6ff] font-medium text-[#062f65]' : 'text-[#536477]'
            }`}
          >
            Closed &amp; declined  1
          </button>
        </div>
        <p className="mt-3 text-[14px] text-[#536477]">
          Suggestions waiting on a decision. Upvote what you’d use.
        </p>
        <div className="mt-4 rounded-[12px] border border-[#dde5ef] bg-white p-5">
          {feedbackTab === 'review' && submittedIdeas.length > 0 ? (
            <ul className="flex flex-col gap-2 text-[14px] text-[#062f65]">
              {submittedIdeas.map((idea, i) => (
                <li key={i}>• {idea}</li>
              ))}
            </ul>
          ) : (
            <>
              <p className="text-[16px] font-medium text-[#062f65]">No feedback yet</p>
              <p className="mt-1 text-[13px] text-[#536477]">
                Suggestions land here first, before anything moves onto the roadmap.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
