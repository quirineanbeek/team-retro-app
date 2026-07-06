'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RetroSection, RETRO_SECTIONS } from '@/types/retro';
import { AH_COLORS } from '@/config/brand';
import { Check, MessageCircle, Search, Target, Users, Coffee, Calendar, CheckCircle, Shield, Sparkles, Lightbulb } from 'lucide-react';

interface HorizontalJourneyMapProps {
  currentSection: RetroSection;
  completedSections: RetroSection[];
  onNavigate?: (section: RetroSection) => void;
  facilitatorMode?: boolean;
}

const ICON_MAP: Record<string, React.ElementType> = {
  'MessageCircle': MessageCircle,
  'Search': Search,
  'Target': Target,
  'Users': Users,
  'Coffee': Coffee,
  'Calendar': Calendar,
  'CheckCircle': CheckCircle,
  'Shield': Shield,
  'Sparkles': Sparkles,
  'Lightbulb': Lightbulb
};

export default function HorizontalJourneyMap({
  currentSection,
  completedSections,
  onNavigate,
  facilitatorMode = false
}: HorizontalJourneyMapProps) {
  const currentIndex = RETRO_SECTIONS.findIndex(s => s.id === currentSection);

  return (
    <div
      className="fixed top-16 left-0 right-0 z-40"
      style={{
        backgroundColor: 'white',
        borderBottom: `1px solid ${AH_COLORS.border.default}`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
      }}
    >
      <div className="max-w-7xl mx-auto px-8 py-6">
        {/* Step Indicator - Coolblue Style */}
        <div className="flex items-center justify-between relative">
          {/* Progress Line Background */}
          <div
            className="absolute top-6 left-0 right-0 h-0.5"
            style={{
              backgroundColor: AH_COLORS.border.default,
              zIndex: 0
            }}
          />

          {/* Progress Line Filled */}
          <motion.div
            className="absolute top-6 left-0 h-0.5"
            style={{
              backgroundColor: AH_COLORS.action.primary,
              zIndex: 1
            }}
            initial={{ width: '0%' }}
            animate={{
              width: currentIndex === 0
                ? '0%'
                : `${(currentIndex / (RETRO_SECTIONS.length - 1)) * 100}%`
            }}
            transition={{ duration: 0.6, ease: [0.6, 0.05, 0.01, 0.9] }}
          />

          {/* Steps */}
          {RETRO_SECTIONS.map((section, index) => {
            const isCompleted = completedSections.includes(section.id);
            const isCurrent = section.id === currentSection;
            const isPast = index < currentIndex;
            const IconComponent = ICON_MAP[section.iconName];

            return (
              <div
                key={section.id}
                className="flex flex-col items-center relative z-10"
                style={{ flex: 1 }}
              >
                {/* Step Circle */}
                <motion.button
                  onClick={() => {
                    if (facilitatorMode && !isCurrent && onNavigate) {
                      onNavigate(section.id);
                    }
                  }}
                  disabled={!facilitatorMode || isCurrent}
                  className="relative group"
                  whileHover={facilitatorMode && !isCurrent ? { scale: 1.1 } : {}}
                  style={{
                    cursor: facilitatorMode && !isCurrent ? 'pointer' : 'default'
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: (isCompleted || isPast) && !isCurrent
                        ? AH_COLORS.feedback.success.default
                        : isCurrent
                        ? AH_COLORS.action.primary
                        : 'white',
                      border: `2px solid ${
                        (isCompleted || isPast) && !isCurrent
                          ? AH_COLORS.feedback.success.default
                          : isCurrent
                          ? AH_COLORS.action.primary
                          : AH_COLORS.border.default
                      }`,
                      boxShadow: isCurrent
                        ? '0 4px 12px rgba(0, 173, 230, 0.3)'
                        : (isCompleted || isPast) && !isCurrent
                        ? '0 2px 8px rgba(76, 175, 80, 0.3)'
                        : 'none'
                    }}
                  >
                    {(isCompleted || isPast) && !isCurrent ? (
                      <Check className="w-5 h-5" style={{ color: 'white' }} />
                    ) : (
                      IconComponent && (
                        <IconComponent
                          className="w-5 h-5"
                          style={{
                            color: isCurrent
                              ? 'white'
                              : AH_COLORS.foreground.secondary
                          }}
                        />
                      )
                    )}
                  </div>

                </motion.button>

                {/* Step Label and Description */}
                <div className="mt-3 text-center max-w-[120px]">
                  <div
                    className="text-xs font-semibold mb-1"
                    style={{
                      color: isCurrent
                        ? AH_COLORS.action.primary
                        : isPast
                          ? AH_COLORS.foreground.primary
                          : AH_COLORS.foreground.secondary
                    }}
                  >
                    {section.title}
                  </div>
                  <div
                    className="text-[10px] leading-tight"
                    style={{
                      color: AH_COLORS.foreground.secondary,
                      opacity: 0.8
                    }}
                  >
                    {section.duration}min
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
