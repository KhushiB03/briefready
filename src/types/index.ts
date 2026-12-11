export type ProjectDomain = 
  | 'Web & Landing Pages'
  | 'ECommerce & Retail'
  | 'SaaS & Web Applications'
  | 'Mobile Apps (iOS/Android)'
  | 'Creative / Design & Branding'
  | 'Automation & AI Workflows'
  | 'To be confirmed';

export type ClientProfile = 
  | 'Solo Founder / Early Startup'
  | 'SMB / Local Business'
  | 'Enterprise / Corporate Division'
  | 'Non-Technical Individual'
  | 'Agency White-Label Partner'
  | 'To be confirmed';

export type SpecificationTrack = 'Functional' | 'Creative' | 'Technical' | 'Timeline';
export type VerificationStatus = 'Confirmed' | 'Unclear' | 'Missing';

export interface SpecificationItem {
  id: string;
  track: SpecificationTrack;
  content: string;
  status: VerificationStatus;
  citation: string;
  charOffset?: { start: number; end: number };
}

export interface BriefState {
  rawInput: string;
  projectDomain: ProjectDomain;
  clientProfile: ClientProfile;
  items: SpecificationItem[];
  briefNotes: string;
  clientQuestions: ClientQuestion[];
}

export interface ClientQuestion {
  id: string;
  question: string;
  priority: 'High' | 'Medium' | 'Low';
  relatedTrack: SpecificationTrack;
}
