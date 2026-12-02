import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import type { RouteScreen } from '../types/app';

type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: '1. Information We Collect',
    paragraphs: [
      'We may collect Account and Business Information (name, business name, email address, phone number, billing details, login credentials, role, team information), Customer Communication Information (calls, messages, chats, voice recordings, call transcripts, contact details, appointment information, order inquiries, and lead history), Usage and Technical Information (IP addresses, browser type, device data, logs, and analytics), Payment Information (processed via third-party payment providers), Support and Correspondence, and Cookies and Similar Technologies.',
    ],
  },
  {
    title: '2. How We Use Information',
    paragraphs: ['We use information to:'],
    bullets: [
      'Provide, operate, and improve SolveAI and manage user accounts',
      'Build, configure, and support AI communication workflows',
      'Process calls, messages, chats, appointments, leads, and customer inquiries',
      'Provide onboarding, customer support, demos, and training',
      'Monitor platform performance, reliability, and security, and detect fraud or unauthorized access',
      'Process payments, manage subscriptions, and comply with legal, regulatory, tax, and contractual obligations',
      'Improve our AI systems, analytics, automation quality, language handling, and customer experience',
    ],
  },
  {
    title: '3. AI Processing and Model Improvement',
    paragraphs: [
      'SolveAI uses AI systems to help businesses manage communications and workflows. These systems may process conversation data, transcripts, call recordings, business knowledge files, and customer inquiries to generate responses, route messages, or summarize interactions.',
      'Where permitted by law and contract, SolveAI may use anonymized, aggregated, de-identified, or pseudonymized data to improve platform performance, language understanding, speech recognition, safety systems, and AI model behavior. SolveAI does not use confidential customer data to publicly identify a customer or its proprietary information without permission.',
    ],
  },
  {
    title: '4. Customer Data and End User Data',
    paragraphs: [
      'For business customers, SolveAI processes personal information on behalf of the business. Businesses using SolveAI are responsible for obtaining required consents from their customers, providing required privacy notices, ensuring lawful communications, and responding to end user requests.',
    ],
  },
  {
    title: '5. Communications, Calls, SMS, WhatsApp, and Email',
    paragraphs: [
      'SolveAI supports communications through voice calls, SMS, WhatsApp, email, and website chat. Customers must obtain valid consent where legally required before contacting individuals through automated or AI-assisted communications. Recipients can opt out via channel-specific methods such as replying STOP to SMS or unsubscribing from email.',
    ],
  },
  {
    title: '6. How We Share Information',
    paragraphs: [
      'We may share information with service providers that help us host, operate, secure, and support SolveAI, payment processors, professional advisers, business customers for their own accounts, legal authorities where required, or successors in a corporate transaction. We do not sell personal information in the ordinary meaning of selling a customer list for money.',
    ],
  },
  {
    title: '7. Third-Party Services, Security & Retention',
    paragraphs: [
      'SolveAI integrates with third-party platforms whose privacy practices are governed by their own policies. We use reasonable administrative, technical, and organizational safeguards to protect information and retain personal data only as long as needed to provide the service, comply with law, resolve disputes, and enforce agreements.',
    ],
  },
  {
    title: '8. International Data Transfers & Privacy Rights',
    paragraphs: [
      'SolveAI may process and store information in the United States, Canada, Nigeria, or other countries where we or our service providers operate, using appropriate safeguards where required.',
      'Depending on your location (including U.S. states and Canada), you may have rights to access, correct, delete, port, object to, or restrict personal information, or opt out of marketing communications.',
    ],
  },
  {
    title: '9. Contact',
    paragraphs: [
      'SolveAI LLC · 1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA · support@solveaico.com · www.solveaico.com',
    ],
  },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: '1. Acceptance & Scope of Services',
    paragraphs: [
      'By accessing or using SolveAI (operated by SolveAI LLC), you agree to these Terms of Service. SolveAI provides AI-powered business communication infrastructure for inbound and outbound calls, WhatsApp messaging, appointment scheduling, lead qualification, and workflow automation.',
    ],
  },
  {
    title: '2. Accounts & Customer Content',
    paragraphs: [
      'You are responsible for maintaining the security of your account credentials and for all files, FAQs, scripts, policies, pricing, and materials uploaded to SolveAI. You represent that all uploaded materials and contact lists are accurate, lawful, and authorized for use.',
    ],
  },
  {
    title: '3. Acceptable Use & Regulated Sectors',
    paragraphs: ['You may not use SolveAI to:'],
    bullets: [
      'Violate laws or regulations, or send spam, unlawful marketing, or unauthorized communications',
      'Harass, deceive, impersonate, or defraud others, or collect sensitive information without lawful basis',
      'Provide regulated advice without proper authorization and human oversight',
      'Upload malicious code, attempt unauthorized access, or reverse engineer or scrape the platform',
      'Misrepresent AI-generated communication as human where disclosure is legally required',
    ],
  },
  {
    title: '4. Fees, Payment & Trials',
    paragraphs: [
      'You agree to pay all fees associated with your selected plan, subscription, usage, setup, or custom services. Unless otherwise stated in writing, fees are due per billing terms, payments are non-refundable except where required by law, and late payments may result in suspension.',
      'Demos, free trials, and beta features may be limited or modified at any time.',
    ],
  },
  {
    title: '5. Service Availability & Third-Party Integrations',
    paragraphs: [
      'SolveAI aims to provide reliable service but does not guarantee uninterrupted or error-free access unless a separate written SLA applies. SolveAI is not responsible for outages, policy changes, or limitations of third-party telecom, payment, or calendar providers.',
    ],
  },
  {
    title: '6. Intellectual Property & Confidentiality',
    paragraphs: [
      'SolveAI owns all rights, title, and interest in the platform, software, workflows, designs, models, dashboards, and trademarks, excluding Customer Data and materials you own. Each party agrees to protect confidential information received from the other with reasonable care.',
    ],
  },
  {
    title: '7. Suspension, Indemnification & Governing Law',
    paragraphs: [
      'SolveAI may suspend or terminate access for violations of these Terms or unlawful risk. You agree to indemnify SolveAI against claims arising from your failure to obtain required consent, violation of law, or misuse of AI outputs.',
      'These Terms are governed by the laws of the State of New Mexico and applicable United States federal law, with disputes handled in courts located in New Mexico after good-faith informal resolution.',
    ],
  },
  {
    title: '8. Contact',
    paragraphs: [
      'SolveAI LLC · 1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA · support@solveaico.com · www.solveaico.com',
    ],
  },
];

export function LegalScreen({
  mode,
  isDark,
  onNavigate,
}: {
  mode: 'terms' | 'privacy';
  isDark: boolean;
  onNavigate: (screen: RouteScreen) => void;
}) {
  const isPrivacy = mode === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className={`relative min-h-screen w-full overflow-x-clip bg-white text-[#062f65] ${isDark ? 'theme-dark' : ''}`}>
      <SubtleConnectionBackdrop />

      <header className="relative z-10 w-full border-b border-[#dde5ef] bg-white">
        <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[80px]">
          <button type="button" onClick={() => onNavigate('home')} className="h-[48px] w-[132px] cursor-pointer">
            <img alt="Solve AI" className="h-full w-full object-cover" src={imgOfficialSolveAiLogo} />
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate(isPrivacy ? 'terms' : 'privacy')}
              className="h-[38px] cursor-pointer rounded-[8px] border border-[#dde5ef] bg-[#f8fafc] px-4 text-[13px] font-medium text-[#062f65] hover:bg-[#f0f4f9]"
            >
              {isPrivacy ? 'View Terms of Service' : 'View Privacy Policy'}
            </button>
            <ActionButton label="← Back to home" variant="outline" onClick={() => onNavigate('home')} />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[960px] px-6 py-[56px] md:px-12">
        <div className="rounded-[14px] border border-[#dde5ef] bg-[#f0f4f9] p-6 sm:p-8">
          <p className="text-[11px] font-bold tracking-wider text-[#536477]">
            {isPrivacy ? 'PRIVACY POLICY' : 'TERMS OF SERVICE'}
          </p>
          <h1 className="mt-2 text-[34px] font-medium text-[#062f65] sm:text-[44px]">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="mt-2 text-[14px] text-[#536477]">
            Effective Date: April 30, 2026 · Last Updated: April 30, 2026
          </p>
          <p className="mt-2 text-[13px] text-[#536477]">
            <strong className="text-[#062f65]">Legal Entity:</strong> SolveAI LLC · 1209 Mountain Road Pl NE, Ste R, Albuquerque, NM 87110, USA
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          {sections.map((sec) => (
            <section
              key={sec.title}
              className="rounded-[12px] border border-[#dde5ef] bg-white p-6"
            >
              <h2 className="text-[20px] font-medium text-[#062f65]">{sec.title}</h2>
              <div className="mt-3 flex flex-col gap-3 text-[15px] leading-[1.6] text-[#536477]">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
