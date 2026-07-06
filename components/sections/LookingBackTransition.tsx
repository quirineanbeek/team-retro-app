'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AH_COLORS } from '@/config/brand';
import { LookingBackReflection, TeamActivity } from '@/types/retro';
import { ArrowRight, TrendingUp, TrendingDown, Lightbulb, Target } from 'lucide-react';

interface LookingBackTransitionProps {
  reflections: LookingBackReflection[];
  onContinue: () => void;
}

export default function LookingBackTransition({
  reflections,
  onContinue,
}: LookingBackTransitionProps) {
  // Analyze patterns from Looking Back
  const allActivities = reflections.flatMap(r => r.activities);
  const workedActivities = allActivities.filter(a => a.worked === 'yes');
  const didntWorkActivities = allActivities.filter(a => a.worked === 'no');

  // Find common patterns
  const activityCounts: Record<string, number> = {};
  allActivities.forEach(act => {
    const key = act.name.toLowerCase().trim();
    activityCounts[key] = (activityCounts[key] || 0) + 1;
  });

  const commonActivities = Object.entries(activityCounts)
    .filter(([_, count]) => count > 1)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        background: `linear-gradient(135deg, ${AH_COLORS.action.primary}15 0%, ${AH_COLORS.background.primary} 100%)`,
      }}
    >
      <div className="max-w-4xl w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{
              background: `${AH_COLORS.action.primary}20`,
            }}
          >
            <Lightbulb className="w-10 h-10" style={{ color: AH_COLORS.action.primary }} />
          </div>

          <h2
            className="text-4xl font-bold mb-4"
            style={{ color: AH_COLORS.foreground.primary }}
          >
            Looking Back: Key Insights
          </h2>
          <p
            className="text-lg"
            style={{ color: AH_COLORS.foreground.secondary }}
          >
            Before we explore team values, let's reflect on what we learned
          </p>
        </motion.div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* What Worked */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl"
            style={{
              background: AH_COLORS.feedback.success.subtle,
              border: `2px solid ${AH_COLORS.feedback.success.default}`,
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp
                className="w-6 h-6"
                style={{ color: AH_COLORS.feedback.success.strong }}
              />
              <h3
                className="text-xl font-bold"
                style={{ color: AH_COLORS.feedback.success.strong }}
              >
                What Worked Well
              </h3>
            </div>

            <div
              className="text-3xl font-bold mb-2"
              style={{ color: AH_COLORS.feedback.success.strong }}
            >
              {workedActivities.length} activities
            </div>

            <p className="text-sm mb-4" style={{ color: AH_COLORS.foreground.secondary }}>
              These practices helped us succeed. Let's keep doing them!
            </p>

            {workedActivities.slice(0, 3).map((act, idx) => (
              <div
                key={idx}
                className="mb-2 p-3 rounded-lg"
                style={{ background: 'white' }}
              >
                <div
                  className="font-medium text-sm"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  ✅ {act.name}
                </div>
              </div>
            ))}
          </motion.div>

          {/* What Didn't Work */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl"
            style={{
              background: AH_COLORS.feedback.warning.subtle,
              border: `2px solid ${AH_COLORS.feedback.warning.default}`,
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingDown
                className="w-6 h-6"
                style={{ color: AH_COLORS.feedback.warning.strong }}
              />
              <h3
                className="text-xl font-bold"
                style={{ color: AH_COLORS.feedback.warning.strong }}
              >
                What Needs Improvement
              </h3>
            </div>

            <div
              className="text-3xl font-bold mb-2"
              style={{ color: AH_COLORS.feedback.warning.strong }}
            >
              {didntWorkActivities.length} areas
            </div>

            <p className="text-sm mb-4" style={{ color: AH_COLORS.foreground.secondary }}>
              Opportunities to adjust our approach and grow stronger.
            </p>

            {didntWorkActivities.slice(0, 3).map((act, idx) => (
              <div
                key={idx}
                className="mb-2 p-3 rounded-lg"
                style={{ background: 'white' }}
              >
                <div
                  className="font-medium text-sm"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  ⚠️ {act.name}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Common Patterns */}
        {commonActivities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8 p-6 rounded-2xl"
            style={{
              background: AH_COLORS.action.primarySubtle,
              border: `2px solid ${AH_COLORS.action.primary}`,
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
              <h3 className="text-xl font-bold" style={{ color: AH_COLORS.action.primary }}>
                Shared Focus Areas
              </h3>
            </div>

            <p className="text-sm mb-4" style={{ color: AH_COLORS.foreground.secondary }}>
              Multiple team members mentioned these activities - clear signals for discussion:
            </p>

            <div className="flex flex-wrap gap-3">
              {commonActivities.map(([activity, count], idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 rounded-lg font-semibold"
                  style={{
                    background: 'white',
                    color: AH_COLORS.action.primary,
                    border: `2px solid ${AH_COLORS.action.primary}`,
                  }}
                >
                  {activity} <span className="ml-2 opacity-60">({count}×)</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Bridge to Next Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center p-8 rounded-2xl"
          style={{
            background: `linear-gradient(135deg, ${AH_COLORS.action.primary}10 0%, ${AH_COLORS.action.primary}05 100%)`,
            border: `2px dashed ${AH_COLORS.action.primary}60`,
          }}
        >
          <h4 className="text-xl font-bold mb-3" style={{ color: AH_COLORS.action.primary }}>
            💡 Now, let's connect these insights to our team values
          </h4>
          <p className="mb-6" style={{ color: AH_COLORS.foreground.secondary }}>
            As we discuss what matters most to us as a team, keep these patterns in mind.
            Our values should guide us toward more of what works and help us address what doesn't.
          </p>

          <button
            onClick={onContinue}
            className="px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 mx-auto transition-transform hover:scale-105"
            style={{
              background: AH_COLORS.action.primary,
              color: 'white',
              boxShadow: `0 8px 24px ${AH_COLORS.action.primary}40`,
            }}
          >
            <span>Continue to Team Values</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
