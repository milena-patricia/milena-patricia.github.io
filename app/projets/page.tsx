import { ProjectGallery } from "@/components/project-gallery";
import { Contact, PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

const text = "Des plateformes en production, des travaux de sécurité en milieu bancaire, de la recherche, et des projets encore en chantier.";
export const metadata = pageMeta("Projets", text, "/projets/");

export default function Page() {
  return (
    <>
      <PageHead title="Projets">{text}</PageHead>
      <div className="wrap pb-24"><ProjectGallery /></div>
      <Contact />
    </>
  );
}
