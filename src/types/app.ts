export type ThemeMode = 'Light' | 'Dark' | 'System';

export type RouteScreen =
  | 'home'
  | 'careers'
  | 'terms'
  | 'privacy'
  | 'sign-in'
  | 'fit-size'
  | 'fit-services'
  | 'fit-recommendation'
  | 'fit-options'
  | 'create-workspace'
  | 'talk-to-solve'
  | 'onboarding-tell'
  | 'onboarding-prepare'
  | 'onboarding-verify'
  | 'onboarding-redirect'
  | 'onboarding-activating'
  | 'welcome-solve'
  | 'dashboard-home'
  | 'dashboard-analytics'
  | 'dashboard-approvals'
  | 'dashboard-billing'
  | 'dashboard-calls'
  | 'dashboard-whatsapp'
  | 'dashboard-sequences'
  | 'dashboard-contacts'
  | 'dashboard-roadmap'
  | 'dashboard-subaccounts'
  | 'dashboard-agents'
  | 'dashboard-calendars'
  | 'dashboard-numbers'
  | 'dashboard-guide'
  | 'dashboard-settings';

export type BusinessSizeId = 'solo' | 'small' | 'growing';
export type ServiceFocusId = 'conversations' | 'outbound' | 'both';

export type BusinessProfile = {
  name: string;
  website: string;
  about: string;
  goals: string;
  services: string;
  location: string;
  languages: string;
  hours: string;
  hoursVerified: boolean;
  directionNote: string;
  directionApplied: boolean;
};

export type ConnectionsState = {
  email: boolean;
  phone: boolean;
  whatsapp: boolean;
  calendar: boolean;
};

export const INITIAL_BUSINESS_PROFILE: BusinessProfile = {
  name: 'Northstar Studio',
  website: 'northstar.studio',
  about:
    'We are a brand and web design studio in Lagos. We help growing businesses create their identity and launch their websites.',
  goals: 'Answer new enquiries, qualify potential clients and book discovery calls.',
  services: 'Brand strategy, visual identity, web design',
  location: 'Lagos, Nigeria · Africa/Lagos (WAT)',
  languages: 'English and Nigerian Pidgin',
  hours: 'Mon–Sat, 9:00am–6:00pm',
  hoursVerified: false,
  directionNote:
    'Please qualify each enquiry first. Ask about their project, budget and timeline, then send me a summary. Don’t book a discovery call until I approve.',
  directionApplied: false,
};
