import { motion } from "framer-motion";
import { ArrowRight, Atom, CircleDot, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WelcomeScreen({ onStart }: { onStart: () => void }) {
  return <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -18 }} className="simulation-grid relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12">
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-20" aria-hidden="true"><path d="M-50 200 C180 60 320 380 520 220 S900 70 1400 280" fill="none" stroke="var(--primary)" strokeWidth="1"/><path d="M-80 650 C220 430 410 810 690 560 S1050 420 1400 650" fill="none" stroke="var(--violet)" strokeWidth="1"/>{[180,420,690,920,1160].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 560 : 220} r="5" fill="var(--primary)"/>)}</svg>
    <div className="relative z-10 max-w-4xl text-center">
      <motion.div initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: .15 }} className="mx-auto mb-7 flex size-16 items-center justify-center rounded-full border border-primary/40 bg-panel shadow-glow"><Atom className="size-8 text-primary"/></motion.div>
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }} className="mb-4 font-mono text-xs uppercase text-primary">Laboratoire de systèmes discrets · Modèle E</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 }} className="text-4xl font-extrabold leading-tight text-foreground md:text-6xl">Simulation d’un <span className="text-gradient-sim">Réseau de Petri</span></motion.h1>
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }} className="mt-5 text-lg font-medium text-muted-foreground md:text-2xl">Distributeur Automatique de Billets (DAB)</motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }} className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">Observez le jeton parcourir chaque étape du distributeur : insertion de la carte, validation du code PIN, sélection du montant, délivrance des billets et retour à l’état d’attente.</motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }} className="mt-10"><Button variant="luminous" size="lg" onClick={onStart} className="h-12 px-8 text-base">Commencer <ArrowRight /></Button></motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-14 flex justify-center gap-8 text-muted-foreground"><span className="flex items-center gap-2 text-xs"><CircleDot className="size-4 text-primary"/>5 places</span><span className="flex items-center gap-2 text-xs"><GitBranch className="size-4 text-violet"/>5 transitions</span><span className="font-mono text-xs">M₀ = (1, 0, 0, 0, 0)</span></motion.div>
    </div>
  </motion.main>;
}