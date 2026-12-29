import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { speedDurations, transitions } from "@/data/petri-network";
import { cloneInitialMarking, createStatistics, fireTransition, getEnabledTransitions, updateStatistics } from "@/lib/petri-engine";
import type { SimulationMode, SimulationSpeed, SimulationState } from "@/types/petri";

const initialState = (): SimulationState => ({
  marking: cloneInitialMarking(), status: "idle", activeTransition: null,
  lastTransition: null, history: [], statistics: createStatistics(),
});

export function usePetriSimulation(mode: SimulationMode, speed: SimulationSpeed) {
  const [state, setState] = useState<SimulationState>(initialState);
  const [elapsedMs, setElapsedMs] = useState(0);
  const busyRef = useRef(false);
  const mountedRef = useRef(true);
  const duration = speedDurations[speed];
  const enabled = useMemo(() => getEnabledTransitions(state.marking), [state.marking]);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);
  useEffect(() => {
    if (state.status !== "running" || state.statistics.startedAt === null) return;
    const timer = window.setInterval(() => setElapsedMs(Date.now() - (state.statistics.startedAt ?? Date.now())), 250);
    return () => window.clearInterval(timer);
  }, [state.status, state.statistics.startedAt]);

  const step = useCallback(async () => {
    if (busyRef.current) return;
    const selected = enabled[0];
    if (!selected) return;
    busyRef.current = true;
    setState((current) => ({ ...current, status: current.status === "running" ? "running" : "paused", activeTransition: selected.id }));
    await new Promise((resolve) => window.setTimeout(resolve, Math.max(280, duration * 0.42)));
    if (!mountedRef.current) return;
    const now = Date.now();
    setState((current) => ({
      ...current,
      marking: fireTransition(current.marking, selected),
      activeTransition: null,
      lastTransition: selected.id,
      history: [{ id: now, transitionId: selected.id, label: selected.eventLabel, timestamp: new Date(now) }, ...current.history],
      statistics: updateStatistics(current.statistics, selected.id, now),
    }));
    busyRef.current = false;
  }, [duration, enabled]);

  useEffect(() => {
    if (state.status !== "running" || mode !== "automatic" || busyRef.current) return;
    const timer = window.setTimeout(() => { void step(); }, Math.max(120, duration * 0.25));
    return () => window.clearTimeout(timer);
  }, [duration, mode, state.marking, state.status, step]);

  const start = () => setState((current) => ({
    ...current, status: "running",
    statistics: { ...current.statistics, startedAt: current.statistics.startedAt ?? Date.now() },
  }));
  const pause = () => setState((current) => ({ ...current, status: "paused" }));
  const stop = () => setState((current) => ({ ...current, status: "finished", statistics: { ...current.statistics, elapsedMs } }));
  const reset = () => { busyRef.current = false; setElapsedMs(0); setState(initialState()); };
  const currentPlace = transitions.find((transition) => state.marking[transition.input] > 0)?.input ?? "P1";

  return { state, enabled, elapsedMs, currentPlace, start, pause, stop, reset, step };
}