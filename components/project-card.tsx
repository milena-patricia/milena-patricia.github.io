import Link from "next/link";
import type { Project } from "@/content/types";
import { Ext, Screen, StatusTag } from "./ui";

/** Avec capture : carte. Sans capture : ligne de texte sur toute la largeur. */
export function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
  const href = `/projets/${p.slug}/`;
  const head = (
    <>
      <StatusTag status={p.status} note={p.statusNote} />
      <h3 className="mt-1 text-[1.4rem]"><Link href={href} className="hover:text-blue hover:underline">{p.name}</Link></h3>
      <p className="text-soft">{p.context}</p>
    </>
  );
  const actions = (
    <div className="mt-4 flex flex-wrap gap-3">
      <Link href={href} className="btn btn-line">Détails<span className="sr-only"> du projet {p.name}</span></Link>
      {p.url && <Ext href={p.url} className="btn text-blue hover:underline">{p.urlLabel ?? "Voir le site"}</Ext>}
    </div>
  );
  if (!p.shot) {
    return (
      <article className="grid gap-x-10 gap-y-3 border-t border-line pt-6 md:col-span-2 md:grid-cols-2">
        <div>{head}</div>
        <div><p>{p.summary}</p>{actions}</div>
      </article>
    );
  }
  return (
    <article className={wide ? "grid gap-x-10 md:col-span-2 md:grid-cols-2 md:items-center" : ""}>
      <Screen shot={p.shot} sizes="(min-width: 768px) 540px, 92vw" />
      <div className={wide ? "mt-4 md:mt-0" : "mt-4"}>{head}<p className="mt-2">{p.summary}</p>{actions}</div>
    </article>
  );
}
