"use client";

import { useEffect, useReducer, useState } from "react";

/** Simulation illustrative : une intrusion se propage, la détection alerte, le visiteur décide d'isoler. */
type Node = { x: number; y: number; zone: 0 | 1 | 2 | 3 };
const N: Node[] = [
  { x: 60, y: 260, zone: 0 },
  { x: 190, y: 110, zone: 1 }, { x: 180, y: 220, zone: 1 }, { x: 195, y: 330, zone: 1 }, { x: 200, y: 440, zone: 1 },
  { x: 320, y: 70, zone: 1 }, { x: 310, y: 175, zone: 1 }, { x: 325, y: 285, zone: 1 }, { x: 315, y: 395, zone: 1 }, { x: 345, y: 475, zone: 1 },
  { x: 480, y: 110, zone: 2 }, { x: 470, y: 230, zone: 2 }, { x: 485, y: 345, zone: 2 }, { x: 495, y: 450, zone: 2 },
  { x: 615, y: 165, zone: 2 }, { x: 625, y: 290, zone: 2 }, { x: 615, y: 405, zone: 2 },
  { x: 790, y: 150, zone: 3 }, { x: 815, y: 270, zone: 3 }, { x: 790, y: 390, zone: 3 },
];
const E: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [1, 6], [2, 6], [2, 3], [3, 7], [3, 8], [4, 8], [4, 9], [5, 10], [6, 10], [6, 11], [7, 11], [7, 12],
  [8, 12], [8, 13], [9, 13], [10, 14], [11, 14], [11, 15], [12, 15], [12, 16], [13, 16], [14, 15], [14, 17], [15, 18], [16, 19], [17, 18], [18, 19],
];
const links = N.map((_, i) => E.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : [])));
const zones = ["Internet", "Postes", "Serveurs", "Données"];

type Phase = "idle" | "spread" | "contained" | "lost";
type State = { phase: Phase; hit: number[]; tick: number };
type Action = { type: "start"; at: number } | { type: "tick" } | { type: "isolate" } | { type: "reset" };

function reduce(s: State, a: Action): State {
  switch (a.type) {
    case "start": return s.phase === "spread" ? s : { phase: "spread", hit: [a.at], tick: 0 };
    case "tick": {
      if (s.phase !== "spread") return s;
      // Un pas sur deux touche deux machines : la propagation s'accélère, vers les données.
      const next = [...new Set(s.hit.flatMap((i) => links[i]))].filter((i) => i !== 0 && !s.hit.includes(i)).sort((p, q) => N[q].x - N[p].x);
      const hit = [...s.hit, ...next.slice(0, 1 + (s.tick % 2))];
      return { hit, tick: s.tick + 1, phase: hit.some((i) => N[i].zone === 3) ? "lost" : "spread" };
    }
    case "isolate": return s.phase === "spread" ? { ...s, phase: "contained" } : s;
    case "reset": return { phase: "idle", hit: [], tick: 0 };
  }
}

export function Intrusion() {
  const [s, send] = useReducer(reduce, { phase: "idle", hit: [], tick: 0 });
  const [tall, setTall] = useState(false);
  useEffect(() => {
    const m = matchMedia("(max-width: 640px)"), f = () => setTall(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  useEffect(() => {
    if (s.phase !== "spread") return;
    const t = setInterval(() => send({ type: "tick" }), 1500);
    return () => clearInterval(t);
  }, [s.phase]);

  const pos = (n: { x: number; y: number }) => (tall ? { x: n.y, y: n.x } : n);
  const hit = new Set(s.hit), cut = s.phase === "contained", alert = s.phase === "spread" && s.hit.length > 1;
  const start = (at: number) => send({ type: "start", at });
  const count = `${s.hit.length} ${s.hit.length > 1 ? "machines" : "machine"}`;
  const text = {
    idle: "Le réseau est calme. Choisissez un poste, ou laissez le hasard décider.",
    spread: alert ? `Comportement anormal sur ${count}. L'isolement est proposé : à vous de valider.` : "Un poste vient d'être compromis. Analyse en cours.",
    contained: `Intrusion contenue : ${count} ${s.hit.length > 1 ? "isolées" : "isolée"}, données intactes.`,
    lost: "Les données sont atteintes. La décision est arrivée trop tard.",
  }[s.phase];

  return (
    <div className="border border-line bg-raise">
      <svg viewBox={tall ? "0 0 540 880" : "0 0 880 540"} className="mx-auto block max-h-[34rem] w-full" aria-hidden>
        {zones.map((z, i) => {
          const x = [60, 260, 550, 800][i];
          return <text key={z} x={tall ? 18 : x} y={tall ? [40, 140, 415, 715][i] : 30} textAnchor={tall ? "start" : "middle"} fill="var(--soft)" fontSize={tall ? 22 : 17} fontWeight="600">{z}</text>;
        })}
        {E.map(([a, b], i) => {
          const p = pos(N[a]), q = pos(N[b]), both = hit.has(a) && hit.has(b), gone = cut && (hit.has(a) || hit.has(b));
          return (
            <g key={i} className="net-edge" opacity={gone ? 0.08 : 1}>
              <path d={`M${p.x} ${p.y}L${q.x} ${q.y}`} stroke={both ? "var(--threat)" : "var(--line)"} strokeWidth="2" className="net-edge" />
              <path d={`M${p.x} ${p.y}L${q.x} ${q.y}`} stroke={both ? "var(--threat)" : "var(--blue)"} strokeWidth="3" strokeLinecap="round" className="net-flow" style={{ animationDelay: `${-(i * 0.37) % 1.5}s` }} opacity={both ? 1 : 0.55} />
            </g>
          );
        })}
        {N.map((n, i) => {
          const p = pos(n), bad = hit.has(i), color = bad ? (cut ? "var(--safe)" : "var(--threat)") : "var(--blue)", can = i !== 0 && n.zone !== 3 && s.phase === "idle";
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`} onClick={can ? () => start(i) : undefined} style={{ cursor: can ? "pointer" : undefined }}>
              <circle r="26" fill="transparent" />
              {bad && !cut && <circle r="24" fill="none" stroke="var(--threat)" strokeWidth="2" className="ping" />}
              {bad && cut && <path d="M-20-10v-10h10M20-10v-10h-10M-20 10v10h10M20 10v10h-10" fill="none" stroke="var(--safe)" strokeWidth="3" />}
              {n.zone === 3
                ? <g className="net-node" fill={bad ? color : "var(--bg)"} stroke={color} strokeWidth="2.5"><path d="M-14-11v22c0 4 6 7 14 7s14-3 14-7v-22" /><ellipse cy="-11" rx="14" ry="6" /></g>
                : <circle r={n.zone === 0 ? 17 : 11} className="net-node" fill={bad ? color : "var(--bg)"} stroke={color} strokeWidth="2.5" />}
            </g>
          );
        })}
      </svg>
      <div className="flex flex-col gap-4 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <p role="status" className={`text-lg font-medium ${s.phase === "contained" ? "text-safe" : s.phase === "lost" || alert ? "text-threat" : ""}`}>{text}</p>
        <div className="flex shrink-0 flex-wrap gap-3">
          {s.phase === "idle" && <button type="button" className="btn btn-main" onClick={() => start(1 + Math.floor(Math.random() * 4))}>Lancer une intrusion</button>}
          {s.phase === "spread" && <button type="button" className="btn btn-main" disabled={!alert} onClick={() => send({ type: "isolate" })}>{alert ? "Isoler les machines" : "Analyse…"}</button>}
          {(s.phase === "contained" || s.phase === "lost") && <button type="button" className="btn btn-main" onClick={() => send({ type: "reset" })}>Recommencer</button>}
        </div>
      </div>
    </div>
  );
}
