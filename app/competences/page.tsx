import { Contact } from "@/components/contact-block";
import { PageHead, ProjectLinks, Tech } from "@/components/ui";
import { skills } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

const text = "Chaque domaine renvoie aux projets où je l'ai pratiqué ou étudié.";
export const metadata = pageMeta("Compétences", "Compétences de Milena Nana en cybersécurité, GRC, intelligence artificielle, DevSecOps et développement, reliées à ses projets.", "/competences/");

export default function Page() {
  return (
    <>
      <PageHead title="Compétences">{text}</PageHead>
      <div className="wrap py-12 md:py-16">
        {skills.map((s) => (
          <section key={s.title} className="grid gap-x-10 gap-y-4 border-t border-line py-8 first:border-0 first:pt-0 md:grid-cols-[18rem_1fr]">
            <div><h2 className="text-2xl">{s.title}</h2><p className="mt-1 text-soft">{s.intro}</p></div>
            <div><Tech items={s.items} /><h3 className="mt-5 text-[1rem]">Projets liés</h3><ProjectLinks slugs={s.usedIn} /></div>
          </section>
        ))}
        <section className="grid gap-x-10 gap-y-4 border-t border-line py-8 md:grid-cols-[18rem_1fr]">
          <div><h2 className="text-2xl">Apprentissage continu</h2><p className="mt-1 text-soft">Mon programme personnel pour aller du réseau à la GRC.</p></div>
          <div>
            <p className="max-w-2xl">Cyber parcours : 11 modules (réseau, système, pentest, sécurité web, cloud, forensique, GRC…), 96 leçons, des labs, des projets pratiques et des cas d’incidents réels.</p>
            <a href="/cyber-parcours/" className="link mt-3 inline-block py-1.5">Ouvrir Cyber parcours</a>
          </div>
        </section>
      </div>
      <Contact />
    </>
  );
}
