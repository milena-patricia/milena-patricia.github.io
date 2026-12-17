import { experiences } from "@/content/profile";
import { ProjectLinks } from "./ui";

export function ExperienceList() {
  return (
    <div>
      {experiences.map((e) => (
        <div key={e.company} className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[16rem_1fr]">
          <div>
            <h3 className="text-xl">{e.company}</h3>
            {e.place && <p className="text-soft">{e.place}</p>}
            {e.period && <p className="text-soft">{e.period}</p>}
          </div>
          <div className="max-w-2xl">
            <p className="text-lg font-semibold">{e.role}</p>
            {e.summary && <p className="mt-1">{e.summary}</p>}
            {e.themes && (
              <>
                <p className="mt-1 text-soft">Thèmes</p>
                <ul className="list-disc pl-5">{e.themes.map((t) => <li key={t}>{t}</li>)}</ul>
              </>
            )}
            {e.projects && <div className="mt-1"><ProjectLinks slugs={e.projects} /></div>}
          </div>
        </div>
      ))}
    </div>
  );
}
