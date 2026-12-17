"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch { /* stockage indisponible : le choix vaut pour la page */ }
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const links = (cls: string) =>
    nav.map((n) => {
      const active = path.startsWith(n.href.slice(0, -1));
      return (
        <li key={n.href}>
          <Link href={n.href} aria-current={active ? "page" : undefined} className={`${cls} ${active ? "text-ink font-semibold" : "text-soft hover:text-ink"}`}>{n.label}</Link>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="py-2 text-lg font-bold tracking-tight">{site.shortName}</Link>
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex gap-6">{links("py-2")}</ul>
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={toggleTheme} aria-label="Changer de thème clair ou sombre" className="grid size-11 place-items-center rounded-lg hover:bg-raise">
            <Sun aria-hidden size={20} className="theme-sun" /><Moon aria-hidden size={20} className="theme-moon" />
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="-mr-2 grid size-11 place-items-center rounded-lg hover:bg-raise lg:hidden">
            {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Menu mobile" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden">
        <ul className="wrap divide-y divide-line py-2">{links("block py-3.5 text-lg")}</ul>
      </nav>
    </header>
  );
}
