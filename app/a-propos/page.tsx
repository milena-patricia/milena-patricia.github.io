import { Contact, PageHead } from "@/components/ui";
import { education, interests } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("À propos", "Parcours, orientation et centres d'intérêt de Milena Patricia NANA NGONGANG, étudiante ingénieure en cybersécurité.", "/a-propos/");

export default function Page() {
  return (
    <>
      <PageHead title="À propos" />
      <div className="wrap grid gap-12 pb-24 md:grid-cols-[20rem_1fr] lg:gap-20">
        <img src="/images/portrait-640.webp" srcSet="/images/portrait-240.webp 240w, /images/portrait-640.webp 640w" sizes="(min-width: 768px) 320px, 90vw" width={640} height={640} alt="Portrait de Milena, souriante, en chemise rose" className="w-full max-w-80 rounded-2xl" fetchPriority="high" />
        <div className="grid max-w-2xl gap-10 text-lg">
          <section>
            <h2 className="text-2xl md:text-3xl">Qui je suis</h2>
            <p className="mt-4">Je suis une future ingénieure en informatique spécialisée en cybersécurité. Je conçois et développe des solutions numériques en combinant ingénierie logicielle, sécurité des systèmes et automatisation.</p>
            <p className="mt-4">J&apos;ai développé des applications pour plusieurs entreprises, et participé à la sécurité de certaines d&apos;entre elles. C&apos;est ce lien entre construire et protéger qui m&apos;intéresse.</p>
          </section>
          <section>
            <h2 className="text-2xl md:text-3xl">Mon parcours</h2>
            <p className="mt-4">Je suis en dernière année à l&apos;{education.school}, en {education.program.toLowerCase().replace("3il france", "3iL France")}, avec une spécialisation en cybersécurité. La formation est accréditée CTI et reconnue EUR-ACE.</p>
          </section>
          <section>
            <h2 className="text-2xl md:text-3xl">Où je veux aller</h2>
            <p className="mt-4">Je souhaite concevoir des architectures de sécurité, développer des outils de cybersécurité et automatiser la détection et la réponse aux incidents.</p>
          </section>
          <section>
            <h2 className="text-2xl md:text-3xl">Ma vision de la cybersécurité</h2>
            <p className="mt-4">Pour moi, la sécurité se construit avec le logiciel : dans le code, dans le déploiement, puis dans les journaux que l&apos;on garde. L&apos;automatisation doit aider les personnes qui décident, pas décider à leur place.</p>
          </section>
          <section>
            <h2 className="text-2xl md:text-3xl">Ce qui m&apos;intéresse</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">{interests.map((i) => <li key={i} className="border-b border-line py-2">{i}</li>)}</ul>
          </section>
        </div>
      </div>
      <Contact />
    </>
  );
}
