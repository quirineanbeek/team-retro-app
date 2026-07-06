'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AH_COLORS, SECTION_THEME, GLASS_STYLES } from '@/config/brand';
import { Participant } from '@/types/retro';

interface ShoppingCartLobbyProps {
  participants: Participant[];
  onJoin: (name: string, icebreaker: string, photo?: string) => void;
  onStart: () => void;
  isFacilitator: boolean;
}

const GROCERY_ITEMS = [
  { emoji: '🥖', name: 'Baguette' },
  { emoji: '🧀', name: 'Cheese' },
  { emoji: '🥛', name: 'Milk' },
  { emoji: '☕', name: 'Coffee' },
  { emoji: '🍫', name: 'Chocolate' },
  { emoji: '🥕', name: 'Carrots' },
  { emoji: '🍎', name: 'Apple' },
  { emoji: '🥑', name: 'Avocado' },
  { emoji: '🍞', name: 'Bread' },
  { emoji: '🧈', name: 'Butter' },
  { emoji: '🥐', name: 'Croissant' },
  { emoji: '🍊', name: 'Orange' },
  { emoji: '🍌', name: 'Banana' },
  { emoji: '🥒', name: 'Cucumber' },
  { emoji: '🍅', name: 'Tomato' }
];

const EMOJI_GRID = [
  '😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊',
  '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘',
  '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪',
  '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒',
  '🚀', '💡', '⚡', '🔥', '✨', '🎯', '🎨', '🎭',
  '🎪', '🎬', '🎮', '🎲', '🎰', '🧩', '🎼', '🎵',
  '🎸', '🎹', '🎺', '🎻', '🥁', '📱', '💻', '⌚',
  '📷', '📚', '📖', '✏️', '🖊️', '🖍️', '📝', '💼'
];

export default function ShoppingCartLobby({
  participants,
  onJoin,
  onStart,
  isFacilitator
}: ShoppingCartLobbyProps) {
  const [step, setStep] = useState<'name' | 'emoji' | 'reason' | 'lobby'>('name');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<string>('');
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [reason, setReason] = useState('');

  const handleNameSubmit = () => {
    if (name.trim()) {
      setStep('emoji');
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setSelectedEmoji(emoji);
    setStep('reason');
  };

  const handleReasonSubmit = () => {
    if (reason.trim()) {
      onJoin(name, `${selectedEmoji} ${reason}`, photo);
      setStep('lobby');
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getRandomGrocery = (index: number) => {
    return GROCERY_ITEMS[index % GROCERY_ITEMS.length];
  };

  if (step === 'name') {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
        style={{ background: theme.gradient }}
      >
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-20 -left-20 w-96 h-96 rounded-full"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full p-8 rounded-2xl relative z-10"
          style={{
            ...GLASS_STYLES.cardDark,
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
          }}
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="text-7xl mb-4"
            >
              🛒
            </motion.div>
            <h1
              className="text-4xl font-bold mb-2"
              style={{ color: theme.accent }}
            >
              Team Retro
            </h1>
            <p className="text-lg" style={{ color: AH_COLORS.foreground.secondary }}>
              Finding Our North Star
            </p>
          </div>

          <div className="space-y-4">
            {/* Photo Upload */}
            <div className="text-center">
              <label className="cursor-pointer">
                <div className="relative inline-block">
                  <div
                    className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-3 border-4 border-white shadow-lg"
                    style={{ backgroundColor: theme.accent }}
                  >
                    {photo ? (
                      <img
                        src={photo}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">
                        📷
                      </div>
                    )}
                  </div>
                  <div
                    className="absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
                    style={{
                      backgroundColor: AH_COLORS.action.primary,
                      color: AH_COLORS.foreground.inverse
                    }}
                  >
                    +
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <p className="text-sm" style={{ color: AH_COLORS.foreground.secondary }}>
                  Click to upload photo
                </p>
              </label>
            </div>

            <div>
              <label
                className="block text-sm font-semibold mb-2"
                style={{ color: AH_COLORS.foreground.primary }}
              >
                What's your name?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full p-4 rounded-xl text-lg transition-all focus:ring-2"
                style={{
                  background: 'rgba(255,255,255,0.9)',
                  color: AH_COLORS.foreground.primary,
                  border: '2px solid rgba(255,255,255,0.3)',
                  outline: 'none'
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
                autoFocus
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNameSubmit}
              disabled={!name.trim()}
              className="w-full py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
                color: theme.accent,
                border: 'none',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              Continue →
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (step === 'emoji') {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
        style={{ background: theme.gradient }}
      >
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl w-full p-8 rounded-2xl relative z-10"
          style={{
            ...GLASS_STYLES.cardDark,
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
          }}
        >
          <div className="text-center mb-6">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
              className="text-6xl mb-4"
            >
              🎮
            </motion.div>
            <h2
              className="text-3xl font-bold mb-2"
              style={{ color: theme.accent }}
            >
              Pick Your Emoji!
            </h2>
            <p className="text-lg" style={{ color: AH_COLORS.foreground.secondary }}>
              Choose your favorite emoji
            </p>
          </div>

          <div className="grid grid-cols-8 gap-2 max-h-[400px] overflow-y-auto p-2">
            {EMOJI_GRID.map((emoji, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleEmojiSelect(emoji)}
                className="text-4xl p-3 rounded-xl transition-all"
                style={{
                  background: 'rgba(255,255,255,0.6)',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                {emoji}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  if (step === 'reason') {
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
        style={{ background: theme.gradient }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full p-8 rounded-2xl relative z-10"
          style={{
            ...GLASS_STYLES.cardDark,
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
          }}
        >
          <div className="text-center mb-6">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-7xl mb-4"
            >
              {selectedEmoji}
            </motion.div>
            <h2
              className="text-2xl font-bold mb-2"
              style={{ color: theme.accent }}
            >
              Why {selectedEmoji}?
            </h2>
            <p className="text-lg" style={{ color: AH_COLORS.foreground.secondary }}>
              Tell us why this emoji represents you
            </p>
          </div>

          <div className="space-y-4">
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="E.g., because it represents ambition..."
              rows={4}
              className="w-full p-4 rounded-xl text-base resize-none transition-all focus:ring-2"
              style={{
                background: 'rgba(255,255,255,0.9)',
                color: AH_COLORS.foreground.primary,
                border: '2px solid rgba(255,255,255,0.3)',
                outline: 'none'
              }}
              autoFocus
            />

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(0,0,0,0.2)' }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReasonSubmit}
              disabled={!reason.trim()}
              className="w-full py-4 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
                color: theme.accent,
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              Join the Team! 🛒
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Lobby
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: theme.gradient }}
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              delay: i * 2
            }}
            className="absolute w-64 h-64 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.1)',
              left: `${i * 30}%`,
              top: `${i * 25}%`
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1
            className="text-5xl font-bold mb-2 text-white drop-shadow-lg"
          >
            🛒 Team Retro Lobby
          </h1>
          <p className="text-xl text-white/90">
            Everyone's joining the cart!
          </p>
        </motion.div>

        {/* Shopping Cart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 rounded-2xl mb-8"
          style={{
            ...GLASS_STYLES.cardDark,
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* Cart Visual */}
          <div className="mb-6 text-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-9xl inline-block drop-shadow-2xl"
            >
              🛒
            </motion.div>
          </div>

          {/* Participants */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <AnimatePresence>
              {participants.map((participant, index) => {
                const grocery = getRandomGrocery(index);
                return (
                  <motion.div
                    key={participant.id}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20, delay: index * 0.1 }}
                    className="p-4 rounded-xl text-center"
                    style={{
                      ...GLASS_STYLES.subtle,
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                    }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-6xl mb-2 drop-shadow-lg"
                    >
                      {grocery.emoji}
                    </motion.div>
                    <div
                      className="font-bold text-sm mb-1"
                      style={{ color: theme.accent }}
                    >
                      {participant.name}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: AH_COLORS.foreground.secondary }}
                    >
                      {grocery.name}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Counter */}
          <div className="mt-6 text-center">
            <div
              className="inline-block px-8 py-4 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.9)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}
            >
              <span
                className="text-3xl font-bold"
                style={{ color: theme.accent }}
              >
                {participants.length}
              </span>
              <span
                className="ml-2 text-lg"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                {participants.length === 1 ? 'person' : 'people'} in the cart
              </span>
            </div>
          </div>
        </motion.div>

        {/* Icebreakers */}
        {participants.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl mb-8"
            style={{
              ...GLASS_STYLES.cardDark,
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
            }}
          >
            <h3
              className="font-bold text-xl mb-4"
              style={{ color: AH_COLORS.foreground.primary }}
            >
              🎮 Why We Chose Our Emojis
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {participants.map((p, index) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(255,255,255,0.3)'
                  }}
                >
                  <div
                    className="font-semibold text-sm mb-1"
                    style={{ color: theme.accent }}
                  >
                    {p.name}
                  </div>
                  <p className="text-sm" style={{ color: AH_COLORS.foreground.primary }}>
                    {p.icebreaker || 'Joining...'}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Start Button */}
        {isFacilitator && participants.length >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="px-16 py-5 rounded-2xl font-bold text-2xl"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
                color: theme.accent,
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
              }}
            >
              Start Retro! 🚀
            </motion.button>
            <p
              className="mt-4 text-white/80 text-sm"
            >
              Ready when you are!
            </p>
          </motion.div>
        )}

        {!isFacilitator && (
          <div className="text-center">
            <p className="text-xl text-white/80">
              Waiting for facilitator to start...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
