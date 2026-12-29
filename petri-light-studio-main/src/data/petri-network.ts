import type { Arc, Marking, Place, PlaceId, SimulationSpeed, Transition, TransitionId } from "@/types/petri";

export const PLACE_IDS: PlaceId[] = ["P1", "P2", "P3", "P4", "P5"];
export const TRANSITION_IDS: TransitionId[] = ["T1", "T2", "T3", "T4", "T5"];

export const INITIAL_MARKING: Marking = { P1: 1, P2: 0, P3: 0, P4: 0, P5: 0 };

export const places: Place[] = [
  { id: "P1", name: "Distributeur en attente (au repos)", shortName: "En attente", position: { x: 120, y: 245 } },
  { id: "P2", name: "Carte insérée", shortName: "Carte insérée", position: { x: 440, y: 245 } },
  { id: "P3", name: "Code PIN saisi et validé", shortName: "Code PIN validé", position: { x: 760, y: 245 } },
  { id: "P4", name: "Montant sélectionné", shortName: "Montant sélectionné", position: { x: 1080, y: 245 } },
  { id: "P5", name: "Billets délivrés", shortName: "Billets délivrés", position: { x: 1400, y: 245 } },
];

export const transitions: Transition[] = [
  { id: "T1", name: "Le client insère sa carte", eventLabel: "Client insère sa carte", input: "P1", output: "P2", position: { x: 280, y: 245 } },
  { id: "T2", name: "Le client saisit son code PIN", eventLabel: "Code PIN saisi et validé", input: "P2", output: "P3", position: { x: 600, y: 245 } },
  { id: "T3", name: "Le client sélectionne le montant", eventLabel: "Montant sélectionné", input: "P3", output: "P4", position: { x: 920, y: 245 } },
  { id: "T4", name: "Le distributeur délivre les billets", eventLabel: "Billets délivrés", input: "P4", output: "P5", position: { x: 1240, y: 245 } },
  { id: "T5", name: "Le distributeur restitue la carte et revient à l’état d’attente", eventLabel: "Carte restituée, retour à l’attente", input: "P5", output: "P1", position: { x: 1560, y: 245 } },
];

export const arcs: Arc[] = transitions.flatMap((transition) => [
  { id: `${transition.input}-${transition.id}`, from: transition.input, to: transition.id },
  { id: `${transition.id}-${transition.output}`, from: transition.id, to: transition.output },
]);

export const speedDurations: Record<SimulationSpeed, number> = {
  "very-slow": 3200,
  slow: 2400,
  normal: 1600,
  fast: 1000,
  "very-fast": 600,
};