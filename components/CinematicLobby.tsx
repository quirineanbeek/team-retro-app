'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { AH_COLORS } from '@/config/brand';
import { Participant } from '@/types/retro';
import { Sparkles, ArrowRight, Users, Camera } from 'lucide-react';

interface CinematicLobbyProps {
  participants: Participant[];
  onJoin: (name: string, icebreaker: string, photo?: string) => void;
  onStart: () => void;
  isFacilitator: boolean;
}

const EMOJI_GRID = [
  '😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊',
  '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘',
  '🚀', '💡', '⚡', '🔥', '✨', '🎯', '🎨', '🎭',
  '🎪', '🎬', '🎮', '🎲', '💼', '📱', '💻', '⌚',
  '📷', '📚', '📖', '✏️', '🖊️', '💎', '🌟', '⭐'
];

const easing = [0.6, 0.05, 0.01, 0.9];

export default function CinematicLobby({
  participants,
  onJoin,
  onStart,
  isFacilitator
}: CinematicLobbyProps) {
  const [step, setStep] = useState<'hero' | 'name' | 'emoji' | 'reason' | 'lobby'>('hero');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState<string>('');
  const [selectedEmoji, setSelectedEmoji] = useState('');
  const [reason, setReason] = useState('');

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // HERO LANDING
  if (step === 'hero') {
    return (
      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 opacity-40">
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 20% 50%, rgba(0,173,230,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(22,192,82,0.15) 0%, transparent 50%)',
              animation: 'pulse 8s ease-in-out infinite'
            }}
          />
        </div>

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")'
          }}
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: easing }}
          className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4"
        >
          <motion.div
            style={{ y: y1, opacity }}
            className="text-center max-w-4xl"
          >
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: easing }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 backdrop-blur-xl"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-gray-300">Finding Our North Star</span>
            </motion.div>

            {/* Main title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: easing }}
              className="text-7xl md:text-8xl font-bold mb-6 tracking-tight"
              style={{
                background: 'linear-gradient(to bottom, #ffffff 30%, #666666 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.1
              }}
            >
              Team Retro
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease: easing }}
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              A collaborative space to reflect, align, and define what matters most for our team
            </motion.p>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.6, ease: easing }}
              whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(0,173,230,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep('name')}
              className="group relative px-12 py-5 rounded-full font-semibold text-lg overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)',
                boxShadow: '0 10px 40px rgba(0,173,230,0.2)'
              }}
            >
              <span className="relative z-10 flex items-center gap-3 text-white">
                Join the Experience
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #0894c4 0%, #006b9f 100%)'
                }}
              />
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            style={{ opacity }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-2">
              <div className="w-1 h-2 rounded-full bg-gray-600" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // NAME + PHOTO STEP
  if (step === 'name') {
    return (
      <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center px-4">
        <div className="absolute inset-0 opacity-20">
          <div style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,173,230,0.2) 0%, transparent 70%)' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          className="relative z-10 w-full max-w-md"
        >
          <div
            className="p-10 rounded-3xl backdrop-blur-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
            }}
          >
            <h2 className="text-4xl font-bold text-white mb-3">Welcome</h2>
            <p className="text-gray-400 mb-8">Let's start with the basics</p>

            {/* Photo Upload */}
            <div className="mb-8 text-center">
              <label className="cursor-pointer group">
                <div className="relative inline-block">
                  <div
                    className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 transition-all group-hover:scale-105"
                    style={{
                      background: photo ? 'transparent' : 'linear-gradient(135deg, rgba(0,173,230,0.2) 0%, rgba(8,148,196,0.2) 100%)',
                      border: '2px solid rgba(0,173,230,0.3)'
                    }}
                  >
                    {photo ? (
                      <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Camera className="w-12 h-12 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all group-hover:scale-110"
                    style={{
                      background: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)',
                      boxShadow: '0 4px 15px rgba(0,173,230,0.4)'
                    }}
                  >
                    <span className="text-white text-lg font-bold">+</span>
                  </div>
                </div>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                <p className="text-sm text-gray-500">Upload your photo</p>
              </label>
            </div>

            {/* Name Input */}
            <div className="space-y-2 mb-8">
              <label className="block text-sm font-medium text-gray-400">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-5 py-4 rounded-2xl text-lg bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
                onKeyDown={(e) => e.key === 'Enter' && name.trim() && setStep('emoji')}
                autoFocus
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => name.trim() && setStep('emoji')}
              disabled={!name.trim()}
              className="w-full py-4 rounded-2xl font-semibold text-lg disabled:opacity-30 transition-all"
              style={{
                background: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)',
                boxShadow: '0 10px 30px rgba(0,173,230,0.3)'
              }}
            >
              <span className="text-white">Continue</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  // EMOJI PICKER
  if (step === 'emoji') {
    return (
      <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: easing }}
          className="relative z-10 w-full max-w-2xl"
        >
          <div
            className="p-10 rounded-3xl backdrop-blur-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <h2 className="text-4xl font-bold text-white mb-3">Choose Your Emoji</h2>
            <p className="text-gray-400 mb-8">Pick one that represents you</p>

            <div className="grid grid-cols-8 gap-3 max-h-96 overflow-y-auto">
              {EMOJI_GRID.map((emoji, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02, duration: 0.3 }}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedEmoji(emoji);
                    setStep('reason');
                  }}
                  className="text-5xl p-4 rounded-2xl transition-all hover:bg-white/10"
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
      <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md"
        >
          <div
            className="p-10 rounded-3xl backdrop-blur-2xl"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)'
            }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-8xl text-center mb-6"
            >
              {selectedEmoji}
            </motion.div>

            <h2 className="text-3xl font-bold text-white mb-3 text-center">Why {selectedEmoji}?</h2>
            <p className="text-gray-400 mb-8 text-center">Tell us your story</p>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Share why this emoji resonates with you..."
              rows={4}
              className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-600 resize-none focus:outline-none focus:border-blue-500 transition-all mb-6"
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
                background: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)',
                boxShadow: '0 10px 30px rgba(0,173,230,0.3)'
              }}
            >
              <span className="text-white flex items-center justify-center gap-2">
                Join the Team
                <Users className="w-5 h-5" />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  // LOBBY
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div style={{ background: 'radial-gradient(circle at 30% 50%, rgba(0,173,230,0.15) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(22,192,82,0.15) 0%, transparent 50%)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-bold text-white mb-4">Team Assembly</h1>
          <p className="text-xl text-gray-400">Everyone's joining the experience</p>
        </motion.div>

        {/* Participants Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          <AnimatePresence>
            {participants.map((participant, index) => (
              <motion.div
                key={participant.id}
                initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: easing }}
                className="group"
              >
                <div
                  className="p-6 rounded-3xl backdrop-blur-xl transition-all hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
                  }}
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4" style={{ border: '3px solid rgba(0,173,230,0.3)' }}>
                    {participant.photo ? (
                      <img src={participant.photo} alt={participant.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl font-bold" style={{ background: 'linear-gradient(135deg, rgba(0,173,230,0.2) 0%, rgba(8,148,196,0.2) 100%)', color: '#00ade6' }}>
                        {participant.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-2xl">{participant.icebreaker?.split(' ')[0]}</span>
                    <h3 className="text-lg font-semibold text-white">{participant.name}</h3>
                  </div>

                  <p className="text-sm text-gray-500 text-center line-clamp-2">
                    {participant.icebreaker?.split(' ').slice(1).join(' ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Start Button */}
        {isFacilitator && participants.length >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 25px 50px rgba(0,173,230,0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="px-16 py-6 rounded-full font-bold text-xl"
              style={{
                background: 'linear-gradient(135deg, #00ade6 0%, #0894c4 100%)',
                boxShadow: '0 15px 40px rgba(0,173,230,0.3)'
              }}
            >
              <span className="text-white flex items-center gap-3">
                Start the Retro
                <Sparkles className="w-6 h-6" />
              </span>
            </motion.button>
          </motion.div>
        )}
      </div>

      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}
