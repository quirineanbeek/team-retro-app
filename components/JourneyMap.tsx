'use client';

import React from 'react';
import { RetroSection, RETRO_SECTIONS, SectionInfo } from '@/types/retro';
import { AH_COLORS, AH_ELEVATION } from '@/config/brand';

interface JourneyMapProps {
  currentSection: RetroSection;
  completedSections: RetroSection[];
  onNavigate?: (section: RetroSection) => void;
  facilitatorMode?: boolean;
}

export default function JourneyMap({
  currentSection,
  completedSections,
  onNavigate,
  facilitatorMode = false
}: JourneyMapProps) {
  const currentIndex = RETRO_SECTIONS.findIndex(s => s.id === currentSection);
  const totalSections = RETRO_SECTIONS.length;
  const progress = ((currentIndex + 1) / totalSections) * 100;

  return (
    <div
      className="p-6 rounded-lg"
      style={{
        backgroundColor: AH_COLORS.background.primary,
        boxShadow: AH_ELEVATION.m
      }}
    >
      {/* Header */}
      <div className="mb-6">
        <h2
          className="text-2xl font-bold mb-2"
          style={{ color: AH_COLORS.foreground.primary }}
        >
          Finding Our North Star 🌟
        </h2>
        <div className="relative w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: AH_COLORS.background.tertiary }}>
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: AH_COLORS.action.primary
            }}
          />
        </div>
        <p className="text-sm mt-2" style={{ color: AH_COLORS.foreground.secondary }}>
          {Math.round(progress)}% Complete
        </p>
      </div>

      {/* Journey Steps */}
      <div className="space-y-3">
        {RETRO_SECTIONS.map((section, index) => {
          const isCompleted = completedSections.includes(section.id);
          const isCurrent = section.id === currentSection;
          const isLocked = index > currentIndex && !facilitatorMode;

          return (
            <div
              key={section.id}
              className={`
                relative flex items-center gap-4 p-4 rounded-lg transition-all
                ${facilitatorMode && !isCurrent ? 'cursor-pointer hover:scale-102' : ''}
                ${isCurrent ? 'ring-2' : ''}
              `}
              style={{
                backgroundColor: isCurrent
                  ? AH_COLORS.action.primarySubtle
                  : isCompleted
                    ? AH_COLORS.feedback.success.subtle
                    : AH_COLORS.background.secondary,
                borderColor: isCurrent ? AH_COLORS.action.primary : 'transparent',
                opacity: isLocked ? 0.5 : 1,
                cursor: facilitatorMode && !isCurrent ? 'pointer' : 'default'
              }}
              onClick={() => {
                if (facilitatorMode && !isCurrent && onNavigate) {
                  onNavigate(section.id);
                }
              }}
            >
              {/* Icon */}
              <div
                className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                style={{
                  backgroundColor: isCompleted
                    ? AH_COLORS.feedback.success.default
                    : isCurrent
                      ? AH_COLORS.action.primary
                      : AH_COLORS.background.tertiary,
                  color: isCompleted || isCurrent ? AH_COLORS.foreground.inverse : AH_COLORS.foreground.secondary
                }}
              >
                {isCompleted ? '✓' : section.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3
                    className="font-semibold text-base"
                    style={{ color: AH_COLORS.foreground.primary }}
                  >
                    {index + 1}. {section.title}
                  </h3>
                  {isCurrent && (
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium"
                      style={{
                        backgroundColor: AH_COLORS.action.primary,
                        color: AH_COLORS.foreground.inverse
                      }}
                    >
                      YOU ARE HERE
                    </span>
                  )}
                  {isLocked && (
                    <span className="text-xs" style={{ color: AH_COLORS.foreground.disabled }}>
                      🔒 Locked
                    </span>
                  )}
                </div>
                <p
                  className="text-sm"
                  style={{ color: AH_COLORS.foreground.secondary }}
                >
                  {section.description}
                </p>
                {isCurrent && (
                  <p
                    className="text-xs mt-1 font-medium"
                    style={{ color: AH_COLORS.action.primary }}
                  >
                    {section.duration} minutes
                  </p>
                )}
              </div>

              {/* Status indicator */}
              {isCompleted && (
                <div
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: AH_COLORS.feedback.success.default }}
                >
                  <svg className="w-4 h-4" style={{ color: AH_COLORS.foreground.inverse }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
