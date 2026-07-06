'use client';

import React, { useState } from 'react';
import { OpeningResponse } from '@/types/retro';
import { AH_COLORS, AH_ELEVATION, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import ResponsesPanel from '@/components/ResponsesPanel';

interface OpeningSectionProps {
  responses: OpeningResponse[];
  currentUserId: string;
  currentUserName: string;
  onSubmit: (response: string) => void;
  onContinue?: () => void;
  facilitatorMode?: boolean;
}

export default function OpeningSection({
  responses,
  currentUserId,
  currentUserName,
  onSubmit,
  onContinue,
  facilitatorMode = false
}: OpeningSectionProps) {
  const [response, setResponse] = useState('');
  const hasSubmitted = responses.some(r => r.participantId === currentUserId);
  const submissionCount = responses.length;

  const handleSubmit = () => {
    if (response.trim()) {
      onSubmit(response);
      setResponse('');
    }
  };

  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      {/* Main Content - Split Layout */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-2 gap-6">
          {/* Left: Input (1 column) */}
          <div className="col-span-1">
            <div className="p-8 rounded-xl" style={{ ...GLASS_STYLES.cardDark }}>
              {/* Title */}
              <div className="mb-8">
                <h2
                  className="text-3xl font-bold mb-4"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  👋 Welcome to the Retro
                </h2>
                <p
                  className="text-lg mb-4"
                  style={{ color: AH_COLORS.foreground.secondary }}
                >
                  We have been a team for around one and a half years. We have team meetings and team days,
                  and we have made action points before. Some things worked, some things did not really stick.
                </p>
                <p
                  className="text-lg font-medium"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  Today is not about blame. It is about being honest about what this team is for,
                  where collaboration between price and promo actually adds value, and what rhythm we want going forward.
                </p>
              </div>

              {/* Ground Rules */}
              <div
                className="p-6 rounded-xl mb-8"
                style={{
                  backgroundColor: AH_COLORS.feedback.info.subtle,
                  border: `1px solid ${AH_COLORS.border.default}`
                }}
              >
                <h3
                  className="font-semibold mb-3 text-lg"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  Ground Rules
                </h3>
                <ul className="space-y-2" style={{ color: AH_COLORS.foreground.secondary }}>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Be honest, but constructive</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Talk about patterns, not people</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Do not create commitments just because they sound good</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>If we commit to something, we make it concrete today</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>It is allowed to conclude that some things should stop</span>
                  </li>
                </ul>
              </div>

              {/* Question */}
              <div>
                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ color: AH_COLORS.action.primary }}
                >
                  What would make this morning useful for you?
                </h3>

                {!hasSubmitted ? (
                  <div className="space-y-4">
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      placeholder="Share your thoughts..."
                      rows={4}
                      className="w-full p-4 rounded-xl resize-none"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        color: AH_COLORS.foreground.primary,
                        border: `2px solid ${AH_COLORS.border.default}`
                      }}
                    />
                    <button
                      onClick={handleSubmit}
                      disabled={!response.trim()}
                      className="w-full py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        backgroundColor: AH_COLORS.action.primary,
                        color: 'white'
                      }}
                    >
                      Submit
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
                    <div className="text-4xl mb-2">✓</div>
                    <div
                      className="font-semibold text-lg"
                      style={{ color: AH_COLORS.feedback.success.strong }}
                    >
                      Thank you for your response!
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Responses Panel (1 column) */}
          <div className="col-span-1">
            <ResponsesPanel
              title="Team Responses"
              responses={responses.map(r => ({
                id: r.id,
                participantName: r.participantName,
                content: r,
                timestamp: r.timestamp
              }))}
              totalParticipants={7}
              accentColor={AH_COLORS.action.primary}
              anonymous={true}
              renderResponse={(res) => (
                <p className="text-sm" style={{ color: AH_COLORS.foreground.primary }}>
                  {res.content.response}
                </p>
              )}
            />

            {/* Continue Button (Facilitator) */}
            {facilitatorMode && submissionCount === 7 && onContinue && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={onContinue}
                className="w-full mt-4 py-4 rounded-xl font-bold"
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
      </div>
    </div>
  );
}
