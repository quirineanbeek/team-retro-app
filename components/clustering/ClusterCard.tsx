'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RetroCard } from './types';
import { AH_COLORS } from '@/config/brand';
import { Check } from 'lucide-react';

interface ClusterCardProps {
  card: RetroCard;
  isSelected: boolean;
  isInGroup: boolean;
  position: { x: number; y: number };
  onSelect: (cardId: string, multiSelect: boolean) => void;
  onDragStart: (cardId: string, startX: number, startY: number) => void;
  onDrag: (deltaX: number, deltaY: number) => void;
  onDragEnd: () => void;
}

export default function ClusterCard({
  card,
  isSelected,
  isInGroup,
  position,
  onSelect,
  onDragStart,
  onDrag,
  onDragEnd,
}: ClusterCardProps) {
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left click

    // Select card if not already selected
    if (!isSelected) {
      onSelect(card.id, e.ctrlKey || e.metaKey);
    }

    // Start drag
    onDragStart(card.id, e.clientX, e.clientY);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - e.clientX;
      const deltaY = moveEvent.clientY - e.clientY;
      onDrag(deltaX, deltaY);
    };

    const handleMouseUp = () => {
      onDragEnd();
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleClick = (e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      onSelect(card.id, true);
    }
  };

  return (
    <motion.div
      initial={false}
      animate={{
        x: position.x,
        y: position.y,
        scale: isSelected ? 1.05 : 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 30,
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      className="absolute cursor-move select-none"
      style={{
        width: '200px',
        height: '120px',
        zIndex: isSelected ? 100 : 10,
      }}
    >
      <div
        className="relative w-full h-full p-4 rounded-lg shadow-md transition-all"
        style={{
          background:
            card.type === 'works'
              ? AH_COLORS.feedback.success.subtle
              : AH_COLORS.feedback.error.subtle,
          border: `3px solid ${
            isSelected
              ? AH_COLORS.action.primary
              : card.type === 'works'
              ? AH_COLORS.feedback.success.default
              : AH_COLORS.feedback.error.default
          }`,
          boxShadow: isSelected
            ? `0 8px 24px ${AH_COLORS.action.primary}40`
            : '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        {/* Selection indicator */}
        {isSelected && (
          <div
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
            style={{
              background: AH_COLORS.action.primary,
              color: 'white',
            }}
          >
            <Check className="w-4 h-4" />
          </div>
        )}

        {/* Card content */}
        <div className="flex flex-col h-full justify-between">
          <div
            className="font-medium text-sm line-clamp-3"
            style={{ color: AH_COLORS.foreground.primary }}
          >
            {card.content}
          </div>
          <div className="flex items-center justify-between mt-2">
            <div
              className="text-xs font-semibold"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              {card.participantName}
            </div>
            <div className="text-xs">
              {card.type === 'works' ? '✅' : '❌'}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
