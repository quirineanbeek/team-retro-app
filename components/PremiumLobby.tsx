'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AH_COLORS } from '@/config/brand';
import { Participant } from '@/types/retro';
import { ArrowRight, Camera, Sparkles } from 'lucide-react';

interface PremiumLobbyProps {
  participants: Participant[];
  onJoin: (name: string, icebreaker: string, photo?: string) => void;
  onStart: () => void;
  isFacilitator: boolean;
}

const EMOJI_GRID = [
  '😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊',
  '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘',
  '😎', '🤓', '🧐', '🤩', '🥳', '😏', '😶', '🤔',
  '🤗', '🤭', '🫣', '🤫', '🫡', '🤠', '😤', '😬',
  '🚀', '💡', '⚡', '🔥', '✨', '🎯', '🎨', '🎭',
  '🎪', '🎬', '🎮', '🎲', '💼', '📱', '💻', '⌚',
  '📷', '📚', '📖', '✏️', '🖊️', '💎', '🌟', '⭐',
  '🌈', '🌸', '🌺', '🌻', '🌼', '🌷', '🌹', '🏆',
  '🥇', '🥈', '🥉', '🏅', '🎖️', '⚽', '🏀', '🎾',
  '🎸', '🎹', '🎺', '🎻', '🎤', '🎧', '🎵', '🎶',
  '☕', '🍕', '🍔', '🍟', '🍿', '🧁', '🍰', '🎂',
  '🌍', '🌎', '🌏', '🗺️', '🧭', '🏔️', '⛰️', '🌋'
];

const AH_PRODUCTS = [
  'https://static.ah.nl/dam/product/AHI_43545239383632393330?revLabel=1&rendition=800x800_JPG_Q90&fileType=binary',
  'https://static.ah.nl/dam/product/AHI_43545239383434313336?revLabel=1&rendition=800x800_JPG_Q90&fileType=binary',
  'https://static.ah.nl/dam/product/AHI_43545239383633393431?revLabel=1&rendition=800x800_JPG_Q90&fileType=binary',
  'https://static.ah.nl/dam/product/AHI_43545239383634343634?revLabel=2&rendition=800x800_JPG_Q90&fileType=binary',
  'https://static.ah.nl/dam/product/AHI_43545239313337303531?revLabel=2&rendition=800x800_JPG_Q90&fileType=binary',
  'https://static.ah.nl/dam/product/AHI_43545239383434393136?revLabel=1&rendition=800x800_JPG_Q90&fileType=binary'
];

const easing = [0.6, 0.05, 0.01, 0.9];

export default function PremiumLobby({
  participants,
  onJoin,
  onStart,
  isFacilitator
}: PremiumLobbyProps) {
  const [step, setStep] = useState<'hero' | 'name' | 'emoji' | 'reason' | 'lobby'>('hero');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<string>('');
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [reason, setReason] = useState('');
  const [revealed, setRevealed] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // HERO
  if (step === 'hero') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* AH Store Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920&q=80)',
            filter: 'blur(2px)'
          }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(248,250,251,0.95) 0%, rgba(255,255,255,0.98) 50%, rgba(243,246,248,0.95) 100%)' }} />

        {/* Subtle gradient orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: AH_COLORS.action.primary }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ background: AH_COLORS.feedback.success.default }} />

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easing }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
              style={{
                backgroundColor: `${AH_COLORS.action.primary}10`,
                border: `1px solid ${AH_COLORS.action.primary}30`
              }}
            >
              <Sparkles className="w-4 h-4" style={{ color: AH_COLORS.action.primary }} />
              <span className="text-sm font-semibold" style={{ color: AH_COLORS.action.primary }}>
                Finding Our North Star
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: easing }}
              className="text-7xl md:text-8xl font-bold mb-6 tracking-tight"
              style={{
                color: AH_COLORS.foreground.primary,
                lineHeight: 1.1
              }}
            >
              Team Retro
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: easing }}
              className="text-2xl mb-12 max-w-2xl mx-auto"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              A collaborative space to reflect, align, and define what matters most
            </motion.p>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: easing }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep('name')}
              className="group px-12 py-5 rounded-full font-semibold text-lg flex items-center gap-3 mx-auto"
              style={{
                backgroundColor: AH_COLORS.action.primary,
                color: 'white',
                boxShadow: `0 10px 40px ${AH_COLORS.action.primary}40`
              }}
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    );
  }

  // NAME + PHOTO
  if (step === 'name') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: AH_COLORS.background.secondary }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easing }}
          className="w-full max-w-md"
        >
          <div
            className="p-10 rounded-3xl"
            style={{
              backgroundColor: AH_COLORS.background.primary,
              boxShadow: '0 20px 60px rgba(0,0,0,0.08)'
            }}
          >
            <h2 className="text-4xl font-bold mb-2" style={{ color: AH_COLORS.foreground.primary }}>
              Welcome
            </h2>
            <p className="mb-8" style={{ color: AH_COLORS.foreground.secondary }}>
              Let's start with the basics
            </p>

            {/* Photo */}
            <div className="mb-8 text-center">
              <label className="cursor-pointer group">
                <div className="relative inline-block">
                  <div
                    className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: photo ? 'transparent' : AH_COLORS.action.primarySubtle,
                      border: `3px solid ${AH_COLORS.action.primary}30`
                    }}
                  >
                    {photo ? (
                      <img src={photo} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Camera className="w-12 h-12" style={{ color: AH_COLORS.action.primary }} />
                      </div>
                    )}
                  </div>
                  <div
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: AH_COLORS.action.primary,
                      boxShadow: `0 4px 15px ${AH_COLORS.action.primary}40`
                    }}
                  >
                    <span className="text-white font-bold">+</span>
                  </div>
                </div>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                <p className="text-sm font-medium" style={{ color: photo ? AH_COLORS.feedback.success.default : AH_COLORS.action.primary }}>
                  {photo ? '✓ Photo uploaded' : 'Upload your photo (required)'}
                </p>
              </label>
            </div>

            {/* Name */}
            <div className="space-y-2 mb-8">
              <label className="block text-sm font-medium" style={{ color: AH_COLORS.foreground.secondary }}>
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-5 py-4 rounded-2xl text-lg"
                style={{
                  backgroundColor: AH_COLORS.background.secondary,
                  border: `2px solid ${AH_COLORS.border.default}`,
                  color: AH_COLORS.foreground.primary
                }}
                onKeyDown={(e) => e.key === 'Enter' && name.trim() && photo && setStep('emoji')}
                autoFocus
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => name.trim() && photo && setStep('emoji')}
              disabled={!name.trim() || !photo}
              className="w-full py-4 rounded-2xl font-semibold disabled:opacity-30"
              style={{
                backgroundColor: AH_COLORS.action.primary,
                color: 'white'
              }}
            >
              Continue
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  // EMOJI
  if (step === 'emoji') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden" style={{ backgroundColor: AH_COLORS.background.secondary }}>
        {/* Warm gradient background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'linear-gradient(135deg, #FFE5B4 0%, #FFD700 100%)' }} />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'linear-gradient(135deg, #FFB6C1 0%, #FFA07A 100%)' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-4xl relative z-10"
        >
          <div
            className="p-10 rounded-3xl backdrop-blur-xl"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
              border: '1px solid rgba(255,255,255,0.3)'
            }}
          >
            <h2 className="text-4xl font-bold mb-2" style={{ color: AH_COLORS.foreground.primary }}>
              Choose Your Emoji
            </h2>
            <p className="mb-8" style={{ color: AH_COLORS.foreground.secondary }}>
              Pick one that represents you today
            </p>

            <div className="grid grid-cols-8 gap-3 max-h-[500px] overflow-y-auto pr-2">
              {EMOJI_GRID.map((emoji, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.01 }}
                  whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedEmoji(emoji);
                    setStep('reason');
                  }}
                  className="text-4xl p-3 rounded-2xl transition-all"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.5)',
                    border: '1px solid rgba(0,0,0,0.05)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = AH_COLORS.action.primarySubtle;
                    e.currentTarget.style.borderColor = AH_COLORS.action.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.5)';
                    e.currentTarget.style.borderColor = 'rgba(0,0,0,0.05)';
                  }}
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // REASON
  if (step === 'reason') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: AH_COLORS.background.secondary }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div
            className="p-10 rounded-3xl"
            style={{
              backgroundColor: AH_COLORS.background.primary,
              boxShadow: '0 20px 60px rgba(0,0,0,0.08)'
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-8xl text-center mb-6"
            >
              {selectedEmoji}
            </motion.div>

            <h2 className="text-3xl font-bold mb-2 text-center" style={{ color: AH_COLORS.foreground.primary }}>
              Why {selectedEmoji}?
            </h2>
            <p className="mb-8 text-center" style={{ color: AH_COLORS.foreground.secondary }}>
              Share your story
            </p>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="E.g., because it represents ambition..."
              rows={4}
              className="w-full px-5 py-4 rounded-2xl resize-none mb-6"
              style={{
                backgroundColor: AH_COLORS.background.secondary,
                border: `2px solid ${AH_COLORS.border.default}`,
                color: AH_COLORS.foreground.primary
              }}
              autoFocus
            />

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (reason.trim()) {
                  onJoin(name, `${selectedEmoji} ${reason}`, photo);
                  setStep('lobby');
                }
              }}
              disabled={!reason.trim()}
              className="w-full py-4 rounded-2xl font-semibold disabled:opacity-30"
              style={{
                backgroundColor: AH_COLORS.action.primary,
                color: 'white'
              }}
            >
              Join the Team
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  // LOBBY
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#f0f4f8' }}>
      {/* Background with AH store entrance with fresh produce */}
      <div className="absolute inset-0 opacity-50">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1542838132-92c53300491e?w=2400&q=95)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(0.5px)'
          }}
        />
      </div>

      {/* Light overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/30 to-white/40" />

      <div className="min-h-screen relative z-10 flex items-center justify-center">
        {/* Header - Top */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-16 left-0 right-0 text-center"
        >
          <h1
            className="text-6xl font-bold mb-4 tracking-tight"
            style={{
              fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
              color: AH_COLORS.action.primary,
              textShadow: '0 2px 20px rgba(255, 255, 255, 0.9), 0 4px 8px rgba(0, 173, 230, 0.2)',
              letterSpacing: '-0.02em'
            }}
          >
            Waiting Room
          </h1>
          <p
            className="text-xl font-semibold"
            style={{
              color: AH_COLORS.foreground.primary,
              textShadow: '0 2px 10px rgba(255, 255, 255, 0.9)'
            }}
          >
            {participants.length} {participants.length === 1 ? 'person' : 'people'} ready to start
          </p>
        </motion.div>

        {/* Reveal Button - Center */}
        {participants.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: [1, 1.05, 1] }}
            transition={{
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setRevealed(!revealed)}
            className="px-12 py-6 rounded-full font-bold text-xl shadow-2xl"
            style={{
              backgroundColor: revealed ? AH_COLORS.feedback.success.default : AH_COLORS.action.primary,
              color: 'white',
              boxShadow: `0 15px 40px ${revealed ? AH_COLORS.feedback.success.default : AH_COLORS.action.primary}60`,
              border: '3px solid white'
            }}
          >
            {revealed ? '🔓 Hide Names' : '🔒 Reveal Names'}
          </motion.button>
        )}

        {/* Participant Cards bouncing within screen */}
        <div className="absolute inset-0 pointer-events-none px-8 py-24">
          <AnimatePresence>
            {participants.map((p, i) => {
              // Create unique bouncing patterns for each card that stay on screen
              const xRange = 30 + (i % 3) * 15; // Bounce range horizontally
              const yRange = 25 + (i % 4) * 10; // Bounce range vertically

              // Starting positions spread across the screen
              const startX = (i % 4) * 25; // 0%, 25%, 50%, 75%
              const startY = Math.floor(i / 4) * 30; // Rows

              return (
              <motion.div
                key={p.id}
                initial={{
                  x: `${startX}%`,
                  y: `${startY}%`,
                  opacity: 0,
                  scale: 0.8
                }}
                animate={revealed ? {
                  // When revealed, snap to grid positions
                  x: `${(i % 4) * 25}%`,
                  y: `${Math.floor(i / 4) * 35}%`,
                  opacity: 1,
                  scale: 1,
                  rotate: 0
                } : {
                  // When not revealed, bounce around
                  x: [
                    `${startX}%`,
                    `${startX + xRange}%`,
                    `${startX}%`,
                    `${Math.max(0, startX - xRange)}%`,
                    `${startX}%`
                  ],
                  y: [
                    `${startY}%`,
                    `${startY + yRange}%`,
                    `${startY}%`,
                    `${Math.max(0, startY - yRange)}%`,
                    `${startY}%`
                  ],
                  opacity: 1,
                  scale: 1,
                  rotate: [0, (i % 2 === 0 ? 5 : -5), 0, (i % 2 === 0 ? -5 : 5), 0]
                }}
                transition={revealed ? {
                  duration: 0.6,
                  ease: "easeOut"
                } : {
                  duration: 0.6,
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 },
                  x: {
                    duration: 5 + (i % 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.3
                  },
                  y: {
                    duration: 4 + (i % 4),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.2
                  },
                  rotate: {
                    duration: 6 + (i % 3),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4
                  }
                }}
                className="absolute pointer-events-auto"
              >
                <div
                  className="w-64 p-6 rounded-3xl relative overflow-hidden"
                  style={{
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                    border: '2px solid rgba(0, 173, 230, 0.2)',
                    backgroundImage: 'linear-gradient(135deg, rgba(255,229,180,0.4) 0%, rgba(255,182,193,0.4) 100%)'
                  }}
                >
                  {/* AH Product Image in card */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 opacity-30">
                    <img
                      src={AH_PRODUCTS[i % AH_PRODUCTS.length]}
                      alt="AH Product"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="relative z-10">
                    <div
                      className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4"
                      style={{ border: `3px solid ${AH_COLORS.action.primary}30` }}
                    >
                      {!revealed ? (
                        <div
                          className="w-full h-full flex items-center justify-center text-2xl font-bold"
                          style={{
                            backgroundColor: AH_COLORS.action.primarySubtle,
                            color: AH_COLORS.action.primary
                          }}
                        >
                          ?
                        </div>
                      ) : p.photo ? (
                        <img src={p.photo} className="w-full h-full object-cover" />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-2xl font-bold"
                          style={{
                            backgroundColor: AH_COLORS.action.primarySubtle,
                            color: AH_COLORS.action.primary
                          }}
                        >
                          {p.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    <div className="text-center mb-2">
                      <span className="text-3xl mb-2 block">{revealed ? p.icebreaker?.split(' ')[0] : '❓'}</span>
                      <h3 className="text-base font-bold" style={{ color: AH_COLORS.foreground.primary }}>
                        {revealed ? p.name : 'Anonymous'}
                      </h3>
                    </div>

                    <p className="text-xs text-center line-clamp-2" style={{ color: AH_COLORS.foreground.secondary }}>
                      {revealed ? p.icebreaker?.split(' ').slice(1).join(' ') : 'Hidden until revealed'}
                    </p>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Start Button - Bottom Right */}
        {isFacilitator && participants.length >= 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute bottom-8 right-8"
          >
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3"
              style={{
                backgroundColor: AH_COLORS.action.primary,
                color: 'white',
                boxShadow: `0 8px 30px ${AH_COLORS.action.primary}50`,
                border: '2px solid white'
              }}
            >
              Start the Retro
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
