import { Award, GraduationCap } from "lucide-react";
import { Contact, PageHead } from "@/components/ui";
import { certifications, education } from "@/content/profile";
import { publicFile } from "@/lib/files";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Formation et certifications", "Cycle ingénieur informatique à l'IUC, parcours 3iL France, spécialisation cybersécurité, et certifications obtenues.", "/certifications/");

export default function Page() {
  return (
    <>
      <PageHead title="Formation et certifications" />
      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl bg-raise p-7 md:p-10">
          <GraduationCap aria-hidden size={36} className="text-cyan" />
          <h2 className="mt-5 text-3xl">{education.program}</h2>
          <p className="mt-3 text-lg">{education.school}</p>
          <ul className="mt-6 space-y-2 border-t border-line pt-6">
            <li>{education.speciality}</li><li>{education.level}</li><li>{education.accreditation}</li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl">Certifications</h2>
          <ul className="mt-4 border-t border-line">
            {certifications.map((c) => {
              const file = publicFile("certificats", c.file);
              return (
                <li key={c.name} className="flex gap-4 border-b border-line py-6">
                  <Award aria-hidden className="mt-1 shrink-0 text-violet" />
                  <div><h3 className="text-xl">{c.name}</h3><p className="mt-1 text-soft">{c.detail}</p>{file && <a href={file} className="link mt-2 inline-block py-1">Voir le justificatif</a>}</div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      <Contact />
    </>
  );
}
