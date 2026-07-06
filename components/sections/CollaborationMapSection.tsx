'use client';

import React, { useState } from 'react';
import { CollaborationTopic } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, X } from 'lucide-react';

interface CollaborationMapSectionProps {
  topics: CollaborationTopic[];
  currentUserId: string;
  onAddTopic: (label: string) => void;
  onMoveTopic: (topicId: string, zone: 'must' | 'inform' | 'separate') => void;
  onRemoveTopic: (topicId: string) => void;
  onContinue?: () => void;
  facilitatorMode?: boolean;
}

export default function CollaborationMapSection({
  topics,
  currentUserId,
  onAddTopic,
  onMoveTopic,
  onRemoveTopic,
  onContinue,
  facilitatorMode = false
}: CollaborationMapSectionProps) {
  const [newTopic, setNewTopic] = useState('');
  const [phase, setPhase] = useState<'brainstorm' | 'categorize'>('brainstorm');

  const handleAddTopic = () => {
    if (newTopic.trim()) {
      onAddTopic(newTopic);
      setNewTopic('');
    }
  };

  const uncategorized = topics.filter(t => t.zone === 'uncategorized');
  const mustCollaborate = topics.filter(t => t.zone === 'must');
  const shouldInform = topics.filter(t => t.zone === 'inform');
  const canStaySeparate = topics.filter(t => t.zone === 'separate');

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
              <Users className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
            </div>
            <h2
              className="text-3xl font-bold"
              style={{ color: AH_COLORS.foreground.primary }}
            >
              Price & Promo Collaboration
            </h2>
          </div>
          <p
            className="text-lg"
            style={{ color: AH_COLORS.foreground.secondary }}
          >
            Map where collaboration matters. Decide which topics require tight alignment and which do not.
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
            1. Add Topics
          </button>
          <button
            onClick={() => setPhase('categorize')}
            disabled={uncategorized.length === 0 && topics.length === 0}
            className="px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50"
            style={{
              backgroundColor: phase === 'categorize' ? AH_COLORS.action.primary : AH_COLORS.background.tertiary,
              color: phase === 'categorize' ? 'white' : AH_COLORS.foreground.primary
            }}
          >
            2. Categorize
          </button>
        </div>

        {/* Brainstorm Phase */}
        {phase === 'brainstorm' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Add Topic */}
            <div className="p-6 rounded-xl" style={{ ...GLASS_STYLES.cardDark }}>
              <h3
                className="text-xl font-bold mb-4"
                style={{ color: AH_COLORS.action.primary }}
              >
                What topics involve both Price and Promo?
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Think about work streams, decision types, planning activities, or communication flows.
              </p>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTopic()}
                  placeholder="e.g., Campaign planning, Budget allocation, Weekly pricing..."
                  className="flex-1 p-4 rounded-xl"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: AH_COLORS.foreground.primary,
                    border: `2px solid ${AH_COLORS.border.default}`
                  }}
                />
                <button
                  onClick={handleAddTopic}
                  disabled={!newTopic.trim()}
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

            {/* Topics List */}
            <div className="grid grid-cols-2 gap-4">
              {topics.map((topic) => (
                <motion.div
                  key={topic.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl flex items-center justify-between"
                  style={{
                    backgroundColor: 'white',
                    border: `2px solid ${AH_COLORS.border.default}`
                  }}
                >
                  <span style={{ color: AH_COLORS.foreground.primary }}>{topic.label}</span>
                  {facilitatorMode && (
                    <button
                      onClick={() => onRemoveTopic(topic.id)}
                      className="p-1 rounded-lg hover:bg-red-50"
                      style={{ color: AH_COLORS.action.destructive }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Categorize Phase */}
        {phase === 'categorize' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Uncategorized Topics */}
            {uncategorized.length > 0 && (
              <div className="p-6 rounded-xl" style={{ ...GLASS_STYLES.cardDark }}>
                <h3
                  className="text-lg font-bold mb-4"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  Click a topic to categorize it:
                </h3>
                <div className="flex flex-wrap gap-3">
                  {uncategorized.map((topic) => (
                    <div key={topic.id} className="relative group">
                      <button
                        className="px-4 py-2 rounded-xl font-medium"
                        style={{
                          backgroundColor: AH_COLORS.action.primarySubtle,
                          color: AH_COLORS.action.primary,
                          border: `2px solid ${AH_COLORS.action.primary}`
                        }}
                      >
                        {topic.label}
                      </button>

                      {/* Zone Selector */}
                      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block z-50">
                        <div className="flex flex-col gap-2 p-2 rounded-xl shadow-xl" style={{ backgroundColor: 'white' }}>
                          <button
                            onClick={() => onMoveTopic(topic.id, 'must')}
                            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                            style={{ backgroundColor: AH_COLORS.feedback.error.subtle, color: AH_COLORS.feedback.error.strong }}
                          >
                            Must Collaborate
                          </button>
                          <button
                            onClick={() => onMoveTopic(topic.id, 'inform')}
                            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                            style={{ backgroundColor: AH_COLORS.feedback.warning.subtle, color: AH_COLORS.feedback.warning.strong }}
                          >
                            Should Inform
                          </button>
                          <button
                            onClick={() => onMoveTopic(topic.id, 'separate')}
                            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                            style={{ backgroundColor: AH_COLORS.feedback.success.subtle, color: AH_COLORS.feedback.success.strong }}
                          >
                            Can Stay Separate
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Three Zones */}
            <div className="grid grid-cols-3 gap-6">
              {/* Must Collaborate */}
              <div
                className="p-6 rounded-xl min-h-[300px]"
                style={{
                  backgroundColor: AH_COLORS.feedback.error.subtle,
                  border: `2px solid ${AH_COLORS.feedback.error.default}`
                }}
              >
                <h3
                  className="font-bold mb-2 text-center"
                  style={{ color: AH_COLORS.feedback.error.strong }}
                >
                  Must Collaborate
                </h3>
                <p className="text-xs text-center mb-4" style={{ color: AH_COLORS.feedback.error.strong }}>
                  Tight alignment needed
                </p>
                <div className="space-y-2">
                  {mustCollaborate.map((topic) => (
                    <div
                      key={topic.id}
                      className="p-3 rounded-lg text-sm font-medium text-center"
                      style={{
                        backgroundColor: 'white',
                        color: AH_COLORS.foreground.primary
                      }}
                    >
                      {topic.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Should Inform */}
              <div
                className="p-6 rounded-xl min-h-[300px]"
                style={{
                  backgroundColor: AH_COLORS.feedback.warning.subtle,
                  border: `2px solid ${AH_COLORS.feedback.warning.default}`
                }}
              >
                <h3
                  className="font-bold mb-2 text-center"
                  style={{ color: AH_COLORS.feedback.warning.strong }}
                >
                  Should Inform
                </h3>
                <p className="text-xs text-center mb-4" style={{ color: AH_COLORS.feedback.warning.strong }}>
                  Keep each other updated
                </p>
                <div className="space-y-2">
                  {shouldInform.map((topic) => (
                    <div
                      key={topic.id}
                      className="p-3 rounded-lg text-sm font-medium text-center"
                      style={{
                        backgroundColor: 'white',
                        color: AH_COLORS.foreground.primary
                      }}
                    >
                      {topic.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Can Stay Separate */}
              <div
                className="p-6 rounded-xl min-h-[300px]"
                style={{
                  backgroundColor: AH_COLORS.feedback.success.subtle,
                  border: `2px solid ${AH_COLORS.feedback.success.default}`
                }}
              >
                <h3
                  className="font-bold mb-2 text-center"
                  style={{ color: AH_COLORS.feedback.success.strong }}
                >
                  Can Stay Separate
                </h3>
                <p className="text-xs text-center mb-4" style={{ color: AH_COLORS.feedback.success.strong }}>
                  Independent work
                </p>
                <div className="space-y-2">
                  {canStaySeparate.map((topic) => (
                    <div
                      key={topic.id}
                      className="p-3 rounded-lg text-sm font-medium text-center"
                      style={{
                        backgroundColor: 'white',
                        color: AH_COLORS.foreground.primary
                      }}
                    >
                      {topic.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        {facilitatorMode && onContinue && phase === 'categorize' && uncategorized.length === 0 && (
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
