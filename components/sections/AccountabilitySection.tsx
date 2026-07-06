'use client';

import React, { useState } from 'react';
import { Commitment } from '@/types/retro';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion } from 'framer-motion';
import { Shield, Calendar, AlertTriangle, CheckCircle } from 'lucide-react';

interface AccountabilitySectionProps {
  commitments: Commitment[];
  checkInDate: string | null;
  onSetCheckInDate: (date: string) => void;
  onContinue?: () => void;
  facilitatorMode?: boolean;
}

export default function AccountabilitySection({
  commitments,
  checkInDate,
  onSetCheckInDate,
  onContinue,
  facilitatorMode = false
}: AccountabilitySectionProps) {
  const [selectedDate, setSelectedDate] = useState(checkInDate || '');

  const handleSetDate = () => {
    if (selectedDate) {
      onSetCheckInDate(selectedDate);
    }
  };

  // Get commitments with low confidence (avg < 3)
  const atRiskCommitments = commitments.filter(c => {
    if (c.confidenceRatings.length === 0) return false;
    const avg = c.confidenceRatings.reduce((sum, r) => sum + r.rating, 0) / c.confidenceRatings.length;
    return avg < 3;
  });

  const sortedCommitments = [...commitments].sort((a, b) => {
    const dateA = new Date(a.deadline || '9999-12-31');
    const dateB = new Date(b.deadline || '9999-12-31');
    return dateA.getTime() - dateB.getTime();
  });

  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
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
                <Shield className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
              </div>
              <h2
                className="text-3xl font-bold"
                style={{ color: AH_COLORS.foreground.primary }}
              >
                Accountability Setup
              </h2>
            </div>
            <p
              className="text-lg"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              Set up accountability. Schedule check-ins and flag early warnings to keep commitments on track.
            </p>
          </motion.div>

          {/* Check-in Date */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-xl mb-6"
            style={{ ...GLASS_STYLES.cardDark }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Calendar className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
              <h3
                className="text-2xl font-bold"
                style={{ color: AH_COLORS.action.primary }}
              >
                Schedule Check-in Date
              </h3>
            </div>
            <p
              className="text-sm mb-6"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              When should we reconvene to review progress on these commitments?
            </p>

            {!checkInDate ? (
              <div className="flex gap-4">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="flex-1 p-4 rounded-xl text-lg"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    color: AH_COLORS.foreground.primary,
                    border: `2px solid ${AH_COLORS.border.default}`
                  }}
                />
                <button
                  onClick={handleSetDate}
                  disabled={!selectedDate}
                  className="px-8 py-4 rounded-xl font-semibold disabled:opacity-50"
                  style={{
                    backgroundColor: AH_COLORS.action.primary,
                    color: 'white'
                  }}
                >
                  Set Date
                </button>
              </div>
            ) : (
              <div
                className="p-6 rounded-xl text-center"
                style={{
                  backgroundColor: AH_COLORS.feedback.success.subtle,
                  border: `2px solid ${AH_COLORS.feedback.success.default}`
                }}
              >
                <CheckCircle
                  className="w-8 h-8 mx-auto mb-3"
                  style={{ color: AH_COLORS.feedback.success.strong }}
                />
                <div
                  className="text-xl font-bold"
                  style={{ color: AH_COLORS.feedback.success.strong }}
                >
                  Check-in scheduled for {new Date(checkInDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
              </div>
            )}
          </motion.div>

          {/* Early Warning System */}
          {atRiskCommitments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-xl mb-6"
              style={{
                backgroundColor: AH_COLORS.feedback.warning.subtle,
                border: `2px solid ${AH_COLORS.feedback.warning.default}`
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-6 h-6" style={{ color: AH_COLORS.feedback.warning.strong }} />
                <h3
                  className="text-2xl font-bold"
                  style={{ color: AH_COLORS.feedback.warning.strong }}
                >
                  Early Warning System
                </h3>
              </div>
              <p
                className="text-sm mb-6"
                style={{ color: AH_COLORS.feedback.warning.strong }}
              >
                These commitments have low confidence scores. Consider extra support or breaking them into smaller steps.
              </p>

              <div className="space-y-3">
                {atRiskCommitments.map((commitment) => {
                  const avgConfidence = commitment.confidenceRatings.reduce((sum, r) => sum + r.rating, 0) / commitment.confidenceRatings.length;
                  return (
                    <div
                      key={commitment.id}
                      className="p-4 rounded-lg"
                      style={{
                        backgroundColor: 'white',
                        border: `1px solid ${AH_COLORS.border.default}`
                      }}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span
                          className="font-bold flex-1"
                          style={{ color: AH_COLORS.foreground.primary }}
                        >
                          {commitment.text}
                        </span>
                        <span
                          className="px-3 py-1 rounded-lg text-sm font-bold ml-4"
                          style={{
                            backgroundColor: AH_COLORS.feedback.error.subtle,
                            color: AH_COLORS.feedback.error.strong
                          }}
                        >
                          {avgConfidence.toFixed(1)}/5 confidence
                        </span>
                      </div>
                      <div className="text-sm" style={{ color: AH_COLORS.foreground.secondary }}>
                        Owner: {commitment.owner} | Due: {commitment.deadline}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Commitment Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-xl"
            style={{ ...GLASS_STYLES.cardDark }}
          >
            <h3
              className="text-2xl font-bold mb-6"
              style={{ color: AH_COLORS.action.primary }}
            >
              Commitment Timeline
            </h3>

            <div className="space-y-4">
              {sortedCommitments.map((commitment, index) => {
                const avgConfidence = commitment.confidenceRatings.length > 0
                  ? commitment.confidenceRatings.reduce((sum, r) => sum + r.rating, 0) / commitment.confidenceRatings.length
                  : 0;
                const isAtRisk = avgConfidence > 0 && avgConfidence < 3;

                return (
                  <div
                    key={commitment.id}
                    className="p-6 rounded-xl"
                    style={{
                      backgroundColor: 'white',
                      border: `2px solid ${isAtRisk ? AH_COLORS.feedback.warning.default : AH_COLORS.border.default}`
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0"
                        style={{
                          backgroundColor: AH_COLORS.action.primarySubtle,
                          color: AH_COLORS.action.primary
                        }}
                      >
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div
                              className="font-bold text-lg mb-1"
                              style={{ color: AH_COLORS.foreground.primary }}
                            >
                              {commitment.text}
                            </div>
                            <div
                              className="text-sm"
                              style={{ color: AH_COLORS.foreground.secondary }}
                            >
                              Owner: {commitment.owner}
                            </div>
                          </div>
                          <div className="text-right">
                            <div
                              className="font-bold"
                              style={{ color: AH_COLORS.action.primary }}
                            >
                              {commitment.deadline}
                            </div>
                            {avgConfidence > 0 && (
                              <div
                                className="text-sm mt-1"
                                style={{
                                  color: isAtRisk ? AH_COLORS.feedback.warning.strong : AH_COLORS.feedback.success.strong
                                }}
                              >
                                {avgConfidence.toFixed(1)}/5 confidence
                              </div>
                            )}
                          </div>
                        </div>
                        {commitment.successCriteria && (
                          <div
                            className="text-sm mt-3 p-3 rounded-lg"
                            style={{
                              backgroundColor: AH_COLORS.background.secondary,
                              color: AH_COLORS.foreground.secondary
                            }}
                          >
                            Success: {commitment.successCriteria}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Continue Button */}
          {facilitatorMode && onContinue && checkInDate && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onClick={onContinue}
              className="w-full mt-6 py-4 rounded-xl font-bold"
              style={{
                backgroundColor: AH_COLORS.action.primary,
                color: 'white',
                boxShadow: `0 4px 20px ${AH_COLORS.action.primary}40`
              }}
            >
              Continue to Closing →
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
