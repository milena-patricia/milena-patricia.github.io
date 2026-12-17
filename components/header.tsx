"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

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
          <Link href={n.href} aria-current={active ? "page" : undefined} className={`${cls} ${active ? "font-semibold text-safe" : "text-soft hover:text-ink"}`}>{n.label}</Link>
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="py-2 text-lg font-bold [font-stretch:115%]">{site.shortName}</Link>
        <nav aria-label="Navigation principale" className="hidden md:block"><ul className="flex gap-6 lg:gap-9">{links("py-2")}</ul></nav>
        <div className="flex items-center gap-2">
          <Link href="/contact/" className="btn btn-main min-h-11! px-4!">Me contacter</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="-mr-2 grid size-11 place-items-center hover:bg-raise md:hidden">
            {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Menu mobile" hidden={!open} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-bg md:hidden">
        <ul className="wrap divide-y divide-line py-2">{links("block py-4 text-xl")}</ul>
      </nav>
    </header>
  );
}
