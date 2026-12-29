import { motion } from "framer-motion";
import { Map } from "lucide-react";
import type { Marking, PlaceId } from "@/types/petri";

const legendEntries: Array<{ id: PlaceId; label: string }> = [
  { id: "P1", label: "Distributeur en attente (au repos)" },
  { id: "P2", label: "Carte insérée" },
  { id: "P3", label: "Code PIN saisi (et validé)" },
  { id: "P4", label: "Montant sélectionné" },
  { id: "P5", label: "Billets délivrés" },
];

export function SimulationLegend({ marking }: { marking: Marking }) {
  return (
    <section className="glass-panel flex h-full flex-col rounded-md p-4">
      <div className="mb-3 flex items-center gap-2">
        <Map className="size-4 text-violet" />
        <h2 className="text-xs font-semibold uppercase text-foreground">Légende du réseau</h2>
      </div>
      <ul className="flex-1 space-y-1 overflow-y-auto pr-1">
        {legendEntries.map(({ id, label }) => {
          const active = marking[id] > 0;
          return (
            <motion.li
              key={id}
              animate={{ backgroundColor: active ? "var(--running-surface)" : "rgba(0,0,0,0)" }}
              className={`flex items-start gap-2.5 rounded-md px-2 py-1.5 ${active ? "border border-primary/30" : "border border-transparent"}`}
            >
              <span className={`mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border-2 ${active ? "border-primary bg-primary/20 shadow-glow" : "border-accent bg-card"}`} />
              <div className="min-w-0">
                <p className="font-mono text-xs font-bold text-primary">{id}</p>
                <p className="text-xs leading-snug text-muted-foreground">{label}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-3 border-t border-border pt-2 text-[10px] uppercase text-muted-foreground">Place active légèrement surlignée</p>
    </section>
  );
}
