'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Participant } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { Tag, Percent } from 'lucide-react';
import HeaderPattern from './HeaderPattern';

interface ParticipantsBarProps {
  participants: Participant[];
  accentColor?: string;
}

export default function ParticipantsBar({ participants, accentColor = AH_COLORS.action.primary }: ParticipantsBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 relative overflow-hidden"
      style={{
        ...GLASS_STYLES.card,
        borderRadius: '0 0 1rem 1rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
      }}
    >
      {/* Decorative background pattern */}
      <HeaderPattern />

      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
        {/* Left: AH Logo and Header */}
        <div className="flex items-center gap-6">
          {/* AH Logo */}
          <div className="h-12 flex items-center">
            <img
              src="https://www.ah.nl/static/ghs-react/images/icons/ah-logo.svg"
              alt="Albert Heijn"
              className="h-10"
              onError={(e) => {
                // Fallback if the URL doesn't work
                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%2300ade6' d='M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z'/%3E%3Ctext x='50' y='65' font-size='40' font-weight='bold' fill='white' text-anchor='middle' font-family='Arial'%3Eah%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>

          {/* Main Header - Clean */}
          <div>
            <div className="font-bold text-lg" style={{ color: AH_COLORS.foreground.primary }}>
              Team Retrospective
            </div>
            <div className="text-xs flex items-center gap-2" style={{ color: AH_COLORS.foreground.secondary }}>
              <span>Price & Promo</span>
              <span>•</span>
              <span>{participants.length} participant{participants.length !== 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        {/* Right: Participants avatars */}
        <div className="flex items-center gap-2">
          {participants.map((participant, index) => (
            <motion.div
              key={participant.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, type: 'spring', stiffness: 200 }}
              className="relative group"
            >
              {/* Avatar */}
              <div
                className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-white shadow-md cursor-pointer transition-transform hover:scale-110"
                style={{
                  backgroundColor: participant.photo ? 'transparent' : `${accentColor}20`
                }}
              >
                {participant.photo ? (
                  <img
                    src={participant.photo}
                    alt={participant.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center font-bold text-base"
                    style={{ color: accentColor }}
                  >
                    {participant.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Online indicator */}
              {participant.isOnline && (
                <div
                  className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
                  style={{ backgroundColor: AH_COLORS.feedback.success.default }}
                />
              )}

              {/* Tooltip on hover */}
              <div
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50"
                style={{
                  backgroundColor: AH_COLORS.foreground.primary,
                  color: 'white',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
                }}
              >
                {participant.name}
                <div
                  className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0"
                  style={{
                    borderLeft: '6px solid transparent',
                    borderRight: '6px solid transparent',
                    borderTop: `6px solid ${AH_COLORS.foreground.primary}`
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
