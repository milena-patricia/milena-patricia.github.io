import Link from "next/link";
import type { Project } from "@/content/types";
import { Illustration } from "./art";
import { Screen, StatusTag } from "./ui";

export function ProjectCard({ p, wide = false }: { p: Project; wide?: boolean }) {
  return (
    <article className={`group relative grid content-start gap-5 ${wide ? "md:grid-cols-[1.35fr_1fr] md:items-center md:gap-10" : ""}`}>
      <div className="overflow-hidden rounded-xl border border-line transition-colors duration-300 group-hover:border-blue">
        <div className="transition-transform duration-500 group-hover:scale-[1.02]">
          {p.shot ? <Screen shot={p.shot} sizes={wide ? "(min-width: 768px) 660px, 90vw" : "(min-width: 768px) 560px, 90vw"} /> : p.art && <Illustration art={p.art} />}
        </div>
      </div>
      <div>
        <StatusTag status={p.status} note={p.statusNote} />
        <h3 className={`mt-2 ${wide ? "text-3xl" : "text-2xl"}`}>
          <Link href={`/projets/${p.slug}/`} className="after:absolute after:inset-0 group-hover:text-blue">{p.name}</Link>
        </h3>
        <p className="mt-1 text-soft">{p.context}</p>
        <p className="mt-3">{p.summary}</p>
        {wide && p.tech && <p className="mt-3 text-[0.95rem] text-soft">{p.tech.slice(0, 7).join(", ")}</p>}
      </div>
    </article>
  );
}
