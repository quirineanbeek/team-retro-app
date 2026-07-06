'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AH_COLORS, AH_ELEVATION } from '@/config/brand';
import { RETRO_SECTIONS } from '@/types/retro';
import { Clock, Users, Target, Coffee, Calendar, CheckCircle, ArrowRight } from 'lucide-react';

interface AgendaHomeProps {
  onContinue: () => void;
  participantCount: number;
}

const ICON_MAP: Record<string, React.ElementType> = {
  'MessageCircle': Users,
  'Search': Target,
  'Target': Target,
  'Users': Users,
  'Coffee': Coffee,
  'Calendar': Calendar,
  'CheckCircle': CheckCircle
};

export default function AgendaHome({ onContinue, participantCount }: AgendaHomeProps) {
  const totalDuration = RETRO_SECTIONS.reduce((sum, section) => sum + section.duration, 0);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: AH_COLORS.background.secondary }}>
      {/* Subtle gradient background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: AH_COLORS.action.primary }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: AH_COLORS.feedback.success.default }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* AH Logo */}
          <div className="flex justify-center mb-8">
            <img
              src="https://www.ah.nl/static/ghs-react/images/icons/ah-logo.svg"
              alt="Albert Heijn"
              className="h-16"
              onError={(e) => {
                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%2300ade6' d='M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z'/%3E%3Ctext x='50' y='65' font-size='40' font-weight='bold' fill='white' text-anchor='middle' font-family='Arial'%3Eah%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>

          <h1 className="text-5xl font-bold mb-4" style={{ color: AH_COLORS.foreground.primary }}>
            Team Retrospective
          </h1>
          <p className="text-xl mb-6" style={{ color: AH_COLORS.foreground.secondary }}>
            Price & Promo Team Session
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" style={{ color: AH_COLORS.action.primary }} />
              <span className="font-semibold" style={{ color: AH_COLORS.foreground.primary }}>
                {totalDuration} minutes
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" style={{ color: AH_COLORS.action.primary }} />
              <span className="font-semibold" style={{ color: AH_COLORS.foreground.primary }}>
                {participantCount} participants
              </span>
            </div>
          </div>
        </motion.div>

        {/* Agenda */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl p-8 mb-8"
          style={{
            backgroundColor: AH_COLORS.background.primary,
            boxShadow: AH_ELEVATION.m
          }}
        >
          <h2 className="text-2xl font-bold mb-6" style={{ color: AH_COLORS.foreground.primary }}>
            Today's Agenda
          </h2>

          <div className="space-y-3">
            {RETRO_SECTIONS.map((section, index) => {
              const IconComponent = ICON_MAP[section.iconName] || Target;

              // Special styling for Opening, Break, and Closing
              const isSpecialSection = section.id === 'opening' || section.id === 'break' || section.id === 'closing';
              const specialColor = section.id === 'opening'
                ? AH_COLORS.feedback.success.default
                : section.id === 'break'
                  ? AH_COLORS.accent.discount
                  : AH_COLORS.accent.premium;

              const bgColor = isSpecialSection
                ? `${specialColor}15`
                : AH_COLORS.background.secondary;
              const borderColor = isSpecialSection
                ? `${specialColor}60`
                : AH_COLORS.border.default;
              const accentColor = isSpecialSection
                ? specialColor
                : AH_COLORS.action.primary;

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-[1.02]"
                  style={{
                    backgroundColor: bgColor,
                    border: `2px solid ${borderColor}`
                  }}
                >
                  {/* Number Badge */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0"
                    style={{
                      backgroundColor: `${AH_COLORS.action.primary}20`,
                      color: AH_COLORS.action.primary
                    }}
                  >
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: AH_COLORS.background.primary
                    }}
                  >
                    <IconComponent className="w-5 h-5" style={{ color: accentColor }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-base" style={{ color: AH_COLORS.foreground.primary }}>
                      {section.title}
                    </h3>
                    <p className="text-sm" style={{ color: AH_COLORS.foreground.secondary }}>
                      {section.description}
                    </p>
                  </div>

                  {/* Duration */}
                  <div
                    className="px-3 py-1.5 rounded-lg flex items-center gap-1.5 flex-shrink-0"
                    style={{
                      backgroundColor: AH_COLORS.background.primary,
                      border: `1px solid ${AH_COLORS.border.default}`
                    }}
                  >
                    <Clock className="w-4 h-4" style={{ color: AH_COLORS.foreground.secondary }} />
                    <span className="text-sm font-semibold" style={{ color: AH_COLORS.foreground.secondary }}>
                      {section.duration}min
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Total Time */}
          <div className="mt-6 pt-6 border-t" style={{ borderColor: AH_COLORS.border.default }}>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg" style={{ color: AH_COLORS.foreground.primary }}>
                Total Duration
              </span>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" style={{ color: AH_COLORS.action.primary }} />
                <span className="text-2xl font-bold" style={{ color: AH_COLORS.action.primary }}>
                  {totalDuration} minutes
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Ground Rules Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-3xl p-8 mb-8"
          style={{
            backgroundColor: AH_COLORS.feedback.info.subtle,
            border: `2px solid ${AH_COLORS.border.default}`
          }}
        >
          <h3 className="text-xl font-bold mb-4" style={{ color: AH_COLORS.foreground.primary }}>
            Ground Rules for Today
          </h3>
          <ul className="space-y-3" style={{ color: AH_COLORS.foreground.secondary }}>
            <li className="flex items-start gap-3">
              <span className="font-bold" style={{ color: AH_COLORS.action.primary }}>•</span>
              <span>Be honest, but constructive</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold" style={{ color: AH_COLORS.action.primary }}>•</span>
              <span>Talk about patterns, not people</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold" style={{ color: AH_COLORS.action.primary }}>•</span>
              <span>Do not create commitments just because they sound good</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold" style={{ color: AH_COLORS.action.primary }}>•</span>
              <span>If we commit to something, we make it concrete today</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold" style={{ color: AH_COLORS.action.primary }}>•</span>
              <span>It is allowed to conclude that some things should stop</span>
            </li>
          </ul>
        </motion.div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onContinue}
            className="px-12 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 mx-auto"
            style={{
              backgroundColor: AH_COLORS.action.primary,
              color: 'white',
              boxShadow: `0 8px 30px ${AH_COLORS.action.primary}40`
            }}
          >
            Let's Begin
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
