import { ProjectLinks } from "@/components/project-links";
import { Contact, PageHead, Tech } from "@/components/ui";
import { skills } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

const text = "Pas de pourcentages : chaque domaine renvoie aux projets où je l'ai pratiqué ou étudié.";
export const metadata = pageMeta("Compétences", "Compétences de Milena Nana en cybersécurité, développement, DevSecOps et recherche en IA, reliées à ses projets.", "/competences/");

export default function Page() {
  return (
    <>
      <PageHead title="Compétences">{text}</PageHead>
      <div className="wrap pb-24">
        {skills.map((s) => (
          <section key={s.title} className="grid gap-6 border-t border-line py-10 md:grid-cols-[18rem_1fr] md:gap-10">
            <div><h2 className="text-2xl">{s.title}</h2><p className="mt-2 text-soft">{s.intro}</p></div>
            <div><Tech items={s.items} /><h3 className="mt-6 mb-1 text-lg">Dans mes projets</h3><ProjectLinks slugs={s.usedIn} /></div>
          </section>
        ))}
      </div>
      <Contact />
    </>
  );
}
