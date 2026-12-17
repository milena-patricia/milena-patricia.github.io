import Link from "next/link";
import { PageHead } from "@/components/ui";

export const metadata = { title: "Page introuvable | Milena Nana", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHead title="Cette page n'existe pas">L&apos;adresse a peut-être changé. Vous trouverez tous mes travaux dans la liste des projets.</PageHead>
      <div className="wrap py-12"><Link href="/projets/" className="btn btn-main">Voir les projets</Link></div>
    </>
  );
}
