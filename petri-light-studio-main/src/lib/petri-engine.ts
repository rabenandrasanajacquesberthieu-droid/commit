import { INITIAL_MARKING, transitions } from "@/data/petri-network";
import type { Marking, SimulationStatistics, Transition, TransitionId } from "@/types/petri";

export const cloneInitialMarking = (): Marking => ({ ...INITIAL_MARKING });

export function getEnabledTransitions(marking: Marking): Transition[] {
  return transitions.filter((transition) => marking[transition.input] >= 1);
}

export function fireTransition(marking: Marking, transition: Transition): Marking {
  if (marking[transition.input] < 1) return marking;
  return {
    ...marking,
    [transition.input]: marking[transition.input] - 1,
    [transition.output]: marking[transition.output] + 1,
  };
}

export const createStatistics = (): SimulationStatistics => ({
  totalFirings: 0,
  completedCycles: 0,
  transactions: 0,
  transitionCounts: { T1: 0, T2: 0, T3: 0, T4: 0, T5: 0 },
  startedAt: null,
  elapsedMs: 0,
});

export function updateStatistics(
  statistics: SimulationStatistics,
  transitionId: TransitionId,
  now: number,
): SimulationStatistics {
  const isCycleComplete = transitionId === "T5";
  return {
    ...statistics,
    totalFirings: statistics.totalFirings + 1,
    completedCycles: statistics.completedCycles + (isCycleComplete ? 1 : 0),
    transactions: statistics.transactions + (isCycleComplete ? 1 : 0),
    transitionCounts: {
      ...statistics.transitionCounts,
      [transitionId]: statistics.transitionCounts[transitionId] + 1,
    },
    startedAt: statistics.startedAt ?? now,
    elapsedMs: (statistics.startedAt ? now - statistics.startedAt : 0),
  };
}

export const markingToString = (marking: Marking) =>
  `M = (${marking.P1}, ${marking.P2}, ${marking.P3}, ${marking.P4}, ${marking.P5})`;