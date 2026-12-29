import { Pause, Play, RotateCcw, SkipForward, Square, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import type { SimulationStatus } from "@/types/petri";

interface Props { status: SimulationStatus; speedIndex: number; onSpeed: (value: number) => void; onStart: () => void; onPause: () => void; onStep: () => void; onStop: () => void; onReset: () => void }
export function SimulationControls(props: Props) {
  return <div className="glass-panel flex flex-wrap items-center justify-center gap-2 rounded-md p-2">
    <Button variant="simulator" size="sm" onClick={props.onStart} disabled={props.status === "running"}><Play />Démarrer</Button>
    <Button variant="simulator" size="sm" onClick={props.onPause} disabled={props.status !== "running"}><Pause />Pause</Button>
    <Button variant="simulator" size="sm" onClick={props.onStep} disabled={props.status === "running"}><SkipForward />Étape suivante</Button>
    <Button variant="simulator" size="sm" onClick={props.onStop}><Square />Terminer</Button>
    <Button variant="simulator" size="sm" onClick={props.onReset}><RotateCcw />Réinitialiser</Button>
    <Button variant="simulator" size="sm" onClick={props.onReset}><WalletCards />Nouvelle transaction</Button>
    <div className="ml-1 flex w-36 items-center gap-2 border-l border-border pl-3"><span className="font-mono text-[10px] text-muted-foreground">VITESSE</span><Slider min={0} max={4} step={1} value={[props.speedIndex]} onValueChange={(value) => props.onSpeed(value[0] ?? 2)} /></div>
  </div>;
}