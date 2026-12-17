"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEF0123456789#%&/";

/** Titre qui se déchiffre à son apparition. Le texte réel est dans le HTML dès le départ. */
export function Decrypt({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let step = 0;
      const total = 18;
      timer = window.setInterval(() => {
        step++;
        const solved = (step / total) * children.length;
        el.textContent = [...children].map((c, i) => (c === " " || i < solved ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
        if (step >= total) { clearInterval(timer); el.textContent = children; }
      }, 38);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(timer); el.textContent = children; };
  }, [children]);
  return <span ref={ref}>{children}</span>;
}
