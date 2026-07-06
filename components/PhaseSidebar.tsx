'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';

interface Phase {
  id: string;
  label: string;
  icon: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface PhaseSidebarProps {
  phases: Phase[];
  accentColor: string;
}

export default function PhaseSidebar({ phases, accentColor }: PhaseSidebarProps) {
  return (
    <div
      className="w-full p-4 rounded-xl"
      style={{
        ...GLASS_STYLES.card,
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}
    >
      <h3
        className="text-sm font-bold mb-4 uppercase tracking-wide"
        style={{ color: AH_COLORS.foreground.secondary }}
      >
        Section Steps
      </h3>

      <div className="space-y-2">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <div
              className="flex items-center gap-3 p-3 rounded-lg transition-all"
              style={{
                backgroundColor: phase.status === 'current'
                  ? `${accentColor}20`
                  : phase.status === 'completed'
                    ? AH_COLORS.feedback.success.subtle
                    : 'transparent',
                border: phase.status === 'current'
                  ? `2px solid ${accentColor}`
                  : '2px solid transparent'
              }}
            >
              {/* Icon */}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor: phase.status === 'completed'
                    ? AH_COLORS.feedback.success.default
                    : phase.status === 'current'
                      ? accentColor
                      : AH_COLORS.background.tertiary,
                  color: phase.status === 'completed' || phase.status === 'current'
                    ? AH_COLORS.foreground.inverse
                    : AH_COLORS.foreground.secondary
                }}
              >
                {phase.status === 'completed' ? '✓' : phase.icon}
              </div>

              {/* Label */}
              <span
                className="font-medium text-sm"
                style={{
                  color: phase.status === 'current'
                    ? accentColor
                    : phase.status === 'completed'
                      ? AH_COLORS.feedback.success.strong
                      : AH_COLORS.foreground.secondary
                }}
              >
                {phase.label}
              </span>
            </div>

            {/* Connector line */}
            {index < phases.length - 1 && (
              <div
                className="absolute left-7 top-12 w-0.5 h-3"
                style={{
                  backgroundColor: phase.status === 'completed'
                    ? AH_COLORS.feedback.success.default
                    : AH_COLORS.background.tertiary
                }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
