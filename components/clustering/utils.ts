// Clustering utility functions

import { ClusterGroup, RetroCard } from './types';

// Color palette for groups
export const GROUP_COLORS = [
  '#FFE066', // Yellow
  '#A9E34B', // Green
  '#74C0FC', // Blue
  '#FFA94D', // Orange
  '#FF6B6B', // Red
  '#DA77F2', // Purple
  '#F783AC', // Pink
  '#FFD43B', // Gold
];

// Card dimensions
export const CARD_WIDTH = 200;
export const CARD_HEIGHT = 120;
export const CARD_GAP = 12;

// Group dimensions
export const GROUP_HEADER_HEIGHT = 60;
export const GROUP_PADDING = 16;
export const MIN_GROUP_WIDTH = 450;
export const GROUP_GAP = 24;

/**
 * Calculate how many cards fit per row in a group
 */
export function getCardsPerRow(groupWidth: number): number {
  const availableWidth = groupWidth - (GROUP_PADDING * 2);
  return Math.max(1, Math.floor((availableWidth + CARD_GAP) / (CARD_WIDTH + CARD_GAP)));
}

/**
 * Calculate group height based on number of cards
 */
export function calculateGroupHeight(cardCount: number, groupWidth: number): number {
  if (cardCount === 0) return GROUP_HEADER_HEIGHT + GROUP_PADDING * 2 + 100; // Min height for empty group

  const cardsPerRow = getCardsPerRow(groupWidth);
  const rows = Math.ceil(cardCount / cardsPerRow);
  return GROUP_HEADER_HEIGHT + (rows * (CARD_HEIGHT + CARD_GAP)) + GROUP_PADDING * 2;
}

/**
 * Calculate card position within a group
 */
export function getCardPositionInGroup(
  cardIndex: number,
  groupWidth: number
): { x: number; y: number } {
  const cardsPerRow = getCardsPerRow(groupWidth);
  const row = Math.floor(cardIndex / cardsPerRow);
  const col = cardIndex % cardsPerRow;

  return {
    x: GROUP_PADDING + col * (CARD_WIDTH + CARD_GAP),
    y: GROUP_HEADER_HEIGHT + GROUP_PADDING + row * (CARD_HEIGHT + CARD_GAP),
  };
}

/**
 * Check if a point is inside a rectangle
 */
export function isPointInRect(
  pointX: number,
  pointY: number,
  rectX: number,
  rectY: number,
  rectWidth: number,
  rectHeight: number
): boolean {
  return (
    pointX >= rectX &&
    pointX <= rectX + rectWidth &&
    pointY >= rectY &&
    pointY <= rectY + rectHeight
  );
}

/**
 * Check if two rectangles overlap
 */
export function doRectsOverlap(
  r1: { x: number; y: number; width: number; height: number },
  r2: { x: number; y: number; width: number; height: number }
): boolean {
  return !(
    r1.x + r1.width < r2.x ||
    r2.x + r2.width < r1.x ||
    r1.y + r1.height < r2.y ||
    r2.y + r2.height < r1.y
  );
}

/**
 * Find which group a card drop position belongs to
 */
export function findGroupAtPosition(
  x: number,
  y: number,
  groups: ClusterGroup[]
): ClusterGroup | null {
  for (const group of groups) {
    const groupHeight = calculateGroupHeight(group.cardIds.length, group.width);
    if (isPointInRect(x, y, group.x, group.y, group.width, groupHeight)) {
      return group;
    }
  }
  return null;
}

/**
 * Adjust group position to avoid overlaps
 */
export function adjustGroupPosition(
  group: ClusterGroup,
  otherGroups: ClusterGroup[],
  canvasWidth: number
): { x: number; y: number } {
  let newX = group.x;
  let newY = group.y;
  let attempts = 0;
  const maxAttempts = 100;

  const groupHeight = calculateGroupHeight(group.cardIds.length, group.width);

  while (attempts < maxAttempts) {
    let hasOverlap = false;

    for (const other of otherGroups) {
      if (other.id === group.id) continue;

      const otherHeight = calculateGroupHeight(other.cardIds.length, other.width);

      if (
        doRectsOverlap(
          { x: newX, y: newY, width: group.width, height: groupHeight },
          { x: other.x, y: other.y, width: other.width, height: otherHeight }
        )
      ) {
        hasOverlap = true;
        // Try moving right first
        newX = other.x + other.width + GROUP_GAP;

        // If off screen, move to next row
        if (newX + group.width > canvasWidth) {
          newX = GROUP_GAP;
          newY = other.y + otherHeight + GROUP_GAP;
        }
        break;
      }
    }

    if (!hasOverlap) break;
    attempts++;
  }

  return { x: newX, y: newY };
}

/**
 * Auto-layout all groups to prevent overlaps
 */
export function autoLayoutGroups(
  groups: ClusterGroup[],
  canvasWidth: number
): ClusterGroup[] {
  const layouted: ClusterGroup[] = [];
  let currentX = GROUP_GAP;
  let currentY = GROUP_GAP;
  let rowHeight = 0;

  for (const group of groups) {
    const groupHeight = calculateGroupHeight(group.cardIds.length, group.width);

    // Check if group fits in current row
    if (currentX + group.width > canvasWidth && currentX > GROUP_GAP) {
      // Move to next row
      currentX = GROUP_GAP;
      currentY += rowHeight + GROUP_GAP;
      rowHeight = 0;
    }

    layouted.push({
      ...group,
      x: currentX,
      y: currentY,
    });

    currentX += group.width + GROUP_GAP;
    rowHeight = Math.max(rowHeight, groupHeight);
  }

  return layouted;
}

/**
 * Get next available group color
 */
export function getNextGroupColor(existingGroups: ClusterGroup[]): string {
  const usedColors = existingGroups.map(g => g.color);
  const availableColor = GROUP_COLORS.find(color => !usedColors.includes(color));
  return availableColor || GROUP_COLORS[existingGroups.length % GROUP_COLORS.length];
}
