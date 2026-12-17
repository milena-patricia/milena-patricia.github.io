"use client";

import { useEffect, useRef } from "react";

const HEX = "0123456789abcdef";
const W = 11, H = 15, BG = "#060a13";
type Cell = { x: number; y: number; ch: string; color: string; alpha: number; photo: boolean; keep: boolean; until: number; on: boolean; hot: boolean };

/**
 * Champ de données chiffrées. L'image [data-portrait] voisine s'y déchiffre par balayage,
 * et le pointeur la rechiffre brièvement. Sans JavaScript, l'image reste simplement visible.
 */
export function Cipher() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, host = cv.parentElement!, ctx = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = host.querySelector<HTMLImageElement>("[data-portrait]");
    let cells: Cell[] = [], raf = 0, last = 0, visible = true, first = true, width = 0;

    const paint = (c: Cell) => {
      if (c.photo && !c.on) { ctx.clearRect(c.x, c.y, W, H); return; }
      ctx.fillStyle = BG;
      ctx.fillRect(c.x, c.y, W, H);
      ctx.globalAlpha = c.hot ? Math.max(c.alpha, 0.75) : c.alpha;
      ctx.fillStyle = c.hot && !c.photo ? "#63e2cf" : c.color;
      ctx.fillText(c.ch, c.x + W / 2, c.y + H / 2);
      ctx.globalAlpha = 1;
    };
    const pick = () => HEX[(Math.random() * 16) | 0];

    function build() {
      const box = host.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      width = box.width;
      cv.width = Math.round(box.width * dpr); cv.height = Math.round(box.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "600 12px ui-monospace, Consolas, Menlo, monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const rel = (e: Element) => { const r = e.getBoundingClientRect(); return { l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top }; };
      const quiet = [...host.querySelectorAll("[data-quiet]")].map(rel);
      let pr: ReturnType<typeof rel> | null = null, px: Uint8ClampedArray | null = null;
      const sw = 92, sh = 115;
      if (img?.naturalWidth) {
        pr = rel(img);
        const o = document.createElement("canvas");
        o.width = sw; o.height = sh;
        const oc = o.getContext("2d")!;
        oc.drawImage(img, 0, 0, sw, sh);
        px = oc.getImageData(0, 0, sw, sh).data;
      }
      const now = performance.now(), reveal = first && !still;
      first = false;
      cells = [];
      for (let y = 0; y < box.height; y += H) for (let x = 0; x < box.width; x += W) {
        const c: Cell = { x, y, ch: pick(), color: "#7aa7ff", alpha: 0.07 + Math.random() * 0.17, photo: false, keep: true, until: 0, on: true, hot: false };
        if (pr && px && x + W > pr.l && x < pr.r && y + H > pr.t && y < pr.b) {
          const u = Math.min(0.999, Math.max(0, (x + W / 2 - pr.l) / (pr.r - pr.l))), v = Math.min(0.999, Math.max(0, (y + H / 2 - pr.t) / (pr.b - pr.t)));
          const k = (((v * sh) | 0) * sw + ((u * sw) | 0)) * 4, lift = (n: number) => Math.min(255, Math.round(n * 1.25 + 26));
          const edge = Math.min(x - pr.l, pr.r - x - W, y - pr.t, pr.b - y - H);
          c.photo = true; c.alpha = 1;
          c.color = `rgb(${lift(px[k])},${lift(px[k + 1])},${lift(px[k + 2])})`;
          c.keep = edge < 4 || Math.random() < (1 - edge / 78) ** 1.6 * (edge < 78 ? 1 : 0);
          if (reveal) c.until = now + 700 + v * 1700 + Math.random() * 320;
          c.on = c.keep || c.until > now;
        } else if (quiet.some((q) => x + W > q.l - 12 && x < q.r + 12 && y + H > q.t - 6 && y < q.b + 6)) c.alpha *= 0.28;
        cells.push(c);
        paint(c);
      }
    }

    function frame(now: number) {
      raf = visible ? requestAnimationFrame(frame) : 0;
      if (now - last < 42) return;
      last = now;
      for (const c of cells) {
        const hot = c.until > now, on = !c.photo || c.keep || hot;
        const flip = on && Math.random() < (c.photo || hot ? 0.07 : 0.006);
        if (on === c.on && hot === c.hot && !flip) continue;
        c.on = on; c.hot = hot;
        if (flip) c.ch = pick();
        paint(c);
      }
    }
    const move = (e: PointerEvent) => {
      const box = cv.getBoundingClientRect(), mx = e.clientX - box.left, my = e.clientY - box.top, now = performance.now();
      if (my < -60 || my > box.height + 60) return;
      for (const c of cells) {
        const d = (c.x - mx) ** 2 + (c.y - my) ** 2;
        if (d < 4200 && Math.random() < 0.55) c.until = Math.max(c.until, now + 260 + Math.random() * 620);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !still) raf = requestAnimationFrame(frame);
    });
    const ro = new ResizeObserver(() => { if (Math.abs(host.clientWidth - width) > 1) build(); });
    let dead = false;
    const start = () => {
      if (dead) return;
      build(); ro.observe(host);
      if (still) return;
      io.observe(host);
      addEventListener("pointermove", move, { passive: true });
    };
    if (img && !img.complete) { img.addEventListener("load", start, { once: true }); img.addEventListener("error", start, { once: true }); } else start();
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="cipher" />;
}
