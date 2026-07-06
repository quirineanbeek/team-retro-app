'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { Users } from 'lucide-react';

interface Response {
  id: string;
  participantName: string;
  content: any;
  timestamp: string;
}

interface ResponsesPanelProps {
  title: string;
  responses: Response[];
  totalParticipants: number;
  accentColor: string;
  renderResponse: (response: Response) => React.ReactNode;
  anonymous?: boolean;
}

export default function ResponsesPanel({
  title,
  responses,
  totalParticipants,
  accentColor,
  renderResponse,
  anonymous = false
}: ResponsesPanelProps) {
  const submittedCount = responses.length;
  const progress = (submittedCount / totalParticipants) * 100;
  const allSubmitted = submittedCount === totalParticipants;
  const shouldShowContent = !anonymous || allSubmitted;

  return (
    <div
      className="h-full rounded-2xl p-6 overflow-hidden flex flex-col"
      style={{
        ...GLASS_STYLES.card,
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
      }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3
            className="font-bold text-lg flex items-center gap-2"
            style={{ color: AH_COLORS.foreground.primary }}
          >
            <Users className="w-5 h-5" style={{ color: accentColor }} />
            {title}
          </h3>
          <div
            className="px-3 py-1 rounded-full text-sm font-semibold"
            style={{
              backgroundColor: `${accentColor}20`,
              color: accentColor
            }}
          >
            {submittedCount}/{totalParticipants}
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ backgroundColor: AH_COLORS.background.tertiary }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: accentColor }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Responses List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {submittedCount === 0 ? (
          <div className="text-center py-12">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-5xl mb-3"
            >
              ⏳
            </motion.div>
            <p
              className="text-sm"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              Waiting for responses...
            </p>
          </div>
        ) : !shouldShowContent ? (
          <div className="text-center py-12">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-5xl mb-3"
            >
              🔒
            </motion.div>
            <p
              className="text-sm font-semibold mb-2"
              style={{ color: AH_COLORS.foreground.primary }}
            >
              Responses are anonymous
            </p>
            <p
              className="text-xs"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              Waiting for everyone to submit before revealing
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {responses.map((response, index) => (
              <motion.div
                key={response.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 rounded-xl"
                style={{
                  background: 'rgba(255,255,255,0.8)',
                  border: `1px solid ${accentColor}30`,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div
                  className="text-xs font-semibold mb-2 flex items-center gap-2"
                  style={{ color: accentColor }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  {response.participantName}
                </div>
                {renderResponse(response)}
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Footer Stats */}
      {submittedCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 pt-4 border-t"
          style={{ borderColor: AH_COLORS.border.default }}
        >
          <div className="flex items-center justify-between text-xs">
            <span style={{ color: AH_COLORS.foreground.secondary }}>
              Latest: {new Date(responses[responses.length - 1]?.timestamp).toLocaleTimeString()}
            </span>
            <span
              className="font-semibold"
              style={{ color: accentColor }}
            >
              {submittedCount === totalParticipants ? '✓ Everyone submitted!' : 'Live updates'}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
