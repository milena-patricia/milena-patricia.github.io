import Link from "next/link";
import { Download } from "lucide-react";
import { Layers } from "@/components/layers";
import { ProjectCard } from "@/components/project-card";
import { Contact, Ext } from "@/components/ui";
import { skills } from "@/content/profile";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import type { Status } from "@/content/types";
import { cvUrl } from "@/lib/files";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Accueil", site.description, "/");

const featured = ["achatsbikam", "siem-logrhythm", "kamship"].map((s) => projects.find((p) => p.slug === s)!);
const progress: { title: string; note: string; match: Status[] }[] = [
  { title: "Terminé ou en ligne", note: "Livré, consultable ou achevé", match: ["en-ligne", "realise"] },
  { title: "En cours", note: "Ce sur quoi je travaille aujourd'hui", match: ["en-cours"] },
  { title: "À venir", note: "Prévu pour 2027, pas encore commencé", match: ["futur"] },
];

export default function Home() {
  const cv = cvUrl();
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url, jobTitle: site.title,
    image: `${site.url}/images/portrait-640.webp`, sameAs: [site.linkedin, site.github].filter(Boolean),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <section className="wrap rise grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <img src="/images/portrait-240.webp" width={112} height={112} alt="Portrait de Milena" className="mb-6 size-28 rounded-2xl object-cover" fetchPriority="high" />
          <h1 className="text-[2.5rem] md:text-[3.4rem]">{site.firstNames} <span className="block">{site.lastName}</span></h1>
          <p className="mt-4 text-xl font-semibold text-cyan">{site.title}</p>
          <p className="mt-1 text-soft">{site.status}</p>
          <p className="mt-5 max-w-xl text-lg">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projets/" className="btn btn-main">Découvrir mes projets</Link>
            {cv && <a href={cv} download className="btn btn-line"><Download aria-hidden size={18} />Télécharger mon CV</a>}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {site.linkedin && <Ext href={site.linkedin}>LinkedIn</Ext>}
            {site.github && <Ext href={site.github}>GitHub</Ext>}
          </div>
        </div>
        <Layers />
      </section>

      <section className="border-t border-line">
        <div className="wrap py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl md:text-4xl">Quelques réalisations</h2>
            <Link href="/projets/" className="link py-2">Voir tous les projets</Link>
          </div>
          <div className="mt-10 grid gap-16">{featured.map((p) => <ProjectCard key={p.slug} p={p} wide />)}</div>
        </div>
      </section>

      <section className="bg-raise">
        <div className="wrap py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl">Où j&apos;en suis</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {progress.map((c) => (
              <div key={c.title}>
                <h3 className="text-xl">{c.title}</h3>
                <p className="mt-1 text-soft">{c.note}</p>
                <ul className="mt-4 border-t border-line">
                  {projects.filter((p) => c.match.includes(p.status)).map((p) => (
                    <li key={p.slug} className="border-b border-line"><Link href={`/projets/${p.slug}/`} className="block py-3 font-medium hover:text-blue">{p.name}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl md:text-4xl">Ce que j&apos;utilise</h2>
          <Link href="/competences/" className="link py-2">Toutes les compétences</Link>
        </div>
        <dl className="mt-8 border-t border-line">
          {skills.map((s) => (
            <div key={s.title} className="grid gap-1 border-b border-line py-5 md:grid-cols-[18rem_1fr] md:gap-8">
              <dt className="text-lg font-bold">{s.title}</dt>
              <dd className="text-soft">{s.items.slice(0, 7).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Contact />
    </>
  );
}
