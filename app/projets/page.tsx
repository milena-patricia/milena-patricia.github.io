import { ProjectGallery } from "@/components/project-gallery";
import { Contact } from "@/components/contact-block";
import { PageHead } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

const text = "Ce que j'ai audité, sécurisé, construit, et ce que je cherche encore.";
export const metadata = pageMeta("Travaux", text, "/projets/");

export default function Page() {
  return (
    <>
      <PageHead title="Travaux">{text}</PageHead>
      <div className="wrap py-10 md:py-14"><ProjectGallery /></div>
      <Contact />
    </>
  );
}
