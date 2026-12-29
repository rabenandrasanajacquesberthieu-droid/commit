import { motion } from "framer-motion";
import { LocateFixed, Minus, Plus } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { arcs, places, transitions } from "@/data/petri-network";
import type { Marking, NodeId, PlaceId, Point, TransitionId } from "@/types/petri";

interface Props {
  marking: Marking;
  enabledIds: TransitionId[];
  activeTransition: TransitionId | null;
  currentPlace: PlaceId;
}

const getNode = (id: NodeId) => places.find((item) => item.id === id) ?? transitions.find((item) => item.id === id);

export function PetriCanvas({ marking, enabledIds, activeTransition, currentPlace }: Props) {
  const [view, setView] = useState({ x: 0, y: 0, scale: 0.94 });
  const [dragging, setDragging] = useState(false);
  const pointer = useRef<Point | null>(null);
  const place = places.find((item) => item.id === currentPlace);
  const active = transitions.find((item) => item.id === activeTransition);
  const tokenPosition = active ? active.position : (place?.position ?? { x: 120, y: 245 });
  const paths = useMemo(() => arcs.map((arc) => {
    const from = getNode(arc.from); const to = getNode(arc.to);
    return { ...arc, from, to, active: activeTransition ? arc.from === activeTransition || arc.to === activeTransition : false };
  }), [activeTransition]);

  const changeZoom = (delta: number) => setView((current) => ({ ...current, scale: Math.min(1.35, Math.max(0.58, current.scale + delta)) }));

  return (
    <div className="simulation-grid relative h-full min-h-[510px] w-full overflow-hidden bg-background"
      onPointerDown={(event) => { pointer.current = { x: event.clientX, y: event.clientY }; setDragging(true); event.currentTarget.setPointerCapture(event.pointerId); }}
      onPointerMove={(event) => { if (!dragging || !pointer.current) return; const dx = event.clientX - pointer.current.x; const dy = event.clientY - pointer.current.y; pointer.current = { x: event.clientX, y: event.clientY }; setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy })); }}
      onPointerUp={() => { setDragging(false); pointer.current = null; }}
      onWheel={(event) => { event.preventDefault(); changeZoom(event.deltaY > 0 ? -0.06 : 0.06); }}
      style={{ cursor: dragging ? "grabbing" : "grab" }}>
      <div className="pointer-events-none absolute left-5 top-5 z-10">
        <p className="font-mono text-[10px] uppercase text-primary/70">Espace de simulation · Modèle E</p>
        <p className="mt-1 text-xs text-muted-foreground">Glisser pour déplacer · Molette pour zoomer</p>
      </div>
      <svg viewBox="0 0 1680 600" className="h-full w-full select-none" aria-label="Réseau de Petri horizontal et cyclique du distributeur automatique">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="var(--muted-foreground)" /></marker>
          <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" /></marker>
          <filter id="cyan-glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="green-glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`} style={{ transformOrigin: "840px 300px", transition: dragging ? "none" : "transform 180ms ease" }}>
          {paths.map((arc) => {
            if (!arc.from || !arc.to) return null;
            const isReturn = arc.from.id === "T5" && arc.to.id === "P1";
            const common = { stroke: arc.active ? "var(--primary)" : "var(--muted-foreground)", strokeWidth: arc.active ? 3 : 2, strokeOpacity: arc.active ? 1 : 0.72, markerEnd: arc.active ? "url(#arrow-active)" : "url(#arrow)", filter: arc.active ? "url(#cyan-glow)" : undefined };
            return isReturn
              ? <path key={arc.id} d="M 1560 292 L 1560 455 Q 1560 485 1530 485 L 150 485 Q 120 485 120 455 L 120 310" fill="none" {...common}/>
              : <line key={arc.id} x1={arc.from.position.x} y1={arc.from.position.y} x2={arc.to.position.x} y2={arc.to.position.y} {...common}/>;
          })}
          {places.map((item) => <g key={item.id} transform={`translate(${item.position.x} ${item.position.y})`}>
            <circle r="61" fill="var(--card)" stroke="var(--accent)" strokeWidth="2.5" opacity=".99" filter={marking[item.id] ? "url(#cyan-glow)" : undefined}/>
            <circle r="49" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 7"/>
            <text y="-8" textAnchor="middle" fill="var(--foreground)" fontSize="20" fontWeight="700">{item.id}</text>
            <text y="18" textAnchor="middle" fill="var(--muted-foreground)" fontSize="12">{item.shortName}</text>
            <g transform="translate(45 -45)"><circle r="17" fill="var(--secondary)" stroke="var(--primary)"/><text y="5" textAnchor="middle" fill="var(--foreground)" fontSize="13" fontWeight="700">{marking[item.id]}</text></g>
          </g>)}
          {transitions.map((item) => {
            const running = activeTransition === item.id; const enabled = enabledIds.includes(item.id);
            const stroke = running ? "var(--primary)" : enabled ? "var(--enabled)" : "var(--blocked)";
            const fill = running ? "var(--running-surface)" : enabled ? "var(--enabled-surface)" : "var(--muted)";
            const text = running ? "var(--running-foreground)" : enabled ? "var(--enabled-foreground)" : "var(--muted-foreground)";
            return <g key={item.id} transform={`translate(${item.position.x} ${item.position.y})`}>
              <motion.rect x="-25" y="-45" width="50" height="90" rx="7" fill={fill} stroke={stroke} strokeWidth={running || enabled ? 3 : 2} filter={running ? "url(#cyan-glow)" : enabled ? "url(#green-glow)" : undefined} animate={running ? { opacity: [0.75, 1, 0.75], scale: [1, 1.05, 1] } : { opacity: 1, scale: 1 }} transition={{ repeat: Infinity, duration: 0.8 }} />
              <text y="6" textAnchor="middle" fill={text} fontSize="16" fontWeight="700">{item.id}</text>
              <foreignObject x="-70" y="58" width="140" height="50"><div className="flex h-full items-start justify-center text-center text-[10px] leading-3 text-muted-foreground">{item.name.replace("Le client ", "").replace("Le distributeur ", "")}</div></foreignObject>
            </g>;
          })}
          <motion.g initial={false} animate={{ x: tokenPosition.x, y: tokenPosition.y }} transition={{ duration: Math.max(0.3, active ? 0.62 : 0.35), ease: "easeInOut" }}>
            <circle cx="0" cy="0" r="10" fill="var(--primary)" stroke="var(--foreground)" strokeWidth="2" filter="url(#cyan-glow)" />
          </motion.g>
        </g>
      </svg>
      <div className="glass-panel absolute bottom-4 right-4 flex gap-1 rounded-md p-1">
        <Button variant="simulator" size="icon" onClick={() => changeZoom(-0.1)} aria-label="Zoom arrière"><Minus /></Button>
        <Button variant="simulator" size="icon" onClick={() => setView({ x: 0, y: 0, scale: 0.94 })} aria-label="Recentrer"><LocateFixed /></Button>
        <Button variant="simulator" size="icon" onClick={() => changeZoom(0.1)} aria-label="Zoom avant"><Plus /></Button>
      </div>
    </div>
  );
}