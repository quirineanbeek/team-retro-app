'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AH_COLORS } from '@/config/brand';

interface Step {
  number: number;
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface StepIndicatorProps {
  steps: Step[];
  accentColor: string;
}

export default function StepIndicator({ steps, accentColor }: StepIndicatorProps) {
  return (
    <div className="bg-white/90 backdrop-blur-md shadow-sm rounded-xl mb-6">
      <div className="flex items-center justify-center gap-2 py-4 px-4">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div
                className="px-6 py-3 rounded-full font-semibold text-sm transition-all flex items-center gap-2"
                style={{
                  background: step.status === 'current'
                    ? accentColor
                    : step.status === 'completed'
                      ? AH_COLORS.feedback.success.default
                      : 'rgba(255,255,255,0.6)',
                  color: step.status === 'upcoming'
                    ? AH_COLORS.foreground.secondary
                    : AH_COLORS.foreground.inverse,
                  backdropFilter: 'blur(10px)',
                  border: `2px solid ${step.status === 'current' ? accentColor : step.status === 'completed' ? AH_COLORS.feedback.success.default : 'rgba(255,255,255,0.3)'}`,
                  boxShadow: step.status === 'current'
                    ? `0 4px 20px ${accentColor}40`
                    : step.status === 'completed'
                      ? '0 2px 10px rgba(0,0,0,0.1)'
                      : 'none'
                }}
              >
              {step.status === 'completed' ? (
                <span className="text-lg">✓</span>
              ) : (
                <span className="font-bold">Step {step.number}</span>
              )}
              <span>{step.label}</span>
            </div>

            {step.status === 'current' && (
              <motion.div
                className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
              </motion.div>
            )}
          </motion.div>

          {index < steps.length - 1 && (
            <div
              className="w-8 h-0.5"
              style={{
                background: step.status === 'completed'
                  ? AH_COLORS.feedback.success.default
                  : 'rgba(255,255,255,0.3)'
              }}
            />
          )}
        </React.Fragment>
        ))}
      </div>
    </div>
  );
}
