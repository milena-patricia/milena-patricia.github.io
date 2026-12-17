"use client";

import { useEffect, useState, type CSSProperties } from "react";

/** Scènes décoratives, sans aucune donnée réelle. */
const hash = (n: number) => ((n * 2654435761) >>> 0).toString(16).padStart(8, "0").slice(0, 6);

export function Integrity() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const i = setInterval(() => setT((v) => v + 1), 1100);
    return () => clearInterval(i);
  }, []);
  const at = (Math.floor(t / 3) * 7 + 5) % 20, phase = t % 3;
  return (
    <div aria-hidden className="grid h-full grid-cols-2 content-center justify-items-center gap-y-1.5 p-4 font-mono text-[0.95rem] sm:grid-cols-4 sm:gap-y-4 lg:grid-cols-3 xl:grid-cols-4 text-[#8496bd]">
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className={`transition-colors duration-300 ${i === at && phase === 1 ? "text-threat" : i === at && phase === 2 ? "text-safe" : ""}`}>
          {hash(i + 11 + (i === at && phase === 1 ? 99 : 0))}
        </span>
      ))}
    </div>
  );
}

export function Logs() {
  const rows = Array.from({ length: 14 }, (_, i) => [34 + ((i * 37) % 52), i === 4 || i === 11] as const);
  return (
    <div aria-hidden className="h-full overflow-hidden p-6">
      <div className="logs">
        {[...rows, ...rows].map(([w, odd], i) => (
          <div key={i} className="flex h-7 items-center gap-3">
            <span className={`h-2 w-6 ${odd ? "bg-threat" : "bg-blue"}`} /><span className={`h-2 ${odd ? "bg-threat" : "bg-[#2b3c61]"}`} style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const Car = ({ y, d, w, bad }: { y: number; d: string; w: string; bad?: boolean }) => (
  <g className="car" style={{ "--d": d, "--w": w } as CSSProperties}>
    <g transform={`translate(0 ${y})`}>
      {bad && <circle r="40" fill="none" stroke="var(--threat)" strokeWidth="2" className="ping" />}
      <rect x="-28" y="-14" width="56" height="28" rx="9" fill={bad ? "var(--threat)" : "var(--bg)"} stroke={bad ? "var(--threat)" : "var(--blue)"} strokeWidth="2.5" />
      <path d="M-8-14v28M12-14v28" stroke={bad ? "var(--bg)" : "var(--blue)"} strokeWidth="2.5" />
    </g>
  </g>
);
export function Road() {
  return (
    <svg viewBox="0 0 500 312" className="block size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <path d="M0 60h500M0 252h500" stroke="var(--line)" strokeWidth="3" /><path d="M0 124h500M0 188h500" stroke="var(--line)" strokeWidth="2" strokeDasharray="24 20" />
      <Car y={92} d="8s" w="-1s" /><Car y={92} d="8s" w="-5s" /><Car y={156} d="6.4s" w="-3s" bad /><Car y={156} d="6.4s" w="-5.6s" /><Car y={220} d="9.5s" w="-2s" /><Car y={220} d="9.5s" w="-7s" />
    </svg>
  );
}
