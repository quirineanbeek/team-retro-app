'use client';

import React from 'react';
import { AH_COLORS } from '@/config/brand';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  showBack?: boolean;
  showNext?: boolean;
  nextLabel?: string;
  backLabel?: string;
  variant?: 'default' | 'white'; // white variant for blue backgrounds
}

export default function NavigationButtons({
  onBack,
  onNext,
  showBack = true,
  showNext = true,
  nextLabel = 'Next Section',
  backLabel = 'Previous Section',
  variant = 'default'
}: NavigationButtonsProps) {
  const buttonStyle = variant === 'white'
    ? {
        background: 'white',
        color: AH_COLORS.action.primary,
        border: `3px solid ${AH_COLORS.action.primary}`
      }
    : {
        background: AH_COLORS.action.primary,
        color: 'white'
      };

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-between items-center px-8 pointer-events-none">
      {showBack && onBack ? (
        <button
          onClick={onBack}
          className="pointer-events-auto flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-transform hover:scale-105"
          style={buttonStyle}
        >
          <ChevronLeft className="w-6 h-6" />
          {backLabel}
        </button>
      ) : (
        <div />
      )}

      {showNext && onNext ? (
        <button
          onClick={onNext}
          className="pointer-events-auto flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-transform hover:scale-105"
          style={buttonStyle}
        >
          {nextLabel}
          <ChevronRight className="w-6 h-6" />
        </button>
      ) : (
        <div />
      )}
    </div>
  );
}
