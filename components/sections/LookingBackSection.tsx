'use client';

import React, { useState, useEffect } from 'react';
import { LookingBackReflection, TeamActivity } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Play, Pause } from 'lucide-react';
import PhaseSidebar from '@/components/PhaseSidebar';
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

export default function LookingBackSection(props: LookingBackSectionProps) {
  const { reflections, currentUserId, currentUserName, onSubmitReflection, facilitatorMode = false } = props;

  const [phase, setPhase] = useState<Phase>('reflection');
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [activities, setActivities] = useState<TeamActivity[]>([
    { id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }
  ]);

  const theme = { accent: AH_COLORS.action.primary };
  const hasSubmitted = reflections.some(r => r.participantId === currentUserId);
  const submissionCount = reflections.length;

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
    if (activities.length > 1) {
      setActivities(activities.filter(a => a.id !== id));
    }
  };

  const updateActivity = (id: string, field: keyof TeamActivity, value: any) => {
    setActivities(activities.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const handleSubmit = () => {
    const validActivities = activities.filter(a => a.name.trim());
    if (validActivities.length > 0) {
      onSubmitReflection({
        participantId: currentUserId,
        participantName: currentUserName,
        activities: validActivities
      });
      // Don't reset activities - let them add more
    }
  };

  const phases = [
    { id: 'reflection', label: 'Silent Reflection', icon: '📝', status: phase === 'reflection' ? 'current' : phase === 'clustering' || phase === 'summary' ? 'completed' : 'upcoming' },
    { id: 'clustering', label: 'Clustering', icon: '🗂️', status: phase === 'clustering' ? 'current' : phase === 'summary' ? 'completed' : 'upcoming' },
    { id: 'summary', label: 'Summary', icon: '📋', status: phase === 'summary' ? 'current' : 'upcoming' }
  ] as any;

  // SUMMARY PHASE
  if (phase === 'summary') {
    const insights = [];
    const allActivities = reflections.flatMap(r => r.activities);
    const activityNames = allActivities.map(a => a.name.toLowerCase());
    const duplicates = activityNames.filter((name, i) => activityNames.indexOf(name) !== i);

    if (duplicates.length > 0) insights.push(`Multiple people mentioned similar activities - strong signal for discussion`);
    insights.push(`${allActivities.filter(a => a.worked === 'yes').length} activities worked well`);
    insights.push(`${allActivities.filter(a => a.worked === 'no').length} activities didn't work - opportunities to improve`);

    return (
      <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
        <div className="w-1/5 p-4">
          <PhaseSidebar phases={phases} accentColor={theme.accent} />
        </div>
        <div className="flex-1 p-6 overflow-y-auto">
          <SummaryView
            title="Looking Back"
            accentColor={theme.accent}
            responses={reflections}
            onEdit={() => setPhase('reflection')}
            onContinue={() => {}}
            highlightedInsights={insights}
            renderSummary={(responses) => (
              <div className="space-y-4">
                {responses.map((reflection) => (
                  <div key={reflection.id} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.6)' }}>
                    <div className="font-semibold mb-3" style={{ color: theme.accent }}>
                      {reflection.participantName}'s Activities:
                    </div>
                    {reflection.activities.map((activity: TeamActivity) => (
                      <div key={activity.id} className="mb-3 pl-4 border-l-2" style={{ borderColor: theme.accent }}>
                        <div className="font-medium">{activity.name}</div>
                        <div className="text-sm mt-1" style={{ color: AH_COLORS.foreground.secondary }}>
                          {activity.worked === 'yes' ? '✅ Worked' : activity.worked === 'no' ? '❌ Didn\'t work' : '🤔 Partially'}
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
      </div>
    );
  }

  // CLUSTERING PHASE (simplified)
  if (phase === 'clustering') {
    return (
      <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
        <div className="w-1/5 p-4">
          <PhaseSidebar phases={phases} accentColor={theme.accent} />
        </div>
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto text-center py-12">
            <div className="text-6xl mb-4">🗂️</div>
            <h2 className="text-2xl font-bold mb-4" style={{ color: AH_COLORS.foreground.primary }}>
              Clustering Phase
            </h2>
            <p style={{ color: AH_COLORS.foreground.secondary }}>
              Clustering interface coming soon...
            </p>
            {facilitatorMode && (
              <button
                onClick={() => setPhase('summary')}
                className="mt-6 px-8 py-4 rounded-xl font-bold"
                style={{ background: theme.accent, color: AH_COLORS.foreground.inverse }}
              >
                View Summary →
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // REFLECTION PHASE
  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      {/* Phase Sidebar */}
      <div className="w-1/5 p-4">
        <PhaseSidebar phases={phases} accentColor={theme.accent} />

        {/* Timer Control */}
        {facilitatorMode && (
          <div className="mt-4">
            <button
              onClick={() => {
                setTimerRunning(!timerRunning);
                if (!timerRunning && timeLeft === 0) setTimeLeft(300);
              }}
              className="w-full px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm"
              style={{
                background: timerRunning ? AH_COLORS.feedback.warning.default : theme.accent,
                color: 'white'
              }}
            >
              {timerRunning ? <><Pause className="w-4 h-4" /> Pause</> : <><Play className="w-4 h-4" /> {timeLeft === 300 ? 'Start 5-min Timer' : 'Resume'}</>}
            </button>

            {(timerRunning || (timeLeft < 300 && timeLeft > 0)) && (
              <div className="mt-3 text-center p-3 rounded-xl" style={{ background: timeLeft < 60 ? AH_COLORS.feedback.warning.subtle : `${theme.accent}20` }}>
                <div className="text-2xl font-bold" style={{ color: timeLeft < 60 ? AH_COLORS.feedback.warning.strong : AH_COLORS.foreground.primary }}>
                  {formatTime(timeLeft)}
                </div>
                <div className="text-xs" style={{ color: AH_COLORS.foreground.secondary }}>
                  {timeLeft < 60 ? 'Almost done!' : timerRunning ? 'Remaining' : 'Paused'}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-2 gap-6">
          {/* Form (1 column) */}
          <div className="col-span-1">
            <div className="p-6 rounded-xl" style={{ ...GLASS_STYLES.cardDark }}>
              <h2 className="text-2xl font-bold mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                🔍 List Team Activities
              </h2>
              <p className="mb-6" style={{ color: AH_COLORS.foreground.secondary }}>
                Reflect on what we've tried and what we learned
              </p>

              {!hasSubmitted ? (
                <div className="space-y-4">
                  <AnimatePresence>
                    {activities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="p-4 rounded-xl relative"
                        style={{ background: 'rgba(255,255,255,0.9)' }}
                      >
                        {activities.length > 1 && (
                          <button
                            onClick={() => removeActivity(activity.id)}
                            className="absolute top-2 right-2 p-2 rounded-lg hover:bg-red-100"
                            style={{ color: AH_COLORS.feedback.error.default }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}

                        <div className="space-y-3">
                          <div>
                            <label className="block font-semibold text-sm mb-2">
                              {index + 1}. Activity name *
                            </label>
                            <input
                              type="text"
                              value={activity.name}
                              onChange={(e) => updateActivity(activity.id, 'name', e.target.value)}
                              placeholder="E.g., 'Team day Wednesday'"
                              className="w-full p-3 rounded-lg"
                              style={{ border: `1px solid ${AH_COLORS.border.default}` }}
                            />
                          </div>

                          <div>
                            <label className="block font-semibold text-sm mb-2">Did it work?</label>
                            <div className="flex gap-2">
                              {[
                                { value: 'yes', label: 'Yes ✅', color: AH_COLORS.feedback.success.default },
                                { value: 'partially', label: 'Partially 🤔', color: AH_COLORS.feedback.warning.default },
                                { value: 'no', label: 'No ❌', color: AH_COLORS.feedback.error.default }
                              ].map(option => (
                                <button
                                  key={option.value}
                                  onClick={() => updateActivity(activity.id, 'worked', option.value)}
                                  className="flex-1 py-2 px-3 rounded-lg font-medium"
                                  style={{
                                    background: activity.worked === option.value ? option.color : 'white',
                                    color: activity.worked === option.value ? 'white' : AH_COLORS.foreground.primary,
                                    border: `2px solid ${activity.worked === option.value ? option.color : AH_COLORS.border.default}`
                                  }}
                                >
                                  {option.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="block font-semibold text-sm mb-2">Why / Why not?</label>
                            <textarea
                              value={activity.why}
                              onChange={(e) => updateActivity(activity.id, 'why', e.target.value)}
                              placeholder="Explain..."
                              rows={2}
                              className="w-full p-3 rounded-lg resize-none"
                              style={{ border: `1px solid ${AH_COLORS.border.default}` }}
                            />
                          </div>

                          <div>
                            <label className="block font-semibold text-sm mb-2">What to learn?</label>
                            <textarea
                              value={activity.learned}
                              onChange={(e) => updateActivity(activity.id, 'learned', e.target.value)}
                              placeholder="Key takeaways..."
                              rows={2}
                              className="w-full p-3 rounded-lg resize-none"
                              style={{ border: `1px solid ${AH_COLORS.border.default}` }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  <button
                    onClick={addActivity}
                    className="w-full py-3 rounded-xl font-medium flex items-center justify-center gap-2"
                    style={{ background: 'rgba(255,255,255,0.8)', color: theme.accent, border: `2px dashed ${theme.accent}` }}
                  >
                    <Plus className="w-5 h-5" />
                    Add Another Activity
                  </button>

                  <button
                    onClick={handleSubmit}
                    disabled={!activities.some(a => a.name.trim())}
                    className="w-full py-4 rounded-xl font-bold text-lg disabled:opacity-50"
                    style={{ background: theme.accent, color: 'white' }}
                  >
                    Submit Activities
                  </button>
                </div>
              ) : (
                <div>
                  <div className="p-6 rounded-xl text-center mb-4" style={{ background: AH_COLORS.feedback.success.subtle }}>
                    <div className="text-5xl mb-3">✅</div>
                    <div className="font-bold text-lg" style={{ color: AH_COLORS.feedback.success.strong }}>
                      Thank you for your reflection!
                    </div>
                  </div>

                  <button
                    onClick={() => setActivities([...activities, { id: `activity-${Date.now()}`, name: '', worked: null, why: '', learned: '' }])}
                    className="w-full py-3 rounded-xl font-medium"
                    style={{ background: theme.accent, color: 'white' }}
                  >
                    Want to add more activities? Click here
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Responses Panel (1 column) */}
          <div className="col-span-1">
            <ResponsesPanel
              title="Team Responses"
              responses={reflections.map(r => ({
                id: r.id,
                participantName: r.participantName,
                content: r,
                timestamp: new Date().toISOString()
              }))}
              totalParticipants={7}
              accentColor={theme.accent}
              renderResponse={(response) => (
                <div className="space-y-2">
                  {response.content.activities.map((act: TeamActivity) => (
                    <div key={act.id} className="text-sm">
                      <span className="font-medium">{act.name}</span>
                      <span className="ml-2">
                        {act.worked === 'yes' ? '✅' : act.worked === 'no' ? '❌' : '🤔'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            />

            {facilitatorMode && submissionCount > 0 && (
              <button
                onClick={() => setPhase('clustering')}
                className="w-full mt-4 py-4 rounded-xl font-bold"
                style={{ background: theme.accent, color: 'white' }}
              >
                Start Clustering →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
