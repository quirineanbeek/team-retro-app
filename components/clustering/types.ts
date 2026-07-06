// Clustering feature types

export interface RetroCard {
  id: string;
  content: string;
  type: 'works' | 'doesnt-work';
  participantName: string;
}

export interface ClusterGroup {
  id: string;
  name: string;
  color: string;
  x: number;
  y: number;
  width: number;
  cardIds: string[];
}

export interface DragState {
  isDragging: boolean;
  itemType: 'card' | 'group' | null;
  itemId: string | null;
  startX: number;
  startY: number;
}

export interface ClusteringState {
  cards: RetroCard[];
  groups: ClusterGroup[];
  selectedCardIds: Set<string>;
  dragState: DragState;
}
