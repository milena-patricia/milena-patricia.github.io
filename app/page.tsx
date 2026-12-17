import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Cipher } from "@/components/cipher";
import { Decrypt } from "@/components/decrypt";
import { Intrusion } from "@/components/intrusion";
import { Integrity, Logs, Road } from "@/components/scenes";
import { Contact } from "@/components/contact-block";
import { Ext, Screen, StatusTag } from "@/components/ui";
import { certifications, education } from "@/content/profile";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Accueil", site.description, "/");

const domains = [
  { title: "Cybersécurité", color: "text-safe", text: "Auditer une application, surveiller un système, repérer ce qui a changé. C'est mon métier de demain et le fil de tout ce que je fais aujourd'hui." },
  { title: "Intelligence artificielle", color: "text-ai", text: "Détecter des comportements malveillants sans exposer les données, et encadrer des agents capables d'assister une équipe de sécurité." },
  { title: "GRC", color: "text-blue", text: "Gouvernance, risques et conformité. Partir du risque, avec EBIOS RM ou ISO 27005, et donner un cadre aux mesures techniques, avec ISO 27001 ou PCI DSS." },
];

/** Projets de développement listés sur l'accueil, par `slug`. */
const built = ["avopages", "veia", "geospatialxpress", "firesync-237"].map((s) => getProject(s)!);

function Panel({ i, meta, title, children, href, more, visual }: { i: number; meta: ReactNode; title: string; children: ReactNode; href: string; more: string; visual: ReactNode }) {
  return (
    <li style={{ "--i": i } as CSSProperties} className="border border-line bg-raise">
      <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
        <div>
          <div className="text-soft">{meta}</div>
          <h3 className="mt-2 text-3xl md:text-4xl">{title}</h3>
          <div className="mt-4 text-lg">{children}</div>
          <Link href={href} className="link mt-5 inline-flex items-center gap-2 py-2">{more}<ArrowRight aria-hidden size={18} /></Link>
        </div>
        {visual}
      </div>
    </li>
  );
}

export default function Home() {
  const achats = getProject("achatsbikam")!, kamship = getProject("kamship")!;
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.url, description: site.description,
    knowsAbout: ["Cybersécurité", "Intelligence artificielle", "Gouvernance, risques et conformité"],
    image: `${site.url}/images/photo-736.webp`, sameAs: [site.linkedin, site.github].filter(Boolean),
  };
  const shot = "(min-width: 1024px) 620px, 88vw";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden">
        {/* L'image est sous le canevas, qui la chiffre puis la révèle. */}
        <div className="wrap grid items-center gap-x-10 gap-y-8 py-8 md:min-h-[min(46rem,calc(100svh-4.5rem))] md:grid-cols-[1.25fr_1fr] md:py-12">
          <img data-portrait src="/images/photo-736.webp" srcSet="/images/photo-400.webp 400w, /images/photo-736.webp 736w" sizes="(min-width: 768px) 440px, 260px" width={736} height={920} alt="Portrait de Milena, souriante" fetchPriority="high" className="mx-auto w-[15.5rem] md:order-2 md:w-full md:max-w-[27.5rem]" />
          <div data-quiet className="relative z-10">
            <h1 className="text-[clamp(1.5rem,7.6vw,3rem)] leading-[1.05] md:text-[clamp(2rem,4.2vw,3.6rem)]">
              <span className="block"><Decrypt>{site.firstNames}</Decrypt></span> <span className="block whitespace-nowrap"><Decrypt>{site.lastName}</Decrypt></span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-safe md:text-2xl">{site.title}</p>
            <p className="mt-4 max-w-xl text-lg">{site.intro}</p>
            <p className="mt-3 max-w-xl text-soft">{site.status}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-main">Échangeons</Link>
              <a href="#travaux" className="btn btn-line">Voir mes travaux</a>
            </div>
          </div>
        </div>
        <Cipher />
      </section>

      <section className="border-y border-line bg-raise">
        <div className="wrap grid md:grid-cols-3">
          {domains.map((d) => (
            <div key={d.title} className="border-line py-9 not-first:border-t md:px-8 md:py-14 md:not-first:border-t-0 md:not-first:border-l md:first:pl-0 md:last:pr-0">
              <h2 className={`text-2xl ${d.color}`}>{d.title}</h2>
              <p className="mt-3">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-20 md:py-28">
        <div className="reveal mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-14">
          <h2 className="text-4xl md:text-5xl">Une intrusion est en cours. Que faites-vous&nbsp;?</h2>
          <div>
            <p className="text-lg text-soft">La machine détecte et propose, l&apos;humain décide. C&apos;est l&apos;idée que je veux explorer dans mon projet de fin d&apos;études : une IA agentique sûre et gouvernée pour un SOC bancaire.</p>
            <Link href="/projets/pfe-ia-agentique-soc/" className="link mt-2 inline-flex items-center gap-2 py-2">Découvrir le sujet, prévu pour 2027<ArrowRight aria-hidden size={18} /></Link>
          </div>
        </div>
        <Intrusion />
        <p className="mt-3 text-[0.95rem] text-soft">Simulation illustrative, exécutée dans votre navigateur.</p>
      </section>

      <section id="travaux" className="wrap pb-20 md:pb-28">
        <h2 className="reveal mb-10 text-4xl md:text-5xl">La sécurité, sur le terrain</h2>
        <ul className="stack grid gap-6">
          <Panel i={0} meta="Stages en cybersécurité" title="Commercial Bank-Cameroun" href="/parcours/" more="Voir mon parcours"
            visual={<div className="grid h-80 grid-cols-2 border border-line bg-bg lg:h-96"><Logs /><div className="overflow-hidden border-l border-line"><Integrity /></div></div>}>
            <p>Deux thèmes, au plus près des outils qui surveillent une banque.</p>
            <ul className="mt-3 list-disc pl-5 marker:text-safe"><li>Optimisation du SIEM LogRhythm</li><li>Optimisation de Tripwire FIM</li></ul>
          </Panel>
          <Panel i={1} meta={<StatusTag status={achats.status} />} title="Auditer AchatsBikam" href="/projets/achatsbikam/" more="Lire l'étude" visual={<Screen shot={achats.shot!} sizes={shot} />}>
            <p>Analyse statique avec Semgrep, secrets exposés avec Gitleaks, tests dynamiques avec OWASP ZAP, puis documentation des résultats, sur une marketplace que j&apos;ai contribué à développer.</p>
          </Panel>
          <Panel i={2} meta={<StatusTag status={kamship.status} />} title="Sécuriser Kamship dès sa conception" href="/projets/kamship/" more="Lire l'étude" visual={<Screen shot={kamship.shot!} sizes={shot} />}>
            <p>Double authentification de l&apos;équipe, contrôle d&apos;accès testé automatiquement, journal d&apos;audit chaîné : la confiance se construit avant la mise en production.</p>
          </Panel>
          <Panel i={3} meta={<StatusTag status="en-cours" note="recherche" />} title="Repérer un véhicule qui ment" href="/projets/vanet/" more="Lire le sujet" visual={<div className="h-64 border border-line bg-bg lg:h-96"><Road /></div>}>
            <p>Des véhicules connectés s&apos;échangent des alertes. J&apos;étudie comment l&apos;apprentissage fédéré peut démasquer les messages malveillants sans centraliser les données des conducteurs.</p>
          </Panel>
        </ul>
      </section>

      <section className="border-y border-line bg-raise">
        <div className="wrap py-20 md:py-24">
          <div className="reveal grid gap-4 md:grid-cols-2 md:items-end md:gap-14">
            <h2 className="text-4xl md:text-5xl">Je sais aussi construire</h2>
            <p className="text-lg text-soft">Avoir développé des applications complètes m&apos;aide à comprendre où elles peuvent céder, et à parler le même langage que les équipes techniques.</p>
          </div>
          <ul className="mt-10">
            {built.map((p) => (
              <li key={p.slug} className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[1fr_1.4fr_auto] md:items-center">
                <div><h3 className="text-2xl"><Link href={`/projets/${p.slug}/`} className="hover:text-safe">{p.name}</Link></h3><StatusTag status={p.status} note={p.statusNote} /></div>
                <p className="text-soft">{p.summary}</p>
                {p.url ? <Ext href={p.url} className="link justify-self-start py-2">{p.urlLabel ?? "Voir le site"}</Ext> : <Link href={`/projets/${p.slug}/`} className="link justify-self-start py-2">Voir le projet</Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-x-14 gap-y-10 py-20 md:grid-cols-[1.5fr_1fr] md:py-24">
        <div className="reveal">
          <h2 className="text-3xl md:text-4xl">{education.program}</h2>
          <p className="mt-4 text-lg">{education.school}. {education.speciality}, dernière année.</p>
          <p className="mt-1 text-soft">{education.accreditation}</p>
        </div>
        <div className="reveal">{certifications.map((c) => <div key={c.name}><h3 className="text-2xl">{c.name}</h3><p className="mt-2 text-soft">{c.detail}</p></div>)}<Link href="/parcours/" className="link mt-4 inline-flex items-center gap-2 py-2">Tout mon parcours<ArrowRight aria-hidden size={18} /></Link></div>
      </section>
      <Contact />
    </>
  );
}
