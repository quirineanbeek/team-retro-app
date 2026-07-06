export type RetroSection =
  | 'opening'
  | 'individual-spaces'
  | 'where-we-meet'
  | 'synthesis'
  | 'team-value'
  | 'break'
  | 'collaboration-rhythm'
  | 'commitments'
  | 'accountability'
  | 'closing';

export interface RetroSession {
  id: string;
  name: string;
  facilitator: string;
  participants: Participant[];
  currentSection: RetroSection;
  startedAt: string;
  data: RetroData;
}

export interface Participant {
  id: string;
  name: string;
  isOnline: boolean;
  avatar?: string;
  photo?: string; // base64 image data
  icebreaker?: string;
}

export interface RetroData {
  opening: {
    responses: OpeningResponse[];
  };
  individualSpaces: {
    reflections: LookingBackReflection[];
    clusters: ClusterBucket[];
  };
  whereWeMeet: {
    overlapAreas: OverlapArea[];
  };
  synthesis: {
    patterns: WorkingPattern[];
    insights: SynthesisInsight[];
  };
  teamValue: {
    useful: StickyNote[];
    unhelpful: StickyNote[];
    purpose?: string;
  };
  collaborationRhythm: {
    activities: RhythmActivity[];
  };
  commitments: {
    brainstorm: CommitmentIdea[];
    selected: Commitment[];
  };
  accountability: {
    checkInDate?: string;
    earlyWarning?: string;
  };
  closing: {
    responses: ClosingResponse[];
  };
}

export interface OpeningResponse {
  id: string;
  participantId: string;
  participantName: string;
  response: string;
  timestamp: string;
}

// NEW: Activity-based reflection
export interface TeamActivity {
  id: string;
  name: string;
  worked: 'yes' | 'no' | 'partially' | null;
  why: string;
  learned: string;
}

export interface LookingBackReflection {
  id: string;
  participantId: string;
  participantName: string;
  activities: TeamActivity[];
}

export interface ClusterBucket {
  type: 'worked' | 'didnt-stick' | 'unclear' | 'stop';
  label: string;
  items: string[];
}

export interface StickyNote {
  id: string;
  participantId: string;
  participantName: string;
  text: string;
  votes: string[]; // participant IDs who upvoted
}

export interface CollaborationTopic {
  id: string;
  label: string;
  zone: 'must' | 'inform' | 'separate' | 'uncategorized';
  addedBy: string;
}

// NEW: Overlap Area (combines collaboration + value)
export interface OverlapArea {
  id: string;
  name: string;
  description: string;
  collaborationType: 'must-align' | 'keep-informed' | 'independent' | 'unclear';
  participants: string[]; // participant IDs involved
  frequency?: 'daily' | 'weekly' | 'monthly' | 'as-needed';
  addedBy: string;
  votes: string[];
}

// NEW: Working Pattern (synthesis section)
export interface WorkingPattern {
  id: string;
  pattern: string;
  context: 'worked-well' | 'needs-improvement';
  examples: string[]; // references to activities/overlap areas
  addedBy: string;
  votes: string[];
}

// NEW: Synthesis Insight
export interface SynthesisInsight {
  id: string;
  insight: string;
  linkedToIndividualSpaces: string[]; // activity IDs
  linkedToOverlapAreas: string[]; // overlap area IDs
  participantId: string;
  participantName: string;
}

export interface RhythmActivity {
  id: string;
  text: string;
  quadrant: 'keep' | 'change' | 'stop' | 'start';
  addedBy: string;
  votes: number;
  votedBy: string[];
}

export interface CommitmentIdea {
  id: string;
  text: string;
  addedBy: string;
  votes: string[];
}

export interface Commitment {
  id: string;
  text: string;
  phase: 'idea' | 'built';
  votes: number;
  votedBy: string[];
  owner?: string;
  deadline?: string;
  successCriteria?: string;
  confidenceRatings: { userId: string; rating: number }[];
}

export interface ClosingResponse {
  id: string;
  participantId: string;
  participantName: string;
  reflection: string;
  timestamp: string;
}

export interface SectionInfo {
  id: RetroSection;
  title: string;
  duration: number; // minutes
  description: string;
  iconName: string; // Lucide icon name
}

export const RETRO_SECTIONS: SectionInfo[] = [
  {
    id: 'opening',
    title: 'Opening',
    duration: 10,
    description: 'Set the tone. Share what matters to you today, and align on how we will work together.',
    iconName: 'MessageCircle'
  },
  {
    id: 'individual-spaces',
    title: 'Individual Spaces',
    duration: 25,
    description: 'Look back at YOUR work. Reflect on activities in your domain: what worked, what did not, and what you learned.',
    iconName: 'Search'
  },
  {
    id: 'where-we-meet',
    title: 'Where We Meet',
    duration: 35,
    description: 'Map the overlap areas. Identify where our work touches and how we need to collaborate.',
    iconName: 'Users'
  },
  {
    id: 'synthesis',
    title: 'What Makes It Work',
    duration: 20,
    description: 'Connect the dots. Find patterns in what worked and what was missing when we collaborate.',
    iconName: 'Lightbulb'
  },
  {
    id: 'team-value',
    title: 'Team Value',
    duration: 40,
    description: 'Define why this team exists. Identify what helps and what hinders, then clarify our shared purpose.',
    iconName: 'Target'
  },
  {
    id: 'break',
    title: 'Break',
    duration: 10,
    description: 'Take a pause. Recharge before the second half.',
    iconName: 'Coffee'
  },
  {
    id: 'collaboration-rhythm',
    title: 'Collaboration Rhythm',
    duration: 35,
    description: 'How should we sync? Review our collaboration touchpoints. Keep what works, change what drags.',
    iconName: 'Calendar'
  },
  {
    id: 'commitments',
    title: 'Commitments',
    duration: 35,
    description: 'Commit to concrete actions. Prioritize as a team, define next steps, and gauge confidence.',
    iconName: 'CheckCircle'
  },
  {
    id: 'accountability',
    title: 'Accountability',
    duration: 15,
    description: 'Set up follow-through. Assign dates, build in early warnings, and agree on how we stay accountable.',
    iconName: 'Shield'
  },
  {
    id: 'closing',
    title: 'Closing',
    duration: 10,
    description: 'Close with reflection. Look back at the session and capture final thoughts.',
    iconName: 'Sparkles'
  }
];
