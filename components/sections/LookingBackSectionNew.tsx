'use client';

import React, { useState, useEffect } from 'react';
import { LookingBackReflection, TeamActivity } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Play, Pause, X, Pencil } from 'lucide-react';
import Confetti from 'react-confetti';
import StepIndicator from '@/components/StepIndicator';
import ResponsesPanel from '@/components/ResponsesPanel';
import SummaryView from '@/components/SummaryView';

interface LookingBackSectionProps {
  reflections: LookingBackReflection[];
  currentUserId: string;
  currentUserName: string;
  onSubmitReflection: (reflection: Omit<LookingBackReflection, 'id'>) => void;
  facilitatorMode?: boolean;
}

type Phase = 'reflection' | 'clustering' | 'summary';
type ClusterBucket = 'worked' | 'didnt-stick' | 'unclear' | 'stop' | 'uncategorized';

interface DraggableItem {
  id: string;
  activityName: string;
  text: string;
  bucket: ClusterBucket;
  votes: number;
}

const BUCKET_CONFIG = {
  worked: { label: 'Worked / Useful', color: AH_COLORS.feedback.success.default, icon: '✅' },
  'didnt-stick': { label: 'Good idea, didn\'t stick', color: AH_COLORS.foreground.disabled, icon: '⏸️' },
  unclear: { label: 'Unclear Value', color: AH_COLORS.feedback.warning.default, icon: '❓' },
  stop: { label: 'Should stop or change', color: AH_COLORS.feedback.error.default, icon: '🛑' }
};

export default function LookingBackSection({
  reflections,
  currentUserId,
  currentUserName,
  onSubmitReflection,
  facilitatorMode = false
}: LookingBackSectionProps) {
  const [phase, setPhase] = useState<Phase>('reflection');
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [activities, setActivities] = useState<TeamActivity[]>([
    { id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }
  ]);
  const [items, setItems] = useState<DraggableItem[]>([]);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [doneUsers, setDoneUsers] = useState<string[]>([]);
  const [cardPositions, setCardPositions] = useState<{ [key: string]: { x: number; y: number } }>({});
  const [groups, setGroups] = useState<{ id: string; name: string; cardIds: string[]; x: number; y: number; width: number; height: number; color: string }[]>([]);
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [canvasZoom, setCanvasZoom] = useState(1);
  const [canvasPan, setCanvasPan] = useState({ x: 0, y: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [submittedActivityIds, setSubmittedActivityIds] = useState<Set<string>>(new Set());
  const [removedActivityIds, setRemovedActivityIds] = useState<Set<string>>(new Set());
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null);

  const theme = {
    accent: AH_COLORS.action.primary,
    gradient: 'linear-gradient(135deg, #f5f5f5 0%, #e8f4f8 100%)'
  };
  const hasSubmitted = reflections.some(r => r.participantId === currentUserId);
  const submissionCount = reflections.length;
  const isDone = doneUsers.includes(currentUserId);
  const doneCount = doneUsers.length;

  // Timer
  useEffect(() => {
    if (timerRunning && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timerRunning, timeLeft]);

  // Initialize clustering - items start in sidebar, not on canvas
  useEffect(() => {
    if (phase === 'clustering' && items.length === 0) {
      const allItems: DraggableItem[] = [];

      reflections.forEach(r => {
        r.activities.forEach(activity => {
          if (activity.name && activity.worked) {
            const id = `${r.id}-${activity.id}`;
            allItems.push({
              id,
              activityName: activity.name,
              text: activity.worked === 'yes' ? '✅ Works - Keep doing it' : '❌ Doesn\'t work',
              bucket: 'uncategorized',
              votes: 0
            });
          }
        });
      });

      setItems(allItems);
      setCardPositions({}); // Start empty, items are in sidebar
      setGroups([]);
    }
  }, [phase, reflections, items.length]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const addActivity = () => {
    setActivities([...activities, {
      id: `activity-${Date.now()}`,
      name: '',
      worked: null,
      why: '',
      learned: ''
    }]);
  };

  const removeActivity = (id: string) => {
    // Mark as removed for UI filtering
    setRemovedActivityIds(prev => new Set([...prev, id]));

    // Remove from current activities list
    const updatedActivities = activities.filter(a => a.id !== id);
    setActivities(updatedActivities.length > 0 ? updatedActivities : [{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);

    // Also remove from submitted reflection if it exists there
    const existingReflection = reflections.find(r => r.participantId === currentUserId);
    if (existingReflection) {
      const updatedReflectionActivities = existingReflection.activities.filter(a => a.id !== id);

      // Update the reflection with remaining activities
      onSubmitReflection({
        participantId: currentUserId,
        participantName: currentUserName,
        activities: updatedReflectionActivities
      });

      // Remove from submitted IDs
      setSubmittedActivityIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const startEditActivity = (activity: TeamActivity) => {
    // Load this activity into the form for editing
    setEditingActivityId(activity.id);
    setActivities([activity]);
  };

  const saveEditedActivity = (id: string) => {
    // Find the edited activity
    const editedActivity = activities.find(a => a.id === id);
    if (!editedActivity || !editedActivity.name.trim() || !editedActivity.worked) {
      return;
    }

    // Get existing reflection
    const existingReflection = reflections.find(r => r.participantId === currentUserId);
    if (existingReflection) {
      // Update the activity in the reflection
      const updatedActivities = existingReflection.activities.map(a =>
        a.id === id ? editedActivity : a
      );

      // Submit updated reflection
      onSubmitReflection({
        participantId: currentUserId,
        participantName: currentUserName,
        activities: updatedActivities
      });
    }

    // Clear editing state
    setEditingActivityId(null);
    setActivities([{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);
  };

  const cancelEditActivity = () => {
    setEditingActivityId(null);
    setActivities([{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);
  };

  const updateActivity = (id: string, field: keyof TeamActivity, value: any) => {
    // Don't auto-submit during edit mode
    if (editingActivityId === id) {
      const updated = activities.map(a => a.id === id ? { ...a, [field]: value } : a);
      setActivities(updated);
      return;
    }

    const updated = activities.map(a => a.id === id ? { ...a, [field]: value } : a);
    setActivities(updated);

    // Auto-submit when both name and worked are filled
    const activity = updated.find(a => a.id === id);

    if (
      activity &&
      activity.name.trim() &&
      activity.worked &&
      !submittedActivityIds.has(id) &&
      !editingActivityId
    ) {
      // Debounce to prevent double-firing
      setTimeout(() => {
        // Double-check it wasn't already submitted
        if (submittedActivityIds.has(id)) return;

        const existingReflection = reflections.find(r => r.participantId === currentUserId);
        const existingActivities = existingReflection?.activities.filter(a => !removedActivityIds.has(a.id)) || [];

        // Check for duplicate before adding
        const isDuplicate = existingActivities.some(a => a.id === activity.id);
        if (isDuplicate) {
          setSubmittedActivityIds(prev => new Set([...prev, id]));
          setActivities([{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);
          return;
        }

        const allActivities = [...existingActivities, activity];

        onSubmitReflection({
          participantId: currentUserId,
          participantName: currentUserName,
          activities: allActivities
        });

        setSubmittedActivityIds(prev => new Set([...prev, id]));
        setActivities([{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);
      }, 150);
    }
  };

  const handleSubmit = () => {
    if (isEditing) {
      // When editing, submit all activities (replaces existing)
      const validActivities = activities.filter(a => a.name.trim() && a.worked);
      if (validActivities.length > 0) {
        onSubmitReflection({
          participantId: currentUserId,
          participantName: currentUserName,
          activities: validActivities
        });
        // Mark all as submitted and clear removed list
        setSubmittedActivityIds(new Set(validActivities.map(a => a.id)));
        setRemovedActivityIds(new Set());
        // Reset to one empty activity
        setActivities([{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);
        setIsEditing(false);
      }
    } else {
      // Normal submit - only new activities
      const newActivities = activities.filter(a => a.name.trim() && a.worked && !submittedActivityIds.has(a.id));
      if (newActivities.length > 0) {
        // Get existing reflection (filtered by removed items)
        const existingReflection = reflections.find(r => r.participantId === currentUserId);
        const existingActivities = existingReflection?.activities.filter(a => !removedActivityIds.has(a.id)) || [];

        // Combine existing with new
        const allActivities = [...existingActivities, ...newActivities];

        onSubmitReflection({
          participantId: currentUserId,
          participantName: currentUserName,
          activities: allActivities
        });

        // Mark as submitted
        setSubmittedActivityIds(prev => new Set([...prev, ...newActivities.map(a => a.id)]));
        // Reset to one empty activity
        setActivities([{ id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }]);
      }
    }
  };

  const handleDragStart = (itemId: string) => setDraggedItem(itemId);
  const handleDragEnd = () => setDraggedItem(null);
  const handleDrop = (bucket: ClusterBucket) => {
    if (draggedItem) {
      setItems(prev => prev.map(item =>
        item.id === draggedItem
          ? { ...item, bucket, votes: item.bucket === 'uncategorized' ? 1 : item.votes + 1 }
          : item
      ));
      setDraggedItem(null);
    }
  };

  // Helper: check if card is inside group bounds
  const isCardInGroup = (cardX: number, cardY: number, group: typeof groups[0]) => {
    return (
      cardX >= group.x &&
      cardX <= group.x + group.width &&
      cardY >= group.y &&
      cardY <= group.y + group.height
    );
  };

  // Helper: Get which group a card belongs to
  const getCardGroup = (cardId: string) => {
    const pos = cardPositions[cardId];
    if (!pos) return null;
    return groups.find(g => g.cardIds.includes(cardId));
  };

  // Helper: Auto-assign card to group if dropped inside
  const assignCardToGroup = (cardId: string, x: number, y: number) => {
    const matchingGroup = groups.find(g => isCardInGroup(x, y, g));

    if (matchingGroup) {
      // Add card to this group
      setGroups(groups.map(g =>
        g.id === matchingGroup.id
          ? { ...g, cardIds: [...new Set([...g.cardIds, cardId])] }
          : { ...g, cardIds: g.cardIds.filter(id => id !== cardId) }
      ));
    } else {
      // Remove from all groups
      setGroups(groups.map(g => ({
        ...g,
        cardIds: g.cardIds.filter(id => id !== cardId)
      })));
    }
  };

  const STICKY_COLORS = [
    '#FFE066', // Yellow
    '#FFA94D', // Orange
    '#74C0FC', // Blue
    '#A9E34B', // Green
    '#FF6B6B', // Red
    '#DA77F2', // Purple
    '#F783AC', // Pink
    '#FFD43B'  // Gold
  ];

  const steps = [
    { number: 1, label: 'Silent Reflection', status: phase === 'reflection' ? 'current' : phase === 'clustering' ? 'completed' : 'upcoming' },
    { number: 2, label: 'Clustering', status: phase === 'clustering' ? 'current' : 'upcoming' }
  ] as any;

  // Remove Summary Phase - no longer needed
  if (false && phase === 'summary') {
    const insights = [];

    // Auto-generate insights
    const workedCount = items.filter(i => i.bucket === 'worked').length;
    const didntStickCount = items.filter(i => i.bucket === 'didnt-stick').length;
    const stopCount = items.filter(i => i.bucket === 'stop').length;

    if (workedCount > 0) insights.push(`${workedCount} activities that worked well - let's keep doing these`);
    if (didntStickCount > 0) insights.push(`${didntStickCount} good ideas that didn't stick - worth exploring why`);
    if (stopCount > 0) insights.push(`${stopCount} things to stop or change - clear action items`);

    const allActivities = reflections.flatMap(r => r.activities);
    const activityNames = allActivities.map(a => a.name.toLowerCase());
    const duplicates = activityNames.filter((name, i) => activityNames.indexOf(name) !== i);
    if (duplicates.length > 0) {
      insights.push(`Multiple people mentioned similar activities - strong signal for discussion`);
    }

    return (
      <div
        className="min-h-screen p-6"
        style={{ background: theme.gradient, marginTop: '200px' }}
      >
        <StepIndicator steps={steps} accentColor={theme.accent} />
        <SummaryView
          title="Individual Spaces"
          accentColor={theme.accent}
          responses={reflections}
          onEdit={() => setPhase('reflection')}
          onContinue={() => {/* Move to next section */}}
          highlightedInsights={insights}
          renderSummary={(responses) => (
            <div className="space-y-4">
              {responses.map((reflection, index) => (
                <div
                  key={reflection.id}
                  className="p-4 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.6)',
                    border: `1px solid ${theme.accent}20`
                  }}
                >
                  <div
                    className="font-semibold mb-3"
                    style={{ color: theme.accent }}
                  >
                    {reflection.participantName}'s Activities:
                  </div>
                  {reflection.activities.map((activity: TeamActivity) => (
                    <div key={activity.id} className="mb-3 pl-4 border-l-2" style={{ borderColor: theme.accent }}>
                      <div className="font-medium" style={{ color: AH_COLORS.foreground.primary }}>
                        {activity.name}
                      </div>
                      <div className="text-sm mt-1" style={{ color: AH_COLORS.foreground.secondary }}>
                        {activity.worked === 'yes' ? '✅ Worked' : activity.worked === 'no' ? '❌ Didn\'t work' : '🤔 Partially worked'}
                        {activity.why && ` - ${activity.why}`}
                      </div>
                      {activity.learned && (
                        <div className="text-sm mt-1 italic" style={{ color: AH_COLORS.foreground.secondary }}>
                          💡 {activity.learned}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        />
      </div>
    );
  }

  // REFLECTION PHASE
  if (phase === 'reflection') {
    return (
      <div
        className="min-h-screen p-6"
        style={{ background: theme.gradient, marginTop: '200px' }}
      >
        <div className="max-w-7xl mx-auto mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form (Left 2 columns) */}
            <div className="lg:col-span-2">
              <div
                className="p-6 rounded-2xl"
                style={{
                  ...GLASS_STYLES.cardDark,
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
                }}
              >
                <StepIndicator steps={steps} accentColor={theme.accent} />

                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2 drop-shadow-lg" style={{ color: theme.accent }}>
                    🔍 Individual Spaces
                  </h2>
                  <p className="text-white/80">
                    Look back at YOUR work. What did you work on in your domain?
                  </p>
                </div>

                {/* Timer */}
                {facilitatorMode && !hasSubmitted && (
                  <div className="mb-6">
                    <button
                      onClick={() => {
                        setTimerRunning(!timerRunning);
                        if (!timerRunning && timeLeft === 0) setTimeLeft(300);
                      }}
                      className="w-full px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                      style={{
                        background: timerRunning ? AH_COLORS.feedback.warning.default : theme.accent,
                        color: AH_COLORS.foreground.inverse
                      }}
                    >
                      {timerRunning ? <><Pause className="w-5 h-5" /> Pause Timer</> : <><Play className="w-5 h-5" /> {timeLeft === 300 ? 'Start 5-Minute Timer' : 'Resume Timer'}</>}
                    </button>
                  </div>
                )}

                {(timerRunning || (timeLeft < 300 && timeLeft > 0)) && (
                  <div className="mb-6 text-center">
                    <div
                      className="inline-block px-8 py-6 rounded-2xl shadow-2xl"
                      style={{
                        background: timeLeft < 60 ? AH_COLORS.feedback.warning.default : 'rgba(0, 0, 0, 0.7)',
                        border: `3px solid ${timeLeft < 60 ? AH_COLORS.feedback.warning.strong : 'white'}`
                      }}
                    >
                      <div className="text-5xl font-bold mb-2" style={{
                        color: timeLeft < 60 ? AH_COLORS.foreground.inverse : 'white',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                      }}>
                        {formatTime(timeLeft)}
                      </div>
                      <div className="text-sm font-semibold mb-4" style={{
                        color: timeLeft < 60 ? AH_COLORS.foreground.inverse : 'white'
                      }}>
                        {timeLeft === 0 ? '🎉 Time is up!' : timeLeft < 60 ? '⏰ Almost done!' : timerRunning ? '⏱️ Time remaining' : '⏸️ Paused'}
                      </div>

                      {/* Timer Controls */}
                      {facilitatorMode && (
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => setTimeLeft(prev => prev + 60)}
                            className="px-3 py-2 rounded-lg font-semibold text-sm"
                            style={{
                              background: 'white',
                              color: AH_COLORS.action.primary
                            }}
                          >
                            + 1 min
                          </button>

                          <button
                            onClick={() => setTimerRunning(!timerRunning)}
                            className="px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-1"
                            style={{
                              background: 'white',
                              color: timerRunning ? AH_COLORS.feedback.warning.strong : AH_COLORS.action.primary
                            }}
                          >
                            {timerRunning ? <><Pause className="w-4 h-4" /> Pause</> : <><Play className="w-4 h-4" /> Resume</>}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Confetti when timer ends */}
                {timeLeft === 0 && (
                  <Confetti
                    width={window.innerWidth}
                    height={window.innerHeight}
                    recycle={false}
                    numberOfPieces={200}
                  />
                )}

                <div className="space-y-4">
                  {editingActivityId && (
                    <div className="p-3 rounded-xl mb-4" style={{ background: 'rgba(0,173,230,0.2)', border: `2px solid ${theme.accent}` }}>
                      <p className="text-sm font-semibold text-white">
                        ✏️ Editing activity - make your changes below
                      </p>
                    </div>
                  )}

                  <AnimatePresence>
                    {activities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="p-4 rounded-xl relative"
                        style={{
                          background: 'rgba(255,255,255,0.9)',
                          border: editingActivityId === activity.id ? `3px solid ${theme.accent}` : '1px solid rgba(255,255,255,0.3)'
                        }}
                      >
                        <div className="space-y-3">
                          <div>
                            <textarea
                              value={activity.name}
                              onChange={(e) => {
                                // If editing, just update the state without auto-submit
                                if (editingActivityId === activity.id) {
                                  const updated = activities.map(a => a.id === activity.id ? { ...a, name: e.target.value } : a);
                                  setActivities(updated);
                                } else {
                                  updateActivity(activity.id, 'name', e.target.value);
                                }
                              }}
                              placeholder="What did you work on in your space? (e.g., 'Price optimization analysis', 'Promo calendar planning')"
                              rows={2}
                              className="w-full p-3 rounded-lg resize-none"
                              style={{
                                background: 'rgba(255,255,255,1)',
                                color: AH_COLORS.foreground.primary,
                                border: `1px solid ${AH_COLORS.border.default}`
                              }}
                            />
                          </div>

                          <div>
                            <div className="flex gap-2">
                              {[
                                { value: 'yes', label: '✅ Works - Keep doing it', color: AH_COLORS.feedback.success.default },
                                { value: 'no', label: '❌ Doesn\'t work', color: AH_COLORS.feedback.error.default }
                              ].map(option => (
                                <button
                                  key={option.value}
                                  onClick={() => {
                                    // If editing, just update the state without auto-submit
                                    if (editingActivityId === activity.id) {
                                      const updated = activities.map(a => a.id === activity.id ? { ...a, worked: option.value } : a);
                                      setActivities(updated);
                                    } else {
                                      updateActivity(activity.id, 'worked', option.value);
                                    }
                                  }}
                                  className="flex-1 py-3 px-4 rounded-lg font-medium"
                                  style={{
                                    background: activity.worked === option.value ? option.color : 'rgba(255,255,255,1)',
                                    color: activity.worked === option.value ? AH_COLORS.foreground.inverse : AH_COLORS.foreground.primary,
                                    border: `2px solid ${activity.worked === option.value ? option.color : AH_COLORS.border.default}`
                                  }}
                                >
                                  {option.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Save/Cancel buttons when editing */}
                  {editingActivityId && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => saveEditedActivity(editingActivityId)}
                        disabled={!activities[0]?.name.trim() || !activities[0]?.worked}
                        className="flex-1 py-3 rounded-xl font-bold disabled:opacity-50"
                        style={{
                          background: AH_COLORS.feedback.success.default,
                          color: 'white'
                        }}
                      >
                        ✓ Save Changes
                      </button>
                      <button
                        onClick={cancelEditActivity}
                        className="flex-1 py-3 rounded-xl font-bold"
                        style={{
                          background: 'rgba(255,255,255,0.9)',
                          color: AH_COLORS.feedback.error.default,
                          border: `2px solid ${AH_COLORS.feedback.error.default}`
                        }}
                      >
                        ✕ Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Your Responses (Right column) */}
            <div className="lg:col-span-1">
              <div
                className="p-6 rounded-2xl relative"
                style={{
                  ...GLASS_STYLES.cardDark,
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold" style={{ color: theme.accent }}>
                    🛒 Your Cart
                  </h3>

                  {/* Toggle Mark as Done */}
                  {hasSubmitted && !isEditing && (
                    <button
                      onClick={() => {
                        if (isDone) {
                          setDoneUsers(doneUsers.filter(id => id !== currentUserId));
                        } else {
                          setDoneUsers([...doneUsers, currentUserId]);
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg"
                      style={{
                        background: isDone
                          ? AH_COLORS.feedback.success.default
                          : 'white',
                        color: isDone ? 'white' : theme.accent,
                        border: `3px solid ${isDone ? AH_COLORS.feedback.success.default : theme.accent}`,
                        boxShadow: isDone ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,173,230,0.4)'
                      }}
                    >
                      {isDone ? '✓ I\'m Done' : 'Mark as Done'}
                    </button>
                  )}
                </div>

                {reflections.filter(r => r.participantId === currentUserId).map(reflection => (
                  <div key={reflection.id} className="space-y-3">
                    {reflection.activities.filter(act => !removedActivityIds.has(act.id)).map((act: TeamActivity) => (
                      <div
                        key={act.id}
                        className="p-3 rounded-lg relative group"
                        style={{
                          background: act.worked === 'yes'
                            ? AH_COLORS.feedback.success.subtle
                            : AH_COLORS.feedback.error.subtle,
                          border: `2px solid ${act.worked === 'yes'
                            ? AH_COLORS.feedback.success.default
                            : AH_COLORS.feedback.error.default}`
                        }}
                      >
                        {/* Action buttons - Edit and Delete */}
                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => startEditActivity(act)}
                            className="p-1.5 rounded-lg"
                            style={{
                              background: theme.accent,
                              color: 'white'
                            }}
                            title="Edit activity"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeActivity(act.id)}
                            className="p-1.5 rounded-lg"
                            style={{
                              background: AH_COLORS.feedback.error.default,
                              color: 'white'
                            }}
                            title="Remove from cart"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="font-medium mb-1 pr-16" style={{ color: AH_COLORS.foreground.primary }}>
                          {act.name}
                        </div>
                        <div className="text-sm" style={{ color: AH_COLORS.foreground.secondary }}>
                          {act.worked === 'yes' ? '✅ Works - Keep doing it' : '❌ Doesn\'t work'}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                {(() => {
                  const userReflection = reflections.find(r => r.participantId === currentUserId);
                  const visibleActivities = userReflection?.activities.filter(act => !removedActivityIds.has(act.id)) || [];

                  if (visibleActivities.length === 0) {
                    return (
                      <div className="text-center py-8">
                        <div className="text-4xl mb-2">🛒</div>
                        <p className="text-white/60 text-sm">
                          Your cart is empty
                        </p>
                        <p className="text-white/40 text-xs mt-1">
                          Add activities on the left
                        </p>
                      </div>
                    );
                  }
                  return null;
                })()}

                {/* Progress Indicator - Everyone sees this */}
                <div className="mt-6">
                  <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.15)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">Participants Ready</span>
                      <span className="font-bold text-white text-xl">{doneCount}/7</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.2)' }}>
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          background: AH_COLORS.feedback.success.default,
                          width: `${(doneCount / 7) * 100}%`
                        }}
                      />
                    </div>
                    {doneCount < 7 && (
                      <p className="text-xs text-white/60 mt-2">
                        Waiting for {7 - doneCount} more participant{7 - doneCount !== 1 ? 's' : ''}...
                      </p>
                    )}
                  </div>
                </div>

                {/* Continue to Clustering - for ALL users when done */}
                {isDone && (
                  <button
                    onClick={() => setPhase('clustering')}
                    className="w-full mt-4 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
                    style={{
                      background: `linear-gradient(135deg, ${theme.accent} 0%, #0894c4 100%)`,
                      color: 'white',
                      boxShadow: `0 8px 24px ${theme.accent}60`
                    }}
                  >
                    <span className="text-2xl">→</span>
                    <span>Continue to Clustering</span>
                  </button>
                )}
              </div>

              {/* Facilitator Continue Button - Outside card, full width */}
              {facilitatorMode && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4"
                >
                  <button
                    onClick={() => setPhase('clustering')}
                    disabled={submissionCount === 0}
                    className="w-full py-5 rounded-2xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    style={{
                      background: doneCount >= 5
                        ? `linear-gradient(135deg, ${theme.accent} 0%, #0894c4 100%)`
                        : 'rgba(255,255,255,0.9)',
                      color: doneCount >= 5 ? 'white' : theme.accent,
                      border: `3px solid ${theme.accent}`,
                      boxShadow: doneCount >= 5 ? `0 8px 24px ${theme.accent}60` : 'none'
                    }}
                  >
                    {doneCount >= 5 ? (
                      <>
                        <span className="text-2xl">→</span>
                        <span>Start Clustering</span>
                      </>
                    ) : (
                      <>
                        <span className="text-2xl">⏳</span>
                        <span>Waiting for participants ({doneCount}/7)</span>
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CLUSTERING PHASE (simplified - keeping existing drag-drop logic)
  return (
    <div
      className="min-h-screen p-6"
      style={{ background: theme.gradient, marginTop: '200px' }}
    >
      <StepIndicator steps={steps} accentColor={theme.accent} />

      <div className="max-w-6xl mx-auto mt-6">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-2">
            🗂️ Clustering Phase
          </h2>
          <p className="text-white/80">
            Drag activities into buckets
          </p>
        </div>

        {/* Split Layout: Sidebar + Canvas */}
        <div className="flex gap-4" style={{ height: 'calc(100vh - 350px)', minHeight: '600px' }}>
          {/* LEFT SIDEBAR - All Items */}
          <div
            className="w-80 rounded-2xl p-4 overflow-y-auto flex-shrink-0"
            style={{ ...GLASS_STYLES.cardDark }}
          >
            <h3 className="font-bold text-white text-lg mb-4">
              All Activities ({items.filter(i => !cardPositions[i.id]).length})
            </h3>
            <p className="text-white/60 text-sm mb-4">
              Drag items onto the canvas to group them
            </p>

            <div className="space-y-2">
              {items.filter(item => !cardPositions[item.id]).map(item => (
                <motion.div
                  key={item.id}
                  draggable
                  onDragStart={(e) => {
                    setDraggedItem(item.id);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  onDragEnd={() => setDraggedItem(null)}
                  whileHover={{ scale: 1.02 }}
                  className="p-3 rounded-lg cursor-grab active:cursor-grabbing"
                  style={{
                    background: 'white',
                    border: `2px solid ${theme.accent}`
                  }}
                >
                  <h4 className="font-bold text-sm mb-1" style={{ color: theme.accent }}>
                    {item.activityName}
                  </h4>
                  <p className="text-xs" style={{ color: AH_COLORS.foreground.secondary }}>
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT CANVAS - Grouping Area */}
          <div
            className="flex-1 relative rounded-2xl overflow-hidden"
            style={{ background: 'rgba(245,245,245,1)' }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (draggedItem) {
                const rect = e.currentTarget.getBoundingClientRect();
                const dropX = e.clientX - rect.left - 130;
                const dropY = e.clientY - rect.top - 40;

                setCardPositions(prev => ({
                  ...prev,
                  [draggedItem]: { x: dropX, y: dropY }
                }));

                // Auto-assign to group if dropped inside one
                assignCardToGroup(draggedItem, dropX, dropY);

                setDraggedItem(null);
              }
            }}
          >
            {/* Instructions */}
            <div className="absolute top-4 left-4 p-3 rounded-lg z-10" style={{ background: 'rgba(255,255,255,0.95)', border: `2px solid ${theme.accent}`, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <p className="text-sm font-semibold" style={{ color: theme.accent }}>
                📌 Drag items from sidebar. Create groups to organize stickies.
              </p>
            </div>

            {/* Sticky Groups - render first as background */}
            {groups.map((group, idx) => (
              <motion.div
                key={group.id}
                drag={facilitatorMode}
                dragMomentum={false}
                onDragEnd={(e, info) => {
                  const newX = group.x + info.offset.x;
                  const newY = group.y + info.offset.y;

                  setGroups(groups.map(g => g.id === group.id ? {
                    ...g,
                    x: newX,
                    y: newY
                  } : g));

                  // Move all cards in this group
                  const updatedPositions = { ...cardPositions };
                  group.cardIds.forEach(cardId => {
                    if (updatedPositions[cardId]) {
                      updatedPositions[cardId] = {
                        x: updatedPositions[cardId].x + info.offset.x,
                        y: updatedPositions[cardId].y + info.offset.y
                      };
                    }
                  });
                  setCardPositions(updatedPositions);
                }}
                style={{
                  position: 'absolute',
                  left: group.x,
                  top: group.y,
                  minWidth: '320px',
                  zIndex: 1
                }}
                className="p-4 rounded-lg shadow-md"
                style={{
                  background: group.color || STICKY_COLORS[idx % STICKY_COLORS.length],
                  transform: `rotate(${(idx % 3 - 1) * 0.5}deg)`
                }}
              >
                {editingGroupId === group.id ? (
                  <input
                    autoFocus
                    value={group.name}
                    onChange={(e) => {
                      setGroups(groups.map(g => g.id === group.id ? { ...g, name: e.target.value } : g));
                    }}
                    onBlur={() => setEditingGroupId(null)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') setEditingGroupId(null);
                    }}
                    className="w-full p-2 rounded-lg font-bold text-center"
                    style={{
                      background: 'rgba(255,255,255,0.8)',
                      color: AH_COLORS.foreground.primary,
                      border: 'none'
                    }}
                    placeholder="Group name..."
                  />
                ) : (
                  <div className="flex items-center justify-between mb-3">
                    <h3
                      className="font-bold text-lg cursor-pointer flex-1 text-center"
                      style={{ color: AH_COLORS.foreground.primary }}
                      onClick={() => setEditingGroupId(group.id)}
                    >
                      {group.name || 'Click to name'}
                    </h3>
                    {facilitatorMode && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Remove group and unassign its cards
                          const cardsToUnassign = group.cardIds;
                          setGroups(groups.filter(g => g.id !== group.id));
                        }}
                        className="p-1 rounded hover:bg-red-500/30"
                        style={{ color: AH_COLORS.feedback.error.default }}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}

                {/* Group stats */}
                <div className="text-xs text-center opacity-60 font-semibold">
                  {group.cardIds.length} {group.cardIds.length === 1 ? 'item' : 'items'}
                </div>
              </motion.div>
            ))}

            {/* Sticky Cards */}
            {items.filter(item => cardPositions[item.id]).map(item => {
              const pos = cardPositions[item.id];
              const belongsToGroup = getCardGroup(item.id);

              return (
                <motion.div
                  key={item.id}
                  drag
                  dragMomentum={false}
                  onDragEnd={(e, info) => {
                    const newX = pos.x + info.offset.x;
                    const newY = pos.y + info.offset.y;

                    setCardPositions(prev => ({
                      ...prev,
                      [item.id]: { x: newX, y: newY }
                    }));

                    // Auto-assign to group
                    assignCardToGroup(item.id, newX, newY);
                  }}
                  style={{
                    position: 'absolute',
                    left: pos.x,
                    top: pos.y,
                    width: '200px',
                    cursor: 'grab',
                    zIndex: 20
                  }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileDrag={{ scale: 1.08, cursor: 'grabbing', zIndex: 1000 }}
                  className="p-3 rounded-sm shadow-lg"
                  style={{
                    background: belongsToGroup ? belongsToGroup.color : '#FFE066',
                    transform: `rotate(${Math.random() * 4 - 2}deg)`,
                    fontFamily: '"Comic Sans MS", "Comic Sans", cursive'
                  }}
                  onDoubleClick={() => {
                    // Remove from canvas, back to sidebar
                    setCardPositions(prev => {
                      const newPos = { ...prev };
                      delete newPos[item.id];
                      return newPos;
                    });
                    // Remove from groups
                    setGroups(groups.map(g => ({
                      ...g,
                      cardIds: g.cardIds.filter(id => id !== item.id)
                    })));
                  }}
                >
                  <div className="font-bold text-sm mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                    {item.activityName}
                  </div>
                  <div className="text-xs" style={{ color: AH_COLORS.foreground.secondary }}>
                    {item.text}
                  </div>
                </motion.div>
              );
            })}

            {/* Create Group Button - Sticky style */}
            <button
              onClick={() => {
                const colorIdx = groups.length % STICKY_COLORS.length;
                const newGroup = {
                  id: `group-${Date.now()}`,
                  name: '',
                  cardIds: [],
                  x: 100 + (groups.length * 30),
                  y: 100 + (groups.length * 30),
                  width: 320,
                  height: 150,
                  color: STICKY_COLORS[colorIdx]
                };
                setGroups([...groups, newGroup]);
                setEditingGroupId(newGroup.id);
              }}
              className="absolute bottom-6 right-6 px-6 py-4 rounded-lg font-bold shadow-2xl z-30 flex items-center gap-2"
              style={{
                background: '#FFE066',
                color: AH_COLORS.foreground.primary,
                border: '2px solid rgba(0,0,0,0.1)',
                transform: 'rotate(-1deg)'
              }}
            >
              <Plus className="w-5 h-5" />
              <span>Create Sticky Group</span>
            </button>

            {/* Empty state */}
            {items.filter(i => cardPositions[i.id]).length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">👈</div>
                  <p className="text-lg font-semibold" style={{ color: AH_COLORS.foreground.secondary }}>
                    Drag activities from the sidebar to start grouping
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Continue Button */}
        {facilitatorMode && (
          <button
            onClick={() => {
              alert('Clustering complete! Use the navigation to go to the next section.');
            }}
            className="w-full mt-6 py-4 rounded-xl font-bold"
            style={{
              background: theme.accent,
              color: 'white',
              boxShadow: `0 4px 20px ${theme.accent}40`
            }}
          >
            ✓ Clustering Complete
          </button>
        )}
      </div>
    </div>
  );
}
