import { ProjectCard } from "@/components/project-card";
import { Contact, PageHead } from "@/components/ui";
import { getProject } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

const text = "Un travail de recherche déjà engagé, et le sujet que je voudrais mener pour mon projet de fin d'études.";
export const metadata = pageMeta("Recherche et projets à venir", text, "/recherche/");

export default function Page() {
  return (
    <>
      <PageHead title="Recherche et projets à venir">{text}</PageHead>
      <div className="wrap grid gap-20 pb-24">
        <section><h2 className="mb-8 border-t border-line pt-8 text-3xl">Travaux en cours</h2><ProjectCard p={getProject("vanet")!} wide /></section>
        <section><h2 className="mb-8 border-t border-line pt-8 text-3xl">Projet à venir</h2><ProjectCard p={getProject("pfe-ia-agentique-soc")!} wide /></section>
      </div>
      <Contact />
    </>
  );
}
