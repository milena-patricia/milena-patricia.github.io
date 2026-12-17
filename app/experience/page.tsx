import { ProjectLinks } from "@/components/project-links";
import { Contact, PageHead } from "@/components/ui";
import { experiences } from "@/content/profile";
import { pageMeta } from "@/lib/meta";

const text = "Les entreprises avec lesquelles j'ai travaillé, et ce que j'y ai fait.";
export const metadata = pageMeta("Expérience", text, "/experience/");

export default function Page() {
  return (
    <>
      <PageHead title="Expérience">{text}</PageHead>
      <div className="wrap pb-24">
        {experiences.map((e) => (
          <section key={e.company} className="grid gap-4 border-t border-line py-10 md:grid-cols-[18rem_1fr] md:gap-10">
            <div>
              <h2 className="text-2xl">{e.company}</h2>
              {e.place && <p className="mt-1 text-soft">{e.place}</p>}
              {e.period && <p className="mt-1 text-soft">{e.period}</p>}
            </div>
            <div className="max-w-2xl">
              <p className="text-lg font-semibold">{e.role}</p>
              <p className="mt-2">{e.summary}</p>
              <div className="mt-4"><ProjectLinks slugs={e.projects} /></div>
            </div>
          </section>
        ))}
      </div>
      <Contact />
    </>
  );
}
