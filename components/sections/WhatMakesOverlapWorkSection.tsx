'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import {
  WorkingPattern,
  SynthesisInsight,
  IndividualSpaceReflection,
  OverlapArea,
} from '@/types/retro';
import {
  Lightbulb,
  TrendingUp,
  TrendingDown,
  Plus,
  ThumbsUp,
  Link,
  Trash2,
} from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';

interface WhatMakesOverlapWorkSectionProps {
  workingPatterns: WorkingPattern[];
  insights: SynthesisInsight[];
  individualReflections: IndividualSpaceReflection[];
  overlapAreas: OverlapArea[];
  currentUserId: string;
  currentUserName: string;
  onAddPattern: (pattern: Omit<WorkingPattern, 'id'>) => void;
  onVotePattern: (patternId: string) => void;
  onRemovePattern: (patternId: string) => void;
  onAddInsight: (insight: Omit<SynthesisInsight, 'id'>) => void;
  facilitatorMode?: boolean;
}

export default function WhatMakesOverlapWorkSection({
  workingPatterns,
  insights,
  individualReflections,
  overlapAreas,
  currentUserId,
  currentUserName,
  onAddPattern,
  onVotePattern,
  onRemovePattern,
  onAddInsight,
  facilitatorMode = false,
}: WhatMakesOverlapWorkSectionProps) {
  const [newPattern, setNewPattern] = useState('');
  const [patternContext, setPatternContext] = useState<'worked-well' | 'needs-improvement'>('worked-well');
  const [selectedExamples, setSelectedExamples] = useState<string[]>([]);

  const theme = { accent: AH_COLORS.action.primary };

  const workedPatterns = workingPatterns.filter((p) => p.context === 'worked-well');
  const improvementPatterns = workingPatterns.filter((p) => p.context === 'needs-improvement');

  // Get all activities and overlap areas for linking
  const allActivities = individualReflections.flatMap((r) => r.activities);

  const handleAddPattern = () => {
    if (newPattern.trim()) {
      onAddPattern({
        pattern: newPattern,
        context: patternContext,
        examples: selectedExamples,
        addedBy: currentUserId,
        votes: [currentUserId],
      });
      setNewPattern('');
      setSelectedExamples([]);
    }
  };

  const steps = [
    { number: 1, label: 'Synthesis', status: 'current' as const },
  ];

  return (
    <div className="min-h-screen p-6" style={{ background: theme.gradient, marginTop: '200px' }}>
      <div className="max-w-6xl mx-auto mt-6">
        <StepIndicator steps={steps} accentColor={theme.accent} />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{ background: `${theme.accent}20` }}
          >
            <Lightbulb className="w-8 h-8" style={{ color: theme.accent }} />
          </div>
          <h2 className="text-3xl font-bold mb-3" style={{ color: AH_COLORS.foreground.primary }}>
            What Makes Overlap Work?
          </h2>
          <p className="text-lg" style={{ color: AH_COLORS.foreground.secondary }}>
            Connect insights from individual work and collaboration areas
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* What Worked Well */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl"
            style={{
              ...GLASS_STYLES.cardDark,
              border: `2px solid ${AH_COLORS.feedback.success.default}`,
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6" style={{ color: AH_COLORS.feedback.success.strong }} />
              <h3
                className="text-xl font-bold"
                style={{ color: AH_COLORS.feedback.success.strong }}
              >
                What Made It Work
              </h3>
            </div>

            <div className="space-y-3 mb-6">
              <AnimatePresence>
                {workedPatterns
                  .sort((a, b) => b.votes.length - a.votes.length)
                  .map((pattern) => (
                    <motion.div
                      key={pattern.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="p-4 rounded-lg relative group"
                      style={{
                        background: AH_COLORS.feedback.success.subtle,
                        border: `2px solid ${AH_COLORS.feedback.success.default}`,
                      }}
                    >
                      {facilitatorMode && (
                        <button
                          onClick={() => onRemovePattern(pattern.id)}
                          className="absolute top-2 right-2 p-1 rounded opacity-0 group-hover:opacity-100"
                          style={{ background: AH_COLORS.feedback.error.default, color: 'white' }}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}

                      <div className="font-medium mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                        {pattern.pattern}
                      </div>

                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => onVotePattern(pattern.id)}
                          className="flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-semibold"
                          style={{
                            background: pattern.votes.includes(currentUserId)
                              ? AH_COLORS.feedback.success.default
                              : 'white',
                            color: pattern.votes.includes(currentUserId)
                              ? 'white'
                              : AH_COLORS.feedback.success.strong,
                          }}
                        >
                          <ThumbsUp className="w-4 h-4" />
                          {pattern.votes.length}
                        </button>

                        {pattern.examples.length > 0 && (
                          <div className="flex items-center gap-1 text-xs" style={{ color: AH_COLORS.foreground.secondary }}>
                            <Link className="w-3 h-3" />
                            {pattern.examples.length} linked
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>

            {/* Add new pattern form */}
            {patternContext === 'worked-well' && (
              <div className="space-y-3">
                <textarea
                  value={newPattern}
                  onChange={(e) => setNewPattern(e.target.value)}
                  placeholder="What pattern did you notice when collaboration worked well?"
                  rows={3}
                  className="w-full p-3 rounded-lg resize-none"
                  style={{
                    background: 'white',
                    color: AH_COLORS.foreground.primary,
                    border: `2px solid ${AH_COLORS.feedback.success.default}`,
                  }}
                />
                <button
                  onClick={handleAddPattern}
                  disabled={!newPattern.trim()}
                  className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                  style={{
                    background: AH_COLORS.feedback.success.default,
                    color: 'white',
                    opacity: newPattern.trim() ? 1 : 0.5,
                  }}
                >
                  <Plus className="w-5 h-5" />
                  Add Pattern
                </button>
              </div>
            )}

            <button
              onClick={() => setPatternContext('worked-well')}
              className="w-full mt-3 py-2 text-sm"
              style={{
                color: AH_COLORS.feedback.success.strong,
                textDecoration: 'underline',
              }}
            >
              Add a "what worked" pattern
            </button>
          </motion.div>

          {/* What Needs Improvement */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl"
            style={{
              ...GLASS_STYLES.cardDark,
              border: `2px solid ${AH_COLORS.feedback.warning.default}`,
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <TrendingDown className="w-6 h-6" style={{ color: AH_COLORS.feedback.warning.strong }} />
              <h3
                className="text-xl font-bold"
                style={{ color: AH_COLORS.feedback.warning.strong }}
              >
                What Was Missing
              </h3>
            </div>

            <div className="space-y-3 mb-6">
              <AnimatePresence>
                {improvementPatterns
                  .sort((a, b) => b.votes.length - a.votes.length)
                  .map((pattern) => (
                    <motion.div
                      key={pattern.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="p-4 rounded-lg relative group"
                      style={{
                        background: AH_COLORS.feedback.warning.subtle,
                        border: `2px solid ${AH_COLORS.feedback.warning.default}`,
                      }}
                    >
                      {facilitatorMode && (
                        <button
                          onClick={() => onRemovePattern(pattern.id)}
                          className="absolute top-2 right-2 p-1 rounded opacity-0 group-hover:opacity-100"
                          style={{ background: AH_COLORS.feedback.error.default, color: 'white' }}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}

                      <div className="font-medium mb-2" style={{ color: AH_COLORS.foreground.primary }}>
                        {pattern.pattern}
                      </div>

                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => onVotePattern(pattern.id)}
                          className="flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-semibold"
                          style={{
                            background: pattern.votes.includes(currentUserId)
                              ? AH_COLORS.feedback.warning.default
                              : 'white',
                            color: pattern.votes.includes(currentUserId)
                              ? 'white'
                              : AH_COLORS.feedback.warning.strong,
                          }}
                        >
                          <ThumbsUp className="w-4 h-4" />
                          {pattern.votes.length}
                        </button>

                        {pattern.examples.length > 0 && (
                          <div className="flex items-center gap-1 text-xs" style={{ color: AH_COLORS.foreground.secondary }}>
                            <Link className="w-3 h-3" />
                            {pattern.examples.length} linked
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>

            {/* Add new pattern form */}
            {patternContext === 'needs-improvement' && (
              <div className="space-y-3">
                <textarea
                  value={newPattern}
                  onChange={(e) => setNewPattern(e.target.value)}
                  placeholder="What was missing when collaboration struggled?"
                  rows={3}
                  className="w-full p-3 rounded-lg resize-none"
                  style={{
                    background: 'white',
                    color: AH_COLORS.foreground.primary,
                    border: `2px solid ${AH_COLORS.feedback.warning.default}`,
                  }}
                />
                <button
                  onClick={handleAddPattern}
                  disabled={!newPattern.trim()}
                  className="w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                  style={{
                    background: AH_COLORS.feedback.warning.default,
                    color: 'white',
                    opacity: newPattern.trim() ? 1 : 0.5,
                  }}
                >
                  <Plus className="w-5 h-5" />
                  Add Pattern
                </button>
              </div>
            )}

            <button
              onClick={() => setPatternContext('needs-improvement')}
              className="w-full mt-3 py-2 text-sm"
              style={{
                color: AH_COLORS.feedback.warning.strong,
                textDecoration: 'underline',
              }}
            >
              Add a "needs improvement" pattern
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
