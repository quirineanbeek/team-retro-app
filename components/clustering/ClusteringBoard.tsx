'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RetroCard, ClusterGroup as ClusterGroupType, DragState } from './types';
import {
  findGroupAtPosition,
  getNextGroupColor,
  autoLayoutGroups,
  MIN_GROUP_WIDTH,
  GROUP_GAP,
  calculateGroupHeight,
} from './utils';
import { AH_COLORS } from '@/config/brand';
import {
  Layers,
  Grid3x3,
  MousePointerClick,
  Trash2,
  Info,
} from 'lucide-react';
import ClusterCard from './ClusterCard';
import ClusterGroup from './ClusterGroup';

interface ClusteringBoardProps {
  cards: RetroCard[];
  initialGroups?: ClusterGroupType[];
  onSave?: (groups: ClusterGroupType[]) => void;
}

export default function ClusteringBoard({
  cards: initialCards,
  initialGroups = [],
  onSave,
}: ClusteringBoardProps) {
  const [groups, setGroups] = useState<ClusterGroupType[]>(initialGroups);
  const [selectedCardIds, setSelectedCardIds] = useState<Set<string>>(new Set());
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    itemType: null,
    itemId: null,
    startX: 0,
    startY: 0,
  });

  const canvasRef = useRef<HTMLDivElement>(null);
  const [canvasWidth, setCanvasWidth] = useState(1200);

  // Track which cards are in groups
  const cardGroupMap = new Map<string, string>();
  groups.forEach((group) => {
    group.cardIds.forEach((cardId) => {
      cardGroupMap.set(cardId, group.id);
    });
  });

  // Ungrouped cards
  const ungroupedCards = initialCards.filter((card) => !cardGroupMap.has(card.id));

  // Update canvas width on resize
  useEffect(() => {
    const updateWidth = () => {
      if (canvasRef.current) {
        setCanvasWidth(canvasRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape - clear selection
      if (e.key === 'Escape') {
        setSelectedCardIds(new Set());
      }

      // Ctrl/Cmd + A - select all ungrouped cards
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        setSelectedCardIds(new Set(ungroupedCards.map((c) => c.id)));
      }

      // Delete - remove selected cards from groups (ungroup them)
      if (e.key === 'Delete' && selectedCardIds.size > 0) {
        ungroupSelectedCards();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCardIds, ungroupedCards]);

  // Select card handler
  const handleSelectCard = useCallback(
    (cardId: string, multiSelect: boolean) => {
      setSelectedCardIds((prev) => {
        const newSet = new Set(prev);
        if (multiSelect) {
          if (newSet.has(cardId)) {
            newSet.delete(cardId);
          } else {
            newSet.add(cardId);
          }
        } else {
          newSet.clear();
          newSet.add(cardId);
        }
        return newSet;
      });
    },
    []
  );

  // Clear selection when clicking canvas
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setSelectedCardIds(new Set());
    }
  };

  // Create group from selected cards
  const createGroupFromSelected = () => {
    if (selectedCardIds.size === 0) return;

    const selectedCards = Array.from(selectedCardIds);
    const newGroup: ClusterGroupType = {
      id: `group-${Date.now()}`,
      name: `Group ${groups.length + 1}`,
      color: getNextGroupColor(groups),
      x: GROUP_GAP,
      y: GROUP_GAP,
      width: MIN_GROUP_WIDTH,
      cardIds: selectedCards,
    };

    // Remove selected cards from existing groups
    const updatedGroups = groups.map((group) => ({
      ...group,
      cardIds: group.cardIds.filter((id) => !selectedCardIds.has(id)),
    }));

    // Add new group and auto-layout
    const allGroups = [...updatedGroups, newGroup];
    const layouted = autoLayoutGroups(allGroups, canvasWidth);

    setGroups(layouted);
    setSelectedCardIds(new Set());
  };

  // Create empty group
  const createEmptyGroup = () => {
    const newGroup: ClusterGroupType = {
      id: `group-${Date.now()}`,
      name: `Group ${groups.length + 1}`,
      color: getNextGroupColor(groups),
      x: GROUP_GAP,
      y: GROUP_GAP,
      width: MIN_GROUP_WIDTH,
      cardIds: [],
    };

    const allGroups = [...groups, newGroup];
    const layouted = autoLayoutGroups(allGroups, canvasWidth);
    setGroups(layouted);
  };

  // Ungroup selected cards
  const ungroupSelectedCards = () => {
    const updatedGroups = groups.map((group) => ({
      ...group,
      cardIds: group.cardIds.filter((id) => !selectedCardIds.has(id)),
    }));

    setGroups(updatedGroups);
    setSelectedCardIds(new Set());
  };

  // Auto-layout all groups
  const handleAutoLayout = () => {
    const layouted = autoLayoutGroups(groups, canvasWidth);
    setGroups(layouted);
  };

  // Delete group
  const handleDeleteGroup = (groupId: string) => {
    setGroups((prev) => prev.filter((g) => g.id !== groupId));
  };

  // Rename group
  const handleRenameGroup = (groupId: string, newName: string) => {
    setGroups((prev) =>
      prev.map((g) => (g.id === groupId ? { ...g, name: newName } : g))
    );
  };

  // Group drag handlers
  const handleDragGroupStart = (groupId: string, startX: number, startY: number) => {
    setDragState({
      isDragging: true,
      itemType: 'group',
      itemId: groupId,
      startX,
      startY,
    });
  };

  const handleDragGroup = (deltaX: number, deltaY: number) => {
    if (!dragState.isDragging || dragState.itemType !== 'group') return;

    setGroups((prev) =>
      prev.map((group) =>
        group.id === dragState.itemId
          ? {
              ...group,
              x: Math.max(0, group.x + deltaX),
              y: Math.max(0, group.y + deltaY),
            }
          : group
      )
    );
  };

  const handleDragGroupEnd = () => {
    setDragState({
      isDragging: false,
      itemType: null,
      itemId: null,
      startX: 0,
      startY: 0,
    });
  };

  // Card drag handlers
  const handleDragCardStart = (cardId: string, startX: number, startY: number) => {
    // If dragging a selected card, drag all selected cards
    if (selectedCardIds.has(cardId)) {
      setDragState({
        isDragging: true,
        itemType: 'card',
        itemId: 'selected-batch',
        startX,
        startY,
      });
    } else {
      setDragState({
        isDragging: true,
        itemType: 'card',
        itemId: cardId,
        startX,
        startY,
      });
    }
  };

  const handleDragCard = (deltaX: number, deltaY: number) => {
    // Visual feedback during drag - we'll handle actual placement on drop
  };

  const handleDragCardEnd = () => {
    if (!dragState.isDragging || dragState.itemType !== 'card') return;

    // Find which group the card was dropped into
    const dropX = dragState.startX;
    const dropY = dragState.startY;

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    const relativeX = dropX - canvasRect.left;
    const relativeY = dropY - canvasRect.top;

    const targetGroup = findGroupAtPosition(relativeX, relativeY, groups);

    if (targetGroup) {
      // Add card(s) to target group
      const cardsToMove =
        dragState.itemId === 'selected-batch'
          ? Array.from(selectedCardIds)
          : [dragState.itemId!];

      setGroups((prev) =>
        prev.map((group) => {
          if (group.id === targetGroup.id) {
            // Add cards to this group
            const newCardIds = [
              ...group.cardIds.filter((id) => !cardsToMove.includes(id)),
              ...cardsToMove,
            ];
            return { ...group, cardIds: newCardIds };
          } else {
            // Remove cards from other groups
            return {
              ...group,
              cardIds: group.cardIds.filter((id) => !cardsToMove.includes(id)),
            };
          }
        })
      );
    }

    setDragState({
      isDragging: false,
      itemType: null,
      itemId: null,
      startX: 0,
      startY: 0,
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{
          background: AH_COLORS.background.primary,
          borderColor: AH_COLORS.border.default,
        }}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <MousePointerClick className="w-5 h-5" style={{ color: AH_COLORS.action.primary }} />
            <span className="font-semibold" style={{ color: AH_COLORS.foreground.primary }}>
              {selectedCardIds.size > 0
                ? `${selectedCardIds.size} selected`
                : 'Select cards to group'}
            </span>
          </div>

          {selectedCardIds.size > 0 && (
            <>
              <button
                onClick={createGroupFromSelected}
                className="px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                style={{
                  background: AH_COLORS.action.primary,
                  color: 'white',
                }}
              >
                <Layers className="w-4 h-4" />
                Create Group ({selectedCardIds.size})
              </button>

              <button
                onClick={ungroupSelectedCards}
                className="px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                style={{
                  background: AH_COLORS.feedback.error.subtle,
                  color: AH_COLORS.feedback.error.strong,
                }}
              >
                <Trash2 className="w-4 h-4" />
                Ungroup
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={createEmptyGroup}
            className="px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
            style={{
              background: 'white',
              color: AH_COLORS.action.primary,
              border: `2px solid ${AH_COLORS.action.primary}`,
            }}
          >
            <Layers className="w-4 h-4" />
            New Empty Group
          </button>

          <button
            onClick={handleAutoLayout}
            className="px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
            style={{
              background: 'white',
              color: AH_COLORS.foreground.secondary,
              border: `2px solid ${AH_COLORS.border.default}`,
            }}
          >
            <Grid3x3 className="w-4 h-4" />
            Auto-Layout
          </button>

          {onSave && (
            <button
              onClick={() => onSave(groups)}
              className="px-6 py-2 rounded-lg font-bold"
              style={{
                background: AH_COLORS.feedback.success.default,
                color: 'white',
              }}
            >
              Save & Continue
            </button>
          )}
        </div>
      </div>

      {/* Info banner */}
      <div
        className="px-6 py-3 flex items-start gap-3"
        style={{
          background: AH_COLORS.action.primarySubtle,
          borderBottom: `1px solid ${AH_COLORS.border.default}`,
        }}
      >
        <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: AH_COLORS.action.primary }} />
        <div className="text-sm" style={{ color: AH_COLORS.foreground.primary }}>
          <strong>How to use:</strong> Click cards to select (Ctrl/Cmd+click for multi-select).
          Drag cards into groups. Drag group headers to move entire groups. Press Esc to clear selection.
        </div>
      </div>

      {/* Canvas */}
      <div
        ref={canvasRef}
        className="flex-1 relative overflow-auto"
        style={{ background: AH_COLORS.background.secondary }}
        onClick={handleCanvasClick}
      >
        <div className="relative min-h-full w-full p-6">
          {/* Groups */}
          {groups.map((group) => {
            const groupCards = initialCards.filter((card) =>
              group.cardIds.includes(card.id)
            );
            return (
              <ClusterGroup
                key={group.id}
                group={group}
                cards={groupCards}
                selectedCardIds={selectedCardIds}
                onSelectCard={handleSelectCard}
                onDragGroupStart={handleDragGroupStart}
                onDragGroup={handleDragGroup}
                onDragGroupEnd={handleDragGroupEnd}
                onDragCardStart={handleDragCardStart}
                onDragCard={handleDragCard}
                onDragCardEnd={handleDragCardEnd}
                onRenameGroup={handleRenameGroup}
                onDeleteGroup={handleDeleteGroup}
              />
            );
          })}

          {/* Ungrouped cards */}
          <div
            className="absolute top-6 left-6"
            style={{
              marginTop: groups.length > 0 ? calculateGroupHeight(0, MIN_GROUP_WIDTH) * groups.length + 100 : 0,
            }}
          >
            {ungroupedCards.length > 0 && (
              <div className="mb-4">
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: AH_COLORS.foreground.secondary }}
                >
                  Ungrouped Cards ({ungroupedCards.length})
                </h3>
                <div className="flex flex-wrap gap-3">
                  {ungroupedCards.map((card, index) => (
                    <div key={card.id} style={{ position: 'relative', width: 200, height: 120 }}>
                      <ClusterCard
                        card={card}
                        isSelected={selectedCardIds.has(card.id)}
                        isInGroup={false}
                        position={{ x: 0, y: 0 }}
                        onSelect={handleSelectCard}
                        onDragStart={handleDragCardStart}
                        onDrag={handleDragCard}
                        onDragEnd={handleDragCardEnd}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Empty state */}
          {groups.length === 0 && ungroupedCards.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Layers
                  className="w-16 h-16 mx-auto mb-4 opacity-20"
                  style={{ color: AH_COLORS.foreground.secondary }}
                />
                <p
                  className="text-lg font-semibold mb-2"
                  style={{ color: AH_COLORS.foreground.secondary }}
                >
                  No cards to cluster
                </p>
                <p className="text-sm" style={{ color: AH_COLORS.foreground.tertiary }}>
                  Cards from the reflection phase will appear here
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
