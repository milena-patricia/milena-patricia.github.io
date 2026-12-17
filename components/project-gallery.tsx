"use client";

import { useState } from "react";
import { categories, projects } from "@/content/projects";
import type { Category } from "@/content/types";
import { ProjectCard } from "./project-card";

export function ProjectGallery() {
  const [cat, setCat] = useState<Category | null>(null);
  const list = projects.filter((p) => !cat || p.categories.includes(cat));
  // Nombre impair de cartes : la dernière occupe toute la largeur.
  const cards = list.filter((p) => p.shot);
  const wide = cards.length % 2 ? cards.at(-1) : undefined;
  return (
    <>
      <div role="group" aria-label="Filtrer les projets" className="flex flex-wrap gap-2">
        {[{ id: null, label: "Tous" }, ...categories].map((c) => (
          <button key={c.label} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}
            className="min-h-11 border border-line px-4 text-[1rem] font-medium hover:border-blue aria-pressed:border-btn aria-pressed:bg-btn aria-pressed:text-white">
            {c.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-5 text-soft">{list.length} {list.length > 1 ? "projets" : "projet"}</p>
      <h2 className="sr-only">Liste des projets</h2>
      <div className="mt-6 grid gap-x-10 gap-y-12 md:grid-cols-2">{list.map((p) => <ProjectCard key={p.slug} p={p} wide={p === wide} />)}</div>
    </>
  );
}
