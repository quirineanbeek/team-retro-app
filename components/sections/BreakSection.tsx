'use client';

import React, { useState, useEffect } from 'react';
import { AH_COLORS, GLASS_STYLES } from '@/config/brand';
import { motion } from 'framer-motion';
import { Coffee, Play, Pause, RotateCcw } from 'lucide-react';

interface BreakSectionProps {
  onContinue?: () => void;
  facilitatorMode?: boolean;
}

export default function BreakSection({
  onContinue,
  facilitatorMode = false
}: BreakSectionProps) {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isRunning || timeLeft === 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsComplete(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleReset = () => {
    setTimeLeft(600);
    setIsRunning(false);
    setIsComplete(false);
  };

  return (
    <div className="flex min-h-screen" style={{ marginTop: '200px' }}>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex justify-center mb-6">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${AH_COLORS.action.primary}20`
                }}
              >
                <Coffee className="w-10 h-10" style={{ color: AH_COLORS.action.primary }} />
              </div>
            </div>
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: AH_COLORS.foreground.primary }}
            >
              Time for a Break
            </h2>
            <p
              className="text-lg"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              Take a pause. Stretch, grab a coffee, and recharge before the second half.
            </p>
          </motion.div>

          {/* Timer Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="p-12 rounded-2xl text-center"
            style={{ ...GLASS_STYLES.cardDark }}
          >
            {/* Timer Display */}
            <div className="mb-8">
              <div
                className="text-8xl font-bold tracking-tight"
                style={{ color: AH_COLORS.action.primary }}
              >
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
              <div
                className="text-sm mt-3 font-medium"
                style={{ color: AH_COLORS.foreground.secondary }}
              >
                {isComplete ? 'Break complete!' : `${minutes} minute${minutes !== 1 ? 's' : ''} ${seconds} second${seconds !== 1 ? 's' : ''} remaining`}
              </div>
            </div>

            {/* Progress Bar */}
            <div
              className="h-2 rounded-full overflow-hidden mb-8"
              style={{ backgroundColor: AH_COLORS.background.tertiary }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: AH_COLORS.action.primary }}
                initial={{ width: '100%' }}
                animate={{ width: `${(timeLeft / 600) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Controls */}
            {facilitatorMode && (
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                  style={{
                    backgroundColor: AH_COLORS.action.primary,
                    color: 'white'
                  }}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-5 h-5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      <span>Start Timer</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                  style={{
                    backgroundColor: AH_COLORS.background.tertiary,
                    color: AH_COLORS.foreground.primary
                  }}
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </motion.div>

          {/* Continue Button */}
          {facilitatorMode && onContinue && (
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
              Continue to Next Section →
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
