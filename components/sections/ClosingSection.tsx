'use client';

import React, { useState } from 'react';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Download, Check, Utensils, ShoppingCart, Building2, Beer, MapPin, Clock, ChevronRight } from 'lucide-react';
import ResponsesPanel from '@/components/ResponsesPanel';
import NavigationButtons from '@/components/NavigationButtons';

interface ClosingResponse {
  id: string;
  participantId: string;
  participantName: string;
  reflection: string;
  timestamp: string;
}

interface ClosingSectionProps {
  responses: ClosingResponse[];
  currentUserId: string;
  currentUserName: string;
  onSubmit: (reflection: string) => void;
  onExport?: () => void;
  facilitatorMode?: boolean;
}

export default function ClosingSection({
  responses,
  currentUserId,
  currentUserName,
  onSubmit,
  onExport,
  facilitatorMode = false
}: ClosingSectionProps) {
  const [reflection, setReflection] = useState('');
  const [showAgenda, setShowAgenda] = useState(false);
  const hasSubmitted = responses.some(r => r.participantId === currentUserId);
  const allSubmitted = responses.length >= 7;

  const handleSubmit = () => {
    if (reflection.trim()) {
      onSubmit(reflection);
      setReflection('');
    }
  };

  const agenda = [
    {
      icon: Utensils,
      title: 'Lunch Time',
      time: '12:30 - 13:30',
      description: 'Recharge with a delicious meal!',
      color: AH_COLORS.feedback.success.default,
      bgColor: AH_COLORS.feedback.success.subtle,
    },
    {
      icon: ShoppingCart,
      title: 'Store Visit',
      time: '14:00 - 15:30',
      location: 'Rotterdam Centraal Area',
      description: 'Explore the innovative store concepts and retail experiences in the heart of Rotterdam!',
      color: AH_COLORS.action.primary,
      bgColor: 'rgba(0, 173, 230, 0.1)',
      address: 'Stationsplein 45, 3013 AK Rotterdam'
    },
    {
      icon: Beer,
      title: 'Drinks at Biergarten Rotterdam',
      time: '16:00',
      location: 'Rotterdam',
      description: 'End the day with drinks in the vibrant Biergarten! Relax, unwind, and celebrate together. 🍻',
      color: '#FFB800',
      bgColor: 'rgba(255, 184, 0, 0.1)',
      address: 'Biergarten Rotterdam',
      mapLink: 'https://maps.app.goo.gl/kyhXzwqbRsvdGvSJ8'
    }
  ];

  // Show agenda when everyone has submitted
  if (showAgenda || (facilitatorMode && allSubmitted)) {
    return (
      <div className="min-h-screen p-6" style={{ marginTop: '200px' }}>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-12"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-5xl font-bold mb-4" style={{ color: AH_COLORS.action.primary }}>
              Great Work, Team!
            </h1>
            <p className="text-2xl font-semibold mb-2" style={{ color: AH_COLORS.foreground.primary }}>
              But wait... the adventure continues!
            </p>
            <p className="text-lg" style={{ color: AH_COLORS.foreground.secondary }}>
              Here's what's coming up next
            </p>
          </motion.div>

          {/* Agenda Timeline */}
          <div className="space-y-6">
            {agenda.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  className="relative"
                >
                  <div
                    className="p-6 rounded-2xl relative overflow-hidden"
                    style={{
                      background: 'white',
                      border: `3px solid ${item.color}`,
                      boxShadow: `0 8px 24px ${item.color}30`
                    }}
                  >
                    {/* Background Pattern */}
                    <div
                      className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                      style={{
                        background: item.color,
                        transform: 'translate(25%, -25%)'
                      }}
                    />

                    <div className="flex items-start gap-6 relative z-10">
                      {/* Icon */}
                      <div
                        className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: item.bgColor }}
                      >
                        <Icon className="w-8 h-8" style={{ color: item.color }} />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-2xl font-bold" style={{ color: item.color }}>
                            {item.title}
                          </h3>
                          <div
                            className="px-4 py-2 rounded-lg font-bold"
                            style={{
                              background: item.bgColor,
                              color: item.color
                            }}
                          >
                            <Clock className="w-4 h-4 inline mr-2" />
                            {item.time}
                          </div>
                        </div>

                        <p className="text-lg mb-3" style={{ color: AH_COLORS.foreground.primary }}>
                          {item.description}
                        </p>

                        {item.location && (
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4" style={{ color: item.color }} />
                            <span className="font-semibold" style={{ color: AH_COLORS.foreground.secondary }}>
                              {item.location}
                            </span>
                          </div>
                        )}

                        {item.address && (
                          item.mapLink ? (
                            <a
                              href={item.mapLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm px-3 py-1.5 rounded-lg inline-block hover:scale-105 transition-transform cursor-pointer"
                              style={{
                                background: item.bgColor,
                                color: AH_COLORS.foreground.secondary,
                                textDecoration: 'none'
                              }}
                            >
                              📍 {item.address} 🗺️
                            </a>
                          ) : (
                            <div
                              className="text-sm px-3 py-1.5 rounded-lg inline-block"
                              style={{
                                background: item.bgColor,
                                color: AH_COLORS.foreground.secondary
                              }}
                            >
                              📍 {item.address}
                            </div>
                          )
                        )}
                      </div>

                      {/* Arrow */}
                      <ChevronRight
                        className="w-8 h-8 flex-shrink-0 mt-2"
                        style={{ color: item.color, opacity: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Connecting Line */}
                  {index < agenda.length - 1 && (
                    <div
                      className="w-1 h-6 mx-auto my-2"
                      style={{
                        background: `linear-gradient(to bottom, ${item.color}, ${agenda[index + 1].color})`,
                        opacity: 0.3
                      }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: agenda.length * 0.15 + 0.2 }}
            className="mt-12 text-center"
          >
            <div
              className="p-8 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${AH_COLORS.action.primary}20, ${AH_COLORS.feedback.success.subtle})`,
                border: `2px solid ${AH_COLORS.action.primary}`
              }}
            >
              <p className="text-2xl font-bold mb-2" style={{ color: AH_COLORS.action.primary }}>
                Let's make it a day to remember! 🚀
              </p>
              <p className="text-lg" style={{ color: AH_COLORS.foreground.secondary }}>
                See you at lunch!
              </p>
            </div>
          </motion.div>

          {/* Export Button for Facilitator */}
          {facilitatorMode && onExport && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: agenda.length * 0.15 + 0.4 }}
              onClick={onExport}
              className="w-full mt-6 flex items-center justify-center gap-3 py-4 rounded-xl font-bold"
              style={{
                backgroundColor: AH_COLORS.feedback.success.default,
                color: 'white',
                boxShadow: `0 4px 20px ${AH_COLORS.feedback.success.default}40`
              }}
            >
              <Download className="w-5 h-5" />
              <span>Export Session Summary</span>
            </motion.button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-3 gap-6">
          {/* Left: Content (2 columns) */}
          <div className="col-span-2">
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
                  <Sparkles className="w-6 h-6" style={{ color: AH_COLORS.action.primary }} />
                </div>
                <h2
                  className="text-3xl font-bold"
                  style={{ color: AH_COLORS.foreground.primary }}
                >
                  Closing Reflection
                </h2>
              </div>
              <p
                className="text-lg"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                Close with reflection. Look back at the session and capture final thoughts.
              </p>
            </motion.div>

            {/* Reflection Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-xl mb-6"
              style={{ ...GLASS_STYLES.cardDark }}
            >
              <h3
                className="text-2xl font-bold mb-6"
                style={{ color: AH_COLORS.action.primary }}
              >
                What will you take away from this session?
              </h3>

              {!hasSubmitted ? (
                <div className="space-y-4">
                  <textarea
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="Share your key takeaway, an insight, or how you're feeling about what we decided..."
                    rows={6}
                    className="w-full p-4 rounded-xl resize-none"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.9)',
                      color: AH_COLORS.foreground.primary,
                      border: `2px solid ${AH_COLORS.border.default}`
                    }}
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={!reflection.trim()}
                    className="w-full py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: AH_COLORS.action.primary,
                      color: 'white'
                    }}
                  >
                    Submit Reflection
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
                    Thank you for participating!
                  </div>
                </div>
              )}
            </motion.div>

            {/* Show Agenda Button (Facilitator) - Shows immediately */}
            {facilitatorMode && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setShowAgenda(true)}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold mb-4"
                style={{
                  backgroundColor: allSubmitted ? AH_COLORS.action.primary : AH_COLORS.foreground.secondary,
                  color: 'white',
                  boxShadow: `0 4px 20px ${allSubmitted ? AH_COLORS.action.primary : AH_COLORS.foreground.secondary}40`,
                  opacity: allSubmitted ? 1 : 0.8
                }}
              >
                <Sparkles className="w-5 h-5" />
                <span>{allSubmitted ? 'Reveal What\'s Next! 🎉' : 'Preview What\'s Next 👀'}</span>
              </motion.button>
            )}

            {/* Export Summary (Facilitator) */}
            {facilitatorMode && onExport && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={onExport}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold"
                style={{
                  backgroundColor: AH_COLORS.feedback.success.default,
                  color: 'white',
                  boxShadow: `0 4px 20px ${AH_COLORS.feedback.success.default}40`
                }}
              >
                <Download className="w-5 h-5" />
                <span>Export Session Summary</span>
              </motion.button>
            )}
          </div>

          {/* Right: Responses Panel (1 column) */}
          <div className="col-span-1">
            <ResponsesPanel
              title="Final Reflections"
              responses={responses.map(r => ({
                id: r.id,
                participantName: r.participantName,
                content: r,
                timestamp: r.timestamp
              }))}
              totalParticipants={7}
              accentColor={AH_COLORS.action.primary}
              renderResponse={(res) => (
                <p className="text-sm" style={{ color: AH_COLORS.foreground.primary }}>
                  {res.content.reflection}
                </p>
              )}
            />
          </div>
        </div>

        {/* Navigation Buttons */}
        <NavigationButtons
          showBack={false}
          showNext={facilitatorMode}
          onNext={() => setShowAgenda(true)}
          nextLabel="See What's Next! 🎉"
        />
      </div>
    </div>
  );
}
