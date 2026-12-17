"use client";

import Link from "next/link";
import { useState } from "react";

/** Illustration d'accueil : les couches d'un système, et les projets qui s'y rattachent. */
const layers = [
  { title: "Applications", links: [["achatsbikam", "AchatsBikam"], ["avopages", "AvoPages"], ["kamship", "Kamship"]] },
  { title: "Intégrité des systèmes", links: [["tripwire-fim", "Tripwire"]] },
  { title: "Journaux", links: [["siem-logrhythm", "SIEM LogRhythm"]] },
  { title: "Détection et réponse", links: [["vanet", "VANET, en cours"], ["pfe-ia-agentique-soc", "IA et SOC, à venir"]] },
];
const color = ["var(--blue)", "var(--cyan)", "var(--blue)", "var(--violet)"];

const surface = [
  <g key="a" fill="var(--bg)">
    <rect x="12" y="12" width="46" height="76" rx="3" /><rect x="64" y="12" width="24" height="34" rx="3" /><rect x="64" y="54" width="24" height="34" rx="3" />
    <path d="M20 26h30M20 40h22M20 54h30" stroke="var(--blue)" strokeWidth="5" />
  </g>,
  <g key="b">
    {Array.from({ length: 16 }, (_, i) => (
      <rect key={i} x={12 + (i % 4) * 20} y={12 + Math.floor(i / 4) * 20} width="15" height="15" rx="2" fill={i === 6 ? "var(--violet)" : "var(--cyan)"} opacity={i === 6 ? 1 : 0.75} />
    ))}
  </g>,
  <g key="c" strokeWidth="5" strokeLinecap="round">
    {[60, 42, 70, 50, 64, 34].map((w, i) => <path key={i} d={`M14 ${16 + i * 13.5}h${w}`} stroke={i === 2 ? "var(--cyan)" : "var(--blue)"} />)}
  </g>,
  <g key="d" fill="none" stroke="var(--violet)" strokeWidth="3">
    <path d="M24 26 52 50 78 28M52 50 30 78M52 50l26 24" /><g fill="var(--violet)"><circle cx="52" cy="50" r="10" /><circle cx="24" cy="26" r="5" /><circle cx="78" cy="28" r="5" /><circle cx="30" cy="78" r="5" /><circle cx="78" cy="74" r="5" /></g>
  </g>,
];

export function Layers() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="grid grid-cols-[46%_1fr] items-stretch gap-3 sm:gap-6">
      <svg viewBox="0 0 300 440" className="art w-full self-center" aria-hidden>
        <path d="M150 60v330" stroke="var(--cyan)" strokeWidth="2" className="signal" />
        {[3, 2, 1, 0].map((i) => {
          const y = 75 + i * 98, future = i === 3;
          return (
            <g key={i} className="plate" data-on={on === i} data-dim={on !== null && on !== i}>
              {!future && <path d={`M20 ${y}v12l130 62 130-62v-12l-130 62z`} fill={color[i]} opacity=".45" />}
              <path d={`M20 ${y} 150 ${y - 62} 280 ${y} 150 ${y + 62}z`} fill="var(--raise)" stroke={color[i]} strokeWidth="2" strokeLinejoin="round" strokeDasharray={future ? "7 7" : undefined} />
              <g transform={`matrix(1.3 -.62 1.3 .62 20 ${y})`}>{surface[i]}</g>
            </g>
          );
        })}
      </svg>
      <ul className="grid grid-rows-4">
        {layers.map((l, i) => (
          <li key={l.title} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)} className="flex flex-col justify-center border-b border-line py-2 last:border-0">
            <span className="text-[1.05rem] leading-tight font-bold sm:text-lg">{l.title}</span>
            <span className="mt-1 flex flex-wrap gap-x-3">
              {l.links.map(([slug, name]) => (
                <Link key={slug} href={`/projets/${slug}/`} className="py-0.5 text-[0.95rem] text-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-blue">{name}</Link>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
