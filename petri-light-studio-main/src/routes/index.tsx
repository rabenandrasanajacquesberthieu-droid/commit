import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ConfigurationScreen } from "@/components/screens/ConfigurationScreen";
import { ResultScreen } from "@/components/screens/ResultScreen";
import { SimulationScreen } from "@/components/screens/SimulationScreen";
import { WelcomeScreen } from "@/components/screens/WelcomeScreen";
import { INITIAL_MARKING } from "@/data/petri-network";
import { createStatistics } from "@/lib/petri-engine";
import type { SimulationMode, SimulationSpeed, SimulationState } from "@/types/petri";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Simulation DAB — Réseau de Petri interactif" },
    { name: "description", content: "Simulateur pédagogique interactif du Réseau de Petri d’un distributeur automatique de billets." },
    { property: "og:title", content: "Simulation DAB — Réseau de Petri interactif" },
    { property: "og:description", content: "Visualisez et animez le cycle exact du Réseau de Petri d’un DAB." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [screen, setScreen] = useState<"welcome" | "configuration" | "simulation" | "result">("welcome");
  const [mode, setMode] = useState<SimulationMode>("step");
  const [speed, setSpeed] = useState<SimulationSpeed>("normal");
  const [result, setResult] = useState<{ state: SimulationState; elapsed: number }>({ state: { marking: { ...INITIAL_MARKING }, status: "idle", activeTransition: null, lastTransition: null, history: [], statistics: createStatistics() }, elapsed: 0 });
  return <AnimatePresence mode="wait">
    {screen === "welcome" && <WelcomeScreen key="welcome" onStart={() => setScreen("configuration")}/>} 
    {screen === "configuration" && <ConfigurationScreen key="configuration" mode={mode} speed={speed} onMode={setMode} onSpeed={setSpeed} onBack={() => setScreen("welcome")} onLaunch={() => setScreen("simulation")}/>} 
    {screen === "simulation" && <SimulationScreen key="simulation" mode={mode} speed={speed} onSpeed={setSpeed} onFinished={(state, elapsed) => { setResult({ state, elapsed }); setScreen("result"); }}/>} 
    {screen === "result" && <ResultScreen key="result" state={result.state} elapsedMs={result.elapsed} onAgain={() => setScreen("configuration")} onHome={() => setScreen("welcome")}/>} 
  </AnimatePresence>;
}
