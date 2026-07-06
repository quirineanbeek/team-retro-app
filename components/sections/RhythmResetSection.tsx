'use client';

import React, { useState } from 'react';
import { RhythmActivity } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Plus, ThumbsUp, X } from 'lucide-react';

interface RhythmResetSectionProps {
  activities: RhythmActivity[];
  currentUserId: string;
  currentUserName: string;
  onAddActivity: (text: string, quadrant: 'keep' | 'change' | 'stop' | 'start') => void;
  onVoteActivity: (activityId: string) => void;
  onRemoveActivity: (activityId: string) => void;
  onContinue?: () => void;
  facilitatorMode?: boolean;
}

export default function RhythmResetSection({
  activities,
  currentUserId,
  currentUserName,
  onAddActivity,
  onVoteActivity,
  onRemoveActivity,
  onContinue,
  facilitatorMode = false
}: RhythmResetSectionProps) {
  const [phase, setPhase] = useState<'brainstorm' | 'voting'>('brainstorm');
  const [newActivity, setNewActivity] = useState('');
  const [selectedQuadrant, setSelectedQuadrant] = useState<'keep' | 'change' | 'stop' | 'start'>('keep');

  const handleAddActivity = () => {
    if (newActivity.trim()) {
      onAddActivity(newActivity, selectedQuadrant);
      setNewActivity('');
    }
  };

  const keepActivities = activities.filter(a => a.quadrant === 'keep');
  const changeActivities = activities.filter(a => a.quadrant === 'change');
  const stopActivities = activities.filter(a => a.quadrant === 'stop');
  const startActivities = activities.filter(a => a.quadrant === 'start');

  const getQuadrantConfig = (quadrant: 'keep' | 'change' | 'stop' | 'start') => {
    const configs = {
      keep: {
        title: 'Keep',
        description: 'What is working well?',
        color: AH_COLORS.feedback.success.default,
        bgColor: AH_COLORS.feedback.success.subtle,
        textColor: AH_COLORS.feedback.success.strong
      },
      change: {
        title: 'Change',
        description: 'What needs adjustment?',
        color: AH_COLORS.feedback.warning.default,
        bgColor: AH_COLORS.feedback.warning.subtle,
        textColor: AH_COLORS.feedback.warning.strong
      },
      stop: {
        title: 'Stop',
        description: 'What should we discontinue?',
        color: AH_COLORS.feedback.error.default,
        bgColor: AH_COLORS.feedback.error.subtle,
        textColor: AH_COLORS.feedback.error.strong
      },
      start: {
        title: 'Start',
        description: 'What should we begin doing?',
        color: AH_COLORS.action.primary,
        bgColor: AH_COLORS.action.primarySubtle,
        textColor: AH_COLORS.action.primary
      }
    };
    return configs[quadrant];
  };

  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${AH_COLORS.action.primary}20` }}
            >
              <RefreshCw className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
            </div>
            <h2
              className="text-3xl font-bold"
              style={{ color: AH_COLORS.foreground.primary }}
            >
              Rhythm Reset
            </h2>
          </div>
          <p
            className="text-lg"
            style={{ color: AH_COLORS.foreground.secondary }}
          >
            Reset your rhythm. Reflect on team activities and decide what to keep, change, stop, or start.
          </p>
        </motion.div>

        {/* Phase Toggle */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setPhase('brainstorm')}
            className="px-6 py-3 rounded-xl font-semibold transition-all"
            style={{
              backgroundColor: phase === 'brainstorm' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'brainstorm' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            1. Add Activities
          </button>
          <button
            onClick={() => setPhase('voting')}
            disabled={activities.length === 0}
            className="px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50"
            style={{
              backgroundColor: phase === 'voting' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'voting' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            2. Vote & Prioritize
          </button>
        </div>

        {/* Brainstorm Phase */}
        {phase === 'brainstorm' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Add Activity */}
            <div className="p-6 rounded-xl" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: AH_COLORS.action.primary }}
              >
                What team activities or practices should we review?
              </h3>

              {/* Quadrant Selector */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                {(['keep', 'change', 'stop', 'start'] as const).map((quad) => {
                  const config = getQuadrantConfig(quad);
                  return (
                    <button
                      key={quad}
                      onClick={() => setSelectedQuadrant(quad)}
                      className="p-3 rounded-xl font-semibold transition-all"
                      style={{
                        backgroundColor: selectedQuadrant === quad ? config.color : config.bgColor,
                        color: selectedQuadrant === quad ? 'white' : config.textColor,
                        border: `2px solid ${config.color}`
                      }}
                    >
                      {config.title}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={newActivity}
                  onChange={(e) => setNewActivity(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddActivity()}
                  placeholder={`e.g., ${
                    selectedQuadrant === 'keep' ? 'Daily standups' :
                    selectedQuadrant === 'change' ? 'Sprint length' :
                    selectedQuadrant === 'stop' ? 'Late-night deployments' :
                    'Weekly retrospectives'
                  }`}
                  className="flex-1 p-4 rounded-xl"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: AH_COLORS.foreground.primary,
                    border: `2px solid ${AH_COLORS.border.default}`
                  }}
                />
                <button
                  onClick={handleAddActivity}
                  disabled={!newActivity.trim()}
                  className="px-6 py-4 rounded-xl font-semibold disabled:opacity-50"
                  style={{
                    backgroundColor: AH_COLORS.action.primary,
                    color: 'white'
                  }}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 2x2 Matrix - Brainstorm View */}
            <div className="grid grid-cols-2 gap-6">
              {(['keep', 'change', 'stop', 'start'] as const).map((quad) => {
                const config = getQuadrantConfig(quad);
                const items = activities.filter(a => a.quadrant === quad);
                return (
                  <div
                    key={quad}
                    className="p-6 rounded-xl min-h-[250px]"
                    style={{
                      backgroundColor: config.bgColor,
                      border: `2px solid ${config.color}`
                    }}
                  >
                    <h3
                      className="font-bold text-xl mb-2"
                      style={{ color: config.textColor }}
                    >
                      {config.title}
                    </h3>
                    <p
                      className="text-sm mb-4"
                      style={{ color: config.textColor }}
                    >
                      {config.description}
                    </p>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-3 rounded-lg flex items-center justify-between"
                          style={{
                            backgroundColor: 'white',
                            border: `1px solid ${AH_COLORS.border.default}`
                          }}
                        >
                          <span
                            className="text-sm flex-1"
                            style={{ color: AH_COLORS.foreground.primary }}
                          >
                            {item.text}
                          </span>
                          {facilitatorMode && (
                            <button
                              onClick={() => onRemoveActivity(item.id)}
                              className="ml-2 p-1 rounded-lg hover:bg-red-50"
                              style={{ color: AH_COLORS.action.destructive }}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Voting Phase */}
        {phase === 'voting' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-xl mb-6" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: AH_COLORS.action.primary }}
              >
                Vote on what matters most
              </h3>
              <p
                className="text-sm"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Click the thumbs up to support activities. Items with more votes should be prioritized.
              </p>
            </div>

            {/* 2x2 Matrix - Voting View */}
            <div className="grid grid-cols-2 gap-6">
              {(['keep', 'change', 'stop', 'start'] as const).map((quad) => {
                const config = getQuadrantConfig(quad);
                const items = activities
                  .filter(a => a.quadrant === quad)
                  .sort((a, b) => b.votes - a.votes);

                return (
                  <div
                    key={quad}
                    className="p-6 rounded-xl min-h-[250px]"
                    style={{
                      backgroundColor: config.bgColor,
                      border: `2px solid ${config.color}`
                    }}
                  >
                    <h3
                      className="font-bold text-xl mb-2"
                      style={{ color: config.textColor }}
                    >
                      {config.title}
                    </h3>
                    <p
                      className="text-sm mb-4"
                      style={{ color: config.textColor }}
                    >
                      {config.description}
                    </p>
                    <div className="space-y-2">
                      {items.map((item) => {
                        const hasVoted = item.votedBy.includes(currentUserId);
                        return (
                          <motion.div
                            key={item.id}
                            className="p-3 rounded-lg"
                            style={{
                              backgroundColor: 'white',
                              border: `1px solid ${AH_COLORS.border.default}`
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span
                                className="text-sm flex-1"
                                style={{ color: AH_COLORS.foreground.primary }}
                              >
                                {item.text}
                              </span>
                              <button
                                onClick={() => onVoteActivity(item.id)}
                                className="ml-3 flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all"
                                style={{
                                  backgroundColor: hasVoted ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
                                  color: hasVoted ? 'white' : AH_COLORS.foreground.secondary
                                }}
                              >
                                <ThumbsUp className="w-4 h-4" />
                                <span className="font-bold">{item.votes}</span>
                              </button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        {facilitatorMode && onContinue && phase === 'voting' && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onContinue}
            className="w-full mt-6 py-4 rounded-xl font-bold"
            style={{
              backgroundColor: AH_COLORS.action.primary,
              color: 'white',
              boxShadow: `0 4px 20px ${AH_COLORS.action.primary}40`
            }}
          >
            Continue to Next Section →
          </motion.button>
        )}
      </div>
    </div>
  );
}
