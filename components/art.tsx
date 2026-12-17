import type { Art } from "@/content/types";

/** Illustrations de principe, utilisées quand il n'existe pas de capture publiable. */
const s = { fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const A = "var(--a)", B = "var(--b)", C = "var(--c)", L = "var(--line)", R = "var(--bg)";

const Logs = () => (
  <g {...s} transform="translate(4 -26)">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <g key={i}>
        <path d={`M48 ${88 + i * 18}h14`} stroke={i % 3 ? A : B} strokeWidth={6} />
        <path d={`M74 ${88 + i * 18}h${[70, 46, 84, 58, 76, 40, 66, 52][i]}`} stroke={L} strokeWidth={6} />
      </g>
    ))}
    <path d="M176 150h44m-9-9 9 9-9 9" stroke={B} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(244 ${78 + i * 50})`}>
        <path d="M0 10v26c0 7 22 12 50 12s50-5 50-12V10" fill={R} stroke={A} />
        <ellipse cx="50" cy="10" rx="50" ry="12" fill={i ? R : A} stroke={A} />
      </g>
    ))}
  </g>
);
const Integrity = () => (
  <g {...s}>
    {Array.from({ length: 15 }, (_, i) => {
      const x = 62 + (i % 5) * 58, y = 33 + Math.floor(i / 5) * 68, odd = i === 8;
      return (
        <g key={i} transform={`translate(${x} ${odd ? y - 6 : y})`}>
          <path d="M0 4a4 4 0 0 1 4-4h24l12 12v36a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill={odd ? C : R} stroke={odd ? C : L} />
          {odd ? <path d="M20 16v14m0 8v.5" stroke={R} strokeWidth={4} /> : <path d="m12 29 6 6 11-12" stroke={B} />}
        </g>
      );
    })}
  </g>
);
const car = (x: number, y: number, c: string, bad = false) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-24" y="-12" width="48" height="24" rx="8" fill={bad ? c : R} stroke={c} />
    <path d="M-7-12v24M10-12v24" stroke={bad ? R : c} />
  </g>
);
const Vanet = () => (
  <g {...s} transform="translate(0 -10)">
    <path d="M20 96h360M20 204h360" stroke={L} />
    <path d="M20 150h360" stroke={L} strokeDasharray="18 16" />
    <path d="M92 124 200 176 316 124M92 124h224" stroke={B} strokeDasharray="2 8" />
    <path d="M200 176 262 60" stroke={C} strokeDasharray="2 8" />
    {car(92, 124, A)}{car(316, 124, A)}{car(200, 176, C, true)}{car(84, 178, A)}{car(322, 178, A)}
    <path d="M262 60v-22m-12 0h24M262 60l-12 22h24z" stroke={B} fill={R} />
    <circle cx="200" cy="176" r="38" stroke={C} strokeDasharray="5 7" />
  </g>
);
const Agents = () => (
  <g {...s} transform="translate(8 -25)" strokeDasharray="6 7">
    {[70, 150, 230].map((y) => (
      <g key={y}>
        <path d={`M112 ${y}C150 ${y} 150 150 178 150`} stroke={A} />
        <rect x="52" y={y - 22} width="60" height="44" rx="10" stroke={A} />
      </g>
    ))}
    <circle cx="214" cy="150" r="36" stroke={C} strokeWidth={3} />
    <g stroke={C} strokeDasharray="none"><circle cx="214" cy="141" r="8" /><path d="M199 168c2-16 28-16 30 0" /></g>
    <path d="M250 150h50" stroke={C} />
    <path d="m326 118 28 10v22c0 18-12 28-28 34-16-6-28-16-28-34v-22z" stroke={B} />
  </g>
);
const Veia = () => (
  <g {...s} transform="translate(-7 -12)">
    <rect x="40" y="62" width="210" height="150" rx="10" fill={R} stroke={A} />
    <path d="M40 88h210" stroke={A} /><path d="M54 75h.1M66 75h.1M78 75h.1" stroke={B} strokeWidth={5} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${56 + i * 62} 104)`}>
        <rect width="52" height="48" rx="6" fill={i === 1 ? A : "var(--raise)"} stroke="none" />
        <path d="M2 62h34M2 76h20" stroke={L} strokeWidth={5} />
      </g>
    ))}
    <rect x="282" y="44" width="92" height="186" rx="16" fill={R} stroke={C} />
    <path d="M318 56h20" stroke={C} /><path d="M296 98h64M296 132h64M314 76v88M344 76v88" stroke={L} />
    <path d="M328 138c-14-16-18-22-18-30a18 18 0 0 1 36 0c0 8-4 14-18 30z" fill={C} stroke={C} /><circle cx="328" cy="108" r="6" fill={R} stroke="none" />
    <path d="M298 184h60M298 202h36" stroke={L} strokeWidth={5} />
  </g>
);
const Fires = () => (
  <g {...s}>
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={66 + (i % 4) * 68} y={78 + Math.floor(i / 4) * 68} width="64" height="64" rx="3" fill={i === 5 ? A : "none"} fillOpacity={0.25} stroke={i === 5 ? A : L} />
    ))}
    {[[139, 151], [160, 151], [160, 172], [139, 172]].map(([x, y]) => (
      <rect key={`${x}${y}`} x={x} y={y} width="18" height="18" rx="2" fill={C} stroke="none" />
    ))}
    <g transform="rotate(-24 300 48)"><rect x="286" y="36" width="28" height="22" rx="4" fill={B} stroke="none" /><path d="M286 47h-14M314 47h14" stroke={B} /><rect x="240" y="38" width="32" height="18" stroke={B} /><rect x="328" y="38" width="32" height="18" stroke={B} /></g>
    <path d="M288 66 178 146M296 70l-92 112" stroke={B} strokeDasharray="2 8" />
  </g>
);

const all = { logs: Logs, integrity: Integrity, vanet: Vanet, agents: Agents, veia: Veia, fires: Fires };

export function Illustration({ art }: { art: Art }) {
  const Draw = all[art];
  return (
    <svg viewBox="0 0 400 250" className="art block aspect-[16/10] w-full bg-raise" aria-hidden><Draw /></svg>
  );
}
