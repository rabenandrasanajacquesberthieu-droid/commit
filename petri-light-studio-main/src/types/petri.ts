export type PlaceId = "P1" | "P2" | "P3" | "P4" | "P5";
export type TransitionId = "T1" | "T2" | "T3" | "T4" | "T5";
export type NodeId = PlaceId | TransitionId;

export interface Point { x: number; y: number }
export interface Place { id: PlaceId; name: string; shortName: string; position: Point }
export interface Transition {
  id: TransitionId;
  name: string;
  eventLabel: string;
  input: PlaceId;
  output: PlaceId;
  position: Point;
}
export interface Arc { id: string; from: NodeId; to: NodeId }
export interface Token { id: string; placeId: PlaceId }
export type Marking = Record<PlaceId, number>;
export type SimulationMode = "automatic" | "step";
export type SimulationSpeed = "very-slow" | "slow" | "normal" | "fast" | "very-fast";
export type SimulationStatus = "idle" | "running" | "paused" | "stopped" | "finished";

export interface SimulationEvent {
  id: number;
  transitionId: TransitionId;
  label: string;
  timestamp: Date;
}

export interface SimulationStatistics {
  totalFirings: number;
  completedCycles: number;
  transactions: number;
  transitionCounts: Record<TransitionId, number>;
  startedAt: number | null;
  elapsedMs: number;
}

export interface SimulationState {
  marking: Marking;
  status: SimulationStatus;
  activeTransition: TransitionId | null;
  lastTransition: TransitionId | null;
  history: SimulationEvent[];
  statistics: SimulationStatistics;
}