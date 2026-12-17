import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/art";
import { Ext, Screen, StatusTag, Tech } from "@/components/ui";
import { getProject, projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  return p ? pageMeta(p.name, p.summary, `/projets/${p.slug}/`) : {};
}

const Groups = ({ groups }: { groups: { title: string; items: string[] }[] }) => (
  <div className="grid gap-8 sm:grid-cols-2">
    {groups.map((g) => (
      <div key={g.title}>
        <h3 className="text-xl">{g.title}</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-blue">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    ))}
  </div>
);

export default async function Page({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const showShot = p.shot && !p.products; // avec des sous-projets, chaque capture est affichée dans le sien
  return (
    <article className="pb-20">
      <header className="wrap rise pt-10 pb-10">
        <Link href="/projets/" className="link inline-flex items-center gap-2 py-2"><ArrowLeft aria-hidden size={18} />Tous les projets</Link>
        <h1 className="mt-5 max-w-4xl text-[2rem] sm:text-4xl md:text-5xl">{p.name}</h1>
        <p className="mt-3 text-lg text-soft">{p.kind}. {p.context}.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
          <StatusTag status={p.status} note={p.statusNote} />
          {p.url && <Ext href={p.url} className="btn btn-main">{p.urlLabel ?? "Voir le site"}</Ext>}
        </div>
      </header>

      {(showShot || (!p.shot && p.art)) && (
        <figure className="wrap">
          <div className={`overflow-hidden rounded-xl border border-line ${showShot ? "" : "max-w-3xl"}`}>
            {showShot ? <Screen shot={p.shot!} priority sizes="(min-width: 1216px) 1120px, 90vw" /> : <Illustration art={p.art!} />}
          </div>
          <figcaption className="mt-3 text-[0.95rem] text-soft">{showShot ? p.shot!.caption : "Illustration de principe, pas une capture du projet"}</figcaption>
        </figure>
      )}

      <div className="wrap mt-14 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div className="grid content-start gap-12">
          <section><h2 className="text-2xl md:text-3xl">Le projet</h2><p className="mt-4 max-w-2xl text-lg">{p.description}</p></section>
          {p.problem && <section><h2 className="text-2xl md:text-3xl">La problématique</h2><p className="mt-4 max-w-2xl text-lg">{p.problem}</p></section>}
          {p.work.length > 0 && <section><h2 className="mb-6 text-2xl md:text-3xl">{p.status === "futur" ? "Ce que je voudrais faire" : "Le travail"}</h2><Groups groups={p.work} /></section>}
          {p.results && (
            <section>
              <h2 className="text-2xl md:text-3xl">Résultats</h2>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3">
                {p.results.map((r) => (
                  <div key={r.label} className="flex flex-col-reverse justify-end"><dt className="text-soft">{r.label}</dt><dd className="text-4xl font-bold tracking-tight text-cyan">{r.value}</dd></div>
                ))}
              </dl>
              {p.resultsNote && <p className="mt-5 text-soft">{p.resultsNote}</p>}
            </section>
          )}
        </div>
        <aside className="grid content-start gap-8 lg:border-l lg:border-line lg:pl-8">
          <div><h2 className="text-xl">Mon rôle</h2><p className="mt-2">{p.role}</p></div>
          {p.tech && <div><h2 className="mb-3 text-xl">{p.techLabel ?? "Technologies"}</h2><Tech items={p.tech} /></div>}
          {p.note && <p className="text-soft">{p.note}</p>}
        </aside>
      </div>

      {p.products?.map((x) => (
        <section key={x.name} className="wrap mt-16">
          <div className="border-t border-line pt-10">
            <StatusTag status={x.status} />
            <h2 className="mt-2 text-3xl">{x.name}</h2>
            <p className="mt-1 text-soft">{x.kind}</p>
            <p className="mt-4 max-w-2xl text-lg">{x.description}</p>
            {x.url && <p className="mt-5"><Ext href={x.url} className="btn btn-main">Voir le site</Ext></p>}
            {x.shot && (
              <figure className="mt-8 max-w-4xl">
                <div className="overflow-hidden rounded-xl border border-line"><Screen shot={x.shot} sizes="(min-width: 1024px) 896px, 90vw" /></div>
                <figcaption className="mt-3 text-[0.95rem] text-soft">{x.shot.caption}</figcaption>
              </figure>
            )}
            <div className="mt-8 max-w-4xl"><Groups groups={x.groups} /></div>
            {x.tech && <div className="mt-8"><h3 className="mb-3 text-xl">Technologies</h3><Tech items={x.tech} /></div>}
          </div>
        </section>
      ))}

      <nav aria-label="Projet suivant" className="wrap mt-20 no-print">
        <Link href={`/projets/${next.slug}/`} className="flex items-center justify-between gap-6 rounded-xl bg-raise p-6 hover:text-blue md:p-8">
          <span><span className="block text-soft">Projet suivant</span><span className="text-2xl font-bold tracking-tight">{next.name}</span></span>
          <ArrowRight aria-hidden className="shrink-0" />
        </Link>
      </nav>
    </article>
  );
}
