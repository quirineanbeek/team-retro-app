import { create } from 'zustand';
import {
  RetroSession,
  RetroSection,
  OpeningResponse,
  LookingBackReflection,
  StickyNote,
  CollaborationTopic,
  RhythmActivity,
  Commitment,
  ClosingResponse,
  OverlapArea,
  WorkingPattern,
  SynthesisInsight
} from '@/types/retro';

interface RetroStore {
  session: RetroSession | null;
  currentUserId: string;
  currentUserName: string;

  // Actions
  initSession: (facilitatorName: string) => void;
  addParticipant: (name: string) => string;
  setCurrentSection: (section: RetroSection) => void;
  completeSection: (section: RetroSection) => void;

  // Opening
  addOpeningResponse: (participantId: string, participantName: string, response: string) => void;

  // Individual Spaces (was: Looking Back)
  addLookingBackReflection: (reflection: Omit<LookingBackReflection, 'id'>) => void;

  // Where We Meet
  addOverlapArea: (area: Omit<OverlapArea, 'id'>) => void;
  voteOverlapArea: (areaId: string, participantId: string) => void;
  updateOverlapArea: (areaId: string, updates: Partial<OverlapArea>) => void;
  removeOverlapArea: (areaId: string) => void;

  // Synthesis
  addWorkingPattern: (pattern: Omit<WorkingPattern, 'id'>) => void;
  votePattern: (patternId: string, participantId: string) => void;
  removePattern: (patternId: string) => void;
  addSynthesisInsight: (insight: Omit<SynthesisInsight, 'id'>) => void;

  // Team Value
  addUsefulNote: (participantId: string, participantName: string, text: string) => void;
  addUnhelpfulNote: (participantId: string, participantName: string, text: string) => void;
  voteNote: (noteId: string, participantId: string) => void;
  setTeamPurpose: (purpose: string) => void;

  // Collaboration Map
  addCollaborationTopic: (label: string) => void;
  moveCollaborationTopic: (topicId: string, zone: 'must' | 'inform' | 'separate') => void;
  removeCollaborationTopic: (topicId: string) => void;

  // Rhythm Reset
  addRhythmActivity: (text: string, quadrant: 'keep' | 'change' | 'stop' | 'start') => void;
  voteRhythmActivity: (activityId: string) => void;
  removeRhythmActivity: (activityId: string) => void;

  // Commitments
  addCommitmentIdea: (text: string) => void;
  voteCommitmentIdea: (ideaId: string) => void;
  buildCommitment: (ideaId: string, owner: string, deadline: string, successCriteria: string) => void;
  rateCommitmentConfidence: (commitmentId: string, rating: number) => void;
  removeCommitmentIdea: (ideaId: string) => void;

  // Accountability
  setCheckInDate: (date: string) => void;

  // Closing
  addClosingResponse: (reflection: string) => void;
}

export const useRetroStore = create<RetroStore>((set, get) => ({
  session: null,
  currentUserId: '',
  currentUserName: '',
  completedSections: [],

  initSession: (facilitatorName: string) => {
    const sessionId = `retro-${Date.now()}`;
    const facilitatorId = `user-${Date.now()}`;

    set({
      session: {
        id: sessionId,
        name: 'Product Team Retro',
        facilitator: facilitatorName,
        participants: [
          {
            id: facilitatorId,
            name: facilitatorName,
            isOnline: true
          }
        ],
        currentSection: 'opening',
        startedAt: new Date().toISOString(),
        data: {
          opening: { responses: [] },
          individualSpaces: { reflections: [], clusters: [] },
          whereWeMeet: { overlapAreas: [] },
          synthesis: { patterns: [], insights: [] },
          teamValue: { useful: [], unhelpful: [] },
          collaborationRhythm: { activities: [] },
          commitments: { brainstorm: [], selected: [] },
          accountability: {},
          closing: { responses: [] }
        }
      },
      currentUserId: facilitatorId,
      currentUserName: facilitatorName
    });
  },

  addParticipant: (name: string, icebreaker?: string) => {
    const participantId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const session = get().session;

    if (!session) return participantId;

    set({
      session: {
        ...session,
        participants: [
          ...session.participants,
          { id: participantId, name, isOnline: true, icebreaker }
        ]
      }
    });

    return participantId;
  },

  setCurrentSection: (section: RetroSection) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        currentSection: section
      }
    });
  },

  completeSection: (section: RetroSection) => {
    // This would mark a section as complete
    // For now, we'll just move to the next section
  },

  addOpeningResponse: (participantId: string, participantName: string, response: string) => {
    const session = get().session;
    if (!session) return;

    const newResponse: OpeningResponse = {
      id: `response-${Date.now()}`,
      participantId,
      participantName,
      response,
      timestamp: new Date().toISOString()
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          opening: {
            responses: [...session.data.opening.responses, newResponse]
          }
        }
      }
    });
  },

  addLookingBackReflection: (reflection: Omit<LookingBackReflection, 'id'>) => {
    const session = get().session;
    if (!session) return;

    const newReflection: LookingBackReflection = {
      id: `reflection-${Date.now()}`,
      ...reflection
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          individualSpaces: {
            ...session.data.individualSpaces,
            reflections: [...session.data.individualSpaces.reflections, newReflection]
          }
        }
      }
    });
  },

  // Where We Meet actions
  addOverlapArea: (area: Omit<OverlapArea, 'id'>) => {
    const session = get().session;
    if (!session) return;

    const newArea: OverlapArea = {
      id: `area-${Date.now()}`,
      ...area
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          whereWeMeet: {
            overlapAreas: [...session.data.whereWeMeet.overlapAreas, newArea]
          }
        }
      }
    });
  },

  voteOverlapArea: (areaId: string, participantId: string) => {
    const session = get().session;
    if (!session) return;

    const updatedAreas = session.data.whereWeMeet.overlapAreas.map(area => {
      if (area.id === areaId) {
        const hasVoted = area.votes.includes(participantId);
        return {
          ...area,
          votes: hasVoted
            ? area.votes.filter(id => id !== participantId)
            : [...area.votes, participantId]
        };
      }
      return area;
    });

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          whereWeMeet: {
            overlapAreas: updatedAreas
          }
        }
      }
    });
  },

  updateOverlapArea: (areaId: string, updates: Partial<OverlapArea>) => {
    const session = get().session;
    if (!session) return;

    const updatedAreas = session.data.whereWeMeet.overlapAreas.map(area =>
      area.id === areaId ? { ...area, ...updates } : area
    );

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          whereWeMeet: {
            overlapAreas: updatedAreas
          }
        }
      }
    });
  },

  removeOverlapArea: (areaId: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          whereWeMeet: {
            overlapAreas: session.data.whereWeMeet.overlapAreas.filter(a => a.id !== areaId)
          }
        }
      }
    });
  },

  // Synthesis actions
  addWorkingPattern: (pattern: Omit<WorkingPattern, 'id'>) => {
    const session = get().session;
    if (!session) return;

    const newPattern: WorkingPattern = {
      id: `pattern-${Date.now()}`,
      ...pattern
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          synthesis: {
            ...session.data.synthesis,
            patterns: [...session.data.synthesis.patterns, newPattern]
          }
        }
      }
    });
  },

  votePattern: (patternId: string, participantId: string) => {
    const session = get().session;
    if (!session) return;

    const updatedPatterns = session.data.synthesis.patterns.map(pattern => {
      if (pattern.id === patternId) {
        const hasVoted = pattern.votes.includes(participantId);
        return {
          ...pattern,
          votes: hasVoted
            ? pattern.votes.filter(id => id !== participantId)
            : [...pattern.votes, participantId]
        };
      }
      return pattern;
    });

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          synthesis: {
            ...session.data.synthesis,
            patterns: updatedPatterns
          }
        }
      }
    });
  },

  removePattern: (patternId: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          synthesis: {
            ...session.data.synthesis,
            patterns: session.data.synthesis.patterns.filter(p => p.id !== patternId)
          }
        }
      }
    });
  },

  addSynthesisInsight: (insight: Omit<SynthesisInsight, 'id'>) => {
    const session = get().session;
    if (!session) return;

    const newInsight: SynthesisInsight = {
      id: `insight-${Date.now()}`,
      ...insight
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          synthesis: {
            ...session.data.synthesis,
            insights: [...session.data.synthesis.insights, newInsight]
          }
        }
      }
    });
  },

  addUsefulNote: (participantId: string, participantName: string, text: string) => {
    const session = get().session;
    if (!session) return;

    const newNote: StickyNote = {
      id: `note-${Date.now()}`,
      participantId,
      participantName,
      text,
      votes: []
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          teamValue: {
            ...session.data.teamValue,
            useful: [...session.data.teamValue.useful, newNote]
          }
        }
      }
    });
  },

  addUnhelpfulNote: (participantId: string, participantName: string, text: string) => {
    const session = get().session;
    if (!session) return;

    const newNote: StickyNote = {
      id: `note-${Date.now()}`,
      participantId,
      participantName,
      text,
      votes: []
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          teamValue: {
            ...session.data.teamValue,
            unhelpful: [...session.data.teamValue.unhelpful, newNote]
          }
        }
      }
    });
  },

  voteNote: (noteId: string, participantId: string) => {
    const session = get().session;
    if (!session) return;

    const toggleVote = (notes: StickyNote[]) =>
      notes.map(note => {
        if (note.id === noteId) {
          const hasVoted = note.votes.includes(participantId);
          return {
            ...note,
            votes: hasVoted
              ? note.votes.filter(id => id !== participantId)
              : [...note.votes, participantId]
          };
        }
        return note;
      });

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          teamValue: {
            ...session.data.teamValue,
            useful: toggleVote(session.data.teamValue.useful),
            unhelpful: toggleVote(session.data.teamValue.unhelpful)
          }
        }
      }
    });
  },

  setTeamPurpose: (purpose: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          teamValue: {
            ...session.data.teamValue,
            purpose
          }
        }
      }
    });
  },

  addCollaborationTopic: (label: string) => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    if (!session) return;

    const newTopic: CollaborationTopic = {
      id: `topic-${Date.now()}`,
      label,
      zone: 'uncategorized',
      addedBy: currentUserId
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          collaborationMap: {
            topics: [...session.data.collaborationMap.topics, newTopic]
          }
        }
      }
    });
  },

  moveCollaborationTopic: (topicId: string, zone: 'must' | 'inform' | 'separate') => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          collaborationMap: {
            topics: session.data.collaborationMap.topics.map(topic =>
              topic.id === topicId ? { ...topic, zone } : topic
            )
          }
        }
      }
    });
  },

  removeCollaborationTopic: (topicId: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          collaborationMap: {
            topics: session.data.collaborationMap.topics.filter(topic => topic.id !== topicId)
          }
        }
      }
    });
  },

  addRhythmActivity: (text: string, quadrant: 'keep' | 'change' | 'stop' | 'start') => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    if (!session) return;

    const newActivity: RhythmActivity = {
      id: `activity-${Date.now()}`,
      text,
      quadrant,
      addedBy: currentUserId,
      votes: 0,
      votedBy: []
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          collaborationRhythm: {
            activities: [...session.data.collaborationRhythm.activities, newActivity]
          }
        }
      }
    });
  },

  voteRhythmActivity: (activityId: string) => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          collaborationRhythm: {
            activities: session.data.collaborationRhythm.activities.map(activity => {
              if (activity.id === activityId) {
                const hasVoted = activity.votedBy.includes(currentUserId);
                return {
                  ...activity,
                  votes: hasVoted ? activity.votes - 1 : activity.votes + 1,
                  votedBy: hasVoted
                    ? activity.votedBy.filter(id => id !== currentUserId)
                    : [...activity.votedBy, currentUserId]
                };
              }
              return activity;
            })
          }
        }
      }
    });
  },

  removeRhythmActivity: (activityId: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          collaborationRhythm: {
            activities: session.data.collaborationRhythm.activities.filter(activity => activity.id !== activityId)
          }
        }
      }
    });
  },

  addCommitmentIdea: (text: string) => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    if (!session) return;

    const newCommitment: Commitment = {
      id: `commitment-${Date.now()}`,
      text,
      phase: 'idea',
      votes: 0,
      votedBy: [],
      confidenceRatings: []
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          commitments: {
            ...session.data.commitments,
            brainstorm: [...session.data.commitments.brainstorm, newCommitment]
          }
        }
      }
    });
  },

  voteCommitmentIdea: (ideaId: string) => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          commitments: {
            ...session.data.commitments,
            brainstorm: session.data.commitments.brainstorm.map(idea => {
              if (idea.id === ideaId) {
                const hasVoted = idea.votes.includes(currentUserId);
                return {
                  ...idea,
                  votes: hasVoted
                    ? idea.votes.filter((id: string) => id !== currentUserId)
                    : [...idea.votes, currentUserId]
                };
              }
              return idea;
            })
          }
        }
      }
    });
  },

  buildCommitment: (ideaId: string, owner: string, deadline: string, successCriteria: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          commitments: {
            ...session.data.commitments,
            brainstorm: session.data.commitments.brainstorm.map(commitment => {
              if (commitment.id === ideaId) {
                return {
                  ...commitment,
                  phase: 'built' as const,
                  owner,
                  deadline,
                  successCriteria
                };
              }
              return commitment;
            })
          }
        }
      }
    });
  },

  rateCommitmentConfidence: (commitmentId: string, rating: number) => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          commitments: {
            ...session.data.commitments,
            selected: session.data.commitments.selected.map(commitment => {
              if (commitment.id === commitmentId) {
                return {
                  ...commitment,
                  confidenceRatings: [...commitment.confidenceRatings, { userId: currentUserId, rating }]
                };
              }
              return commitment;
            })
          }
        }
      }
    });
  },

  removeCommitmentIdea: (ideaId: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          commitments: {
            ...session.data.commitments,
            brainstorm: session.data.commitments.brainstorm.filter(commitment => commitment.id !== ideaId)
          }
        }
      }
    });
  },

  setCheckInDate: (date: string) => {
    const session = get().session;
    if (!session) return;

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          accountability: {
            ...session.data.accountability,
            checkInDate: date
          }
        }
      }
    });
  },

  addClosingResponse: (reflection: string) => {
    const session = get().session;
    const currentUserId = get().currentUserId;
    const currentUserName = get().currentUserName;
    if (!session) return;

    const newResponse: ClosingResponse = {
      id: `closing-${Date.now()}`,
      participantId: currentUserId,
      participantName: currentUserName,
      reflection,
      timestamp: new Date().toISOString()
    };

    set({
      session: {
        ...session,
        data: {
          ...session.data,
          closing: {
            responses: [...session.data.closing.responses, newResponse]
          }
        }
      }
    });
  }
}));
