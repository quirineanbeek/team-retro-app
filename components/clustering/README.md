# Clustering Feature Documentation

## Overview

A comprehensive drag-and-drop clustering system for retrospective boards that allows users to organize retro items into meaningful groups for discussion and voting.

## Features

### Core Functionality
- ✅ Multi-select cards with Ctrl/Cmd+click
- ✅ Create groups from selected cards
- ✅ Create empty groups and add cards later
- ✅ Drag cards between groups
- ✅ Move entire groups (cards move with them)
- ✅ Auto-arrange cards within groups
- ✅ Auto-layout to prevent group overlaps
- ✅ Rename groups inline
- ✅ Delete groups (cards return to ungrouped)
- ✅ Ungroup selected cards
- ✅ Clear visual indicators for selection and grouping
- ✅ Keyboard shortcuts (Esc, Ctrl+A, Delete)
- ✅ Responsive canvas that uses full width
- ✅ Smooth animations and transitions

## Architecture

### Data Model

```typescript
// Card representing a retro item
interface RetroCard {
  id: string;
  content: string;
  type: 'works' | 'doesnt-work';
  participantName: string;
}

// Group containing multiple cards
interface ClusterGroup {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  width: number;
  cardIds: string[];
}
```

### State Management

The clustering board maintains:
- **groups**: Array of ClusterGroup objects
- **selectedCardIds**: Set of currently selected card IDs
- **dragState**: Current drag operation state (card or group)

### Component Structure

```
ClusteringBoard (main container)
├── Toolbar (actions, selection state)
├── Canvas (scrollable board area)
│   ├── ClusterGroup[] (rendered groups)
│   │   └── ClusterCard[] (cards in group)
│   └── Ungrouped Cards Section
│       └── ClusterCard[] (cards not in any group)
```

## UX Flows

### Flow 1: Select Cards → Create Group

1. Click cards to select (Ctrl/Cmd+click for multi-select)
2. Click "Create Group (N)" button in toolbar
3. Group is created with selected cards
4. Cards are removed from any previous groups
5. Selection is cleared

### Flow 2: Create Empty Group → Add Cards

1. Click "New Empty Group" button
2. Empty group appears on canvas
3. Drag cards into the group drop zone
4. Cards are added to the group

### Flow 3: Drag Between Groups

1. Click and drag a card
2. Hover over target group
3. Drop card into group
4. Card moves from old group (if any) to new group

### Flow 4: Move Entire Group

1. Click and drag group header
2. All cards move with the group
3. Drop group in new position
4. Group and cards maintain relative positions

## Drag-and-Drop Behavior

### Card Dragging
- Click card header to start drag
- If card is selected, all selected cards move together
- Drop onto group area to add to that group
- Drop outside groups to ungroup card

### Group Dragging
- Click and drag group header (not content area)
- All cards inside move with the group
- Position is updated in real-time
- Drop to place group

### Visual Feedback
- Selected cards have blue border and checkmark
- Cards in groups have group color border
- Dragging shows elevated shadow
- Smooth spring animations for all movements

## Auto-Layout System

### Card Layout Within Groups
- Cards auto-arrange in a grid
- Responsive columns based on group width
- Even spacing maintained
- Vertical stacking as needed

### Group Layout on Canvas
- Groups positioned to avoid overlaps
- Flow layout (left-to-right, then down)
- Gaps between groups for clarity
- Full canvas width utilized

### Algorithm
```typescript
// Auto-layout prevents overlaps
autoLayoutGroups(groups, canvasWidth)
// Returns groups with adjusted x, y positions
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + Click` | Multi-select cards |
| `Ctrl/Cmd + A` | Select all ungrouped cards |
| `Esc` | Clear selection |
| `Delete` | Ungroup selected cards |

## Utilities

### Layout Utilities
- `getCardsPerRow(groupWidth)` - Calculate grid columns
- `calculateGroupHeight(cardCount, groupWidth)` - Dynamic height
- `getCardPositionInGroup(index, groupWidth)` - Grid position
- `autoLayoutGroups(groups, canvasWidth)` - Prevent overlaps

### Collision Detection
- `isPointInRect(x, y, rect)` - Point inside rectangle
- `doRectsOverlap(r1, r2)` - Rectangle intersection
- `findGroupAtPosition(x, y, groups)` - Find group at coordinates

## Styling

### Group Colors
8 distinct colors cycle through groups:
- Yellow (#FFE066)
- Green (#A9E34B)
- Blue (#74C0FC)
- Orange (#FFA94D)
- Red (#FF6B6B)
- Purple (#DA77F2)
- Pink (#F783AC)
- Gold (#FFD43B)

### Dimensions
- Card: 200px × 120px
- Group header: 60px height
- Min group width: 450px
- Gaps: 12px (cards), 24px (groups)

## Edge Cases Handled

### Empty States
- Empty groups show "Drag cards here" placeholder
- Empty canvas shows friendly instructions
- No cards scenario handled gracefully

### Card Removal
- Deleting group ungroups all cards
- Ungrouping moves cards to ungrouped section
- Cards can be in max 1 group at a time

### Selection
- Clicking outside clears selection
- Selecting in-group card works correctly
- Multi-select respects Ctrl/Cmd modifier

### Drag Scenarios
- Dragging from group to group moves card
- Dragging from ungrouped to group adds card
- Dragging group preserves card positions
- Drop outside groups ungroups card

## Usage Example

```tsx
import { ClusteringBoard } from '@/components/clustering';

function RetroClusteringPhase() {
  const cards: RetroCard[] = [
    {
      id: '1',
      content: 'Daily standups working well',
      type: 'works',
      participantName: 'Alice',
    },
    {
      id: '2',
      content: 'Too many meetings',
      type: 'doesnt-work',
      participantName: 'Bob',
    },
  ];

  const handleSave = (groups: ClusterGroup[]) => {
    console.log('Saved groups:', groups);
    // Save to backend, move to next phase, etc.
  };

  return (
    <ClusteringBoard
      cards={cards}
      initialGroups={[]}
      onSave={handleSave}
    />
  );
}
```

## Performance Considerations

### Optimizations
- Cards in groups use relative positioning (no absolute on every card)
- Spring animations use GPU-accelerated transforms
- Selection state uses Set for O(1) lookups
- Auto-layout runs only when needed

### Scalability
- Tested with 50+ cards
- Tested with 10+ groups
- Smooth performance maintained
- Virtual scrolling not needed for typical retro sizes

## Accessibility

### Keyboard Support
- Tab navigation through interactive elements
- Enter/Space to activate buttons
- Keyboard shortcuts for power users

### Visual Feedback
- Clear selection indicators
- Color + icon + text for group identification
- High contrast borders and backgrounds

## Future Enhancements

Possible improvements:
- [ ] Voting on groups
- [ ] Group discussion notes
- [ ] Export grouped data
- [ ] Undo/redo support
- [ ] Collaborative real-time editing
- [ ] Touch/mobile drag support
- [ ] Bulk operations (select all in group, etc.)
- [ ] Group templates/presets

## Troubleshooting

### Cards not moving
- Check dragState is updating correctly
- Verify mouse event listeners attached
- Check z-index stacking

### Groups overlapping
- Call `autoLayoutGroups` after changes
- Verify collision detection working
- Check canvas width calculation

### Selection not working
- Verify Ctrl/Cmd key detection
- Check Set operations on selectedCardIds
- Ensure card onClick handlers attached

## Browser Support

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Requires:
- CSS Grid
- ES6 Set
- Framer Motion (for animations)
