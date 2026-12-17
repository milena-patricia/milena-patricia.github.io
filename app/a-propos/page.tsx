import { Contact } from "@/components/contact-block";
import { PageHead } from "@/components/ui";
import { education, interests } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("À propos", "Parcours, orientation et centres d'intérêt de Milena Patricia NANA NGONGANG : cybersécurité, intelligence artificielle et GRC.", "/a-propos/");

const parts = [
  { title: "Qui je suis", text: ["Je suis une future ingénieure spécialisée en cybersécurité. Ce qui m'attire, c'est de comprendre comment un système fonctionne, où il peut céder, et comment le rendre plus sûr.", "J'ai aussi développé des applications pour plusieurs entreprises. Ce lien entre construire et protéger guide ma façon de travailler."] },
  { title: "Ma formation", text: [`Je suis en dernière année à l'${education.school}, en cycle ingénieur informatique, parcours 3iL France, avec une spécialisation en cybersécurité. La formation est accréditée CTI et reconnue EUR-ACE.`] },
  { title: "Pourquoi l'IA et la GRC", text: ["L'IA peut aider une équipe à voir plus vite ce qui compte, à condition d'être elle-même sûre et encadrée. La GRC apporte ce cadre : quels risques, quelles règles, et qui décide."] },
  { title: "Où je veux aller", text: ["Je souhaite concevoir des architectures de sécurité, développer des outils et automatiser la détection et la réponse aux incidents, en gardant l'humain dans la décision."] },
];

export default function Page() {
  return (
    <>
      <PageHead title="À propos">Comprendre un système, trouver où il peut céder, le rendre plus sûr.</PageHead>
      <div className="wrap grid gap-12 py-14 md:grid-cols-[20rem_1fr] md:py-20 lg:gap-20">
        <img src="/images/photo-736.webp" srcSet="/images/photo-400.webp 400w, /images/photo-736.webp 736w" sizes="(min-width: 768px) 320px, 90vw" width={736} height={920} alt="Portrait de Milena, souriante, en chemise rose" className="w-full max-w-80" fetchPriority="high" />
        <div className="grid max-w-2xl gap-12 text-lg">
          {parts.map((p) => <section key={p.title}><h2 className="text-2xl md:text-3xl">{p.title}</h2>{p.text.map((t) => <p key={t} className="mt-4">{t}</p>)}</section>)}
          <section>
            <h2 className="text-2xl md:text-3xl">Ce qui m&apos;intéresse</h2>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">{interests.map((i) => <li key={i} className="border-b border-line py-3">{i}</li>)}</ul>
          </section>
        </div>
      </div>
      <Contact />
    </>
  );
}
