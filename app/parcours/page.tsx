import type { ReactNode } from "react";
import { ExperienceList } from "@/components/experience-list";
import { Contact } from "@/components/contact-block";
import { PageHead, ProjectLinks } from "@/components/ui";
import { certifications, education } from "@/content/profile";
import { publicFile } from "@/lib/files";
import { pageMeta } from "@/lib/meta";

const text = "Mes expériences, ma formation, mes certifications et mes sujets de recherche.";
export const metadata = pageMeta("Parcours", text, "/parcours/");

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section><h2 className="mb-6 text-[1.75rem]">{title}</h2>{children}</section>
);
const Row = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[16rem_1fr]"><h3 className="text-xl">{title}</h3><div>{children}</div></div>
);

export default function Page() {
  return (
    <>
      <PageHead title="Parcours">{text}</PageHead>
      <div className="wrap grid gap-14 py-12 md:py-16">
        <Part title="Expérience"><ExperienceList /></Part>
        <Part title="Formation">
          <Row title={education.level}>
            <p className="text-lg font-semibold">{education.program}</p>
            <p>{education.school}</p><p>{education.speciality}</p><p className="text-soft">{education.accreditation}</p>
          </Row>
        </Part>
        <Part title="Certifications">
          {certifications.map((c) => {
            const file = publicFile("certificats", c.file);
            return <Row key={c.name} title={c.name}><p>{c.detail}</p>{file && <a href={file} className="link inline-block py-1.5">Voir le justificatif</a>}</Row>;
          })}
        </Part>
        <Part title="Recherche et projet à venir">
          <Row title="En cours"><ProjectLinks slugs={["vanet"]} /></Row>
          <Row title="Envisagé pour 2027"><ProjectLinks slugs={["pfe-ia-agentique-soc"]} /></Row>
        </Part>
      </div>
      <Contact />
    </>
  );
}
