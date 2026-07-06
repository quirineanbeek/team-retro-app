'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClusterGroup as ClusterGroupType, RetroCard } from './types';
import {
  calculateGroupHeight,
  getCardPositionInGroup,
  GROUP_HEADER_HEIGHT,
} from './utils';
import { AH_COLORS } from '@/config/brand';
import { Pencil, Trash2, Layers } from 'lucide-react';
import ClusterCard from './ClusterCard';

interface ClusterGroupProps {
  group: ClusterGroupType;
  cards: RetroCard[];
  selectedCardIds: Set<string>;
  onSelectCard: (cardId: string, multiSelect: boolean) => void;
  onDragGroupStart: (groupId: string, startX: number, startY: number) => void;
  onDragGroup: (deltaX: number, deltaY: number) => void;
  onDragGroupEnd: () => void;
  onDragCardStart: (cardId: string, startX: number, startY: number) => void;
  onDragCard: (deltaX: number, deltaY: number) => void;
  onDragCardEnd: () => void;
  onRenameGroup: (groupId: string, newName: string) => void;
  onDeleteGroup: (groupId: string) => void;
}

export default function ClusterGroup({
  group,
  cards,
  selectedCardIds,
  onSelectCard,
  onDragGroupStart,
  onDragGroup,
  onDragGroupEnd,
  onDragCardStart,
  onDragCard,
  onDragCardEnd,
  onRenameGroup,
  onDeleteGroup,
}: ClusterGroupProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editName, setEditName] = useState(group.name);

  const groupHeight = calculateGroupHeight(cards.length, group.width);

  const handleHeaderMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if (isEditingName) return;

    onDragGroupStart(group.id, e.clientX, e.clientY);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - e.clientX;
      const deltaY = moveEvent.clientY - e.clientY;
      onDragGroup(deltaX, deltaY);
    };

    const handleMouseUp = () => {
      onDragGroupEnd();
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleSaveName = () => {
    if (editName.trim()) {
      onRenameGroup(group.id, editName.trim());
    }
    setIsEditingName(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveName();
    } else if (e.key === 'Escape') {
      setEditName(group.name);
      setIsEditingName(false);
    }
  };

  return (
    <motion.div
      initial={false}
      animate={{
        x: group.x,
        y: group.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25,
      }}
      className="absolute"
      style={{
        width: group.width,
        height: groupHeight,
        zIndex: 5,
      }}
    >
      {/* Group container */}
      <div
        className="relative w-full h-full rounded-xl shadow-lg"
        style={{
          background: `${group.color}80`,
          border: `3px solid ${group.color}`,
        }}
      >
        {/* Group header */}
        <div
          className="cursor-move select-none rounded-t-xl flex items-center justify-between px-4"
          style={{
            height: GROUP_HEADER_HEIGHT,
            background: group.color,
            borderBottom: `2px solid ${group.color}E0`,
          }}
          onMouseDown={handleHeaderMouseDown}
        >
          <div className="flex items-center gap-3 flex-1">
            <Layers className="w-5 h-5" style={{ color: AH_COLORS.foreground.primary }} />

            {isEditingName ? (
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={handleSaveName}
                onKeyDown={handleKeyPress}
                autoFocus
                className="flex-1 px-3 py-1 rounded-lg font-bold"
                style={{
                  background: 'white',
                  color: AH_COLORS.foreground.primary,
                  border: `2px solid ${AH_COLORS.action.primary}`,
                }}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <h3
                className="font-bold text-lg flex-1"
                style={{ color: AH_COLORS.foreground.primary }}
              >
                {group.name || 'Unnamed Group'}
              </h3>
            )}

            <div
              className="px-2 py-1 rounded-lg text-sm font-semibold"
              style={{
                background: 'rgba(0,0,0,0.1)',
                color: AH_COLORS.foreground.primary,
              }}
            >
              {cards.length} {cards.length === 1 ? 'item' : 'items'}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditName(group.name);
                setIsEditingName(true);
              }}
              className="p-2 rounded-lg hover:bg-white/30 transition-colors"
              title="Rename group"
            >
              <Pencil className="w-4 h-4" style={{ color: AH_COLORS.foreground.primary }} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Delete group "${group.name}"? Cards will be ungrouped.`)) {
                  onDeleteGroup(group.id);
                }
              }}
              className="p-2 rounded-lg hover:bg-red-500/30 transition-colors"
              title="Delete group"
            >
              <Trash2 className="w-4 h-4" style={{ color: AH_COLORS.feedback.error.default }} />
            </button>
          </div>
        </div>

        {/* Group content area */}
        <div className="relative" style={{ height: groupHeight - GROUP_HEADER_HEIGHT }}>
          {cards.length === 0 ? (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ color: AH_COLORS.foreground.secondary }}
            >
              <div className="text-center">
                <Layers className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm font-medium opacity-60">
                  Drag cards here to group them
                </p>
              </div>
            </div>
          ) : (
            cards.map((card, index) => {
              const cardPos = getCardPositionInGroup(index, group.width);
              return (
                <ClusterCard
                  key={card.id}
                  card={card}
                  isSelected={selectedCardIds.has(card.id)}
                  isInGroup={true}
                  position={cardPos}
                  onSelect={onSelectCard}
                  onDragStart={onDragCardStart}
                  onDrag={onDragCard}
                  onDragEnd={onDragCardEnd}
                />
              );
            })
          )}
        </div>
      </div>
    </motion.div>
  );
}
