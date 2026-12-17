import Link from "next/link";
import { site } from "@/content/site";
import { cvUrl } from "@/lib/files";
import { Cipher } from "./cipher";
import { Ext } from "./ui";

/** Invitation à échanger, en bas de chaque page. */
export function Contact() {
  const cv = cvUrl();
  return (
    <section className="relative border-t border-line no-print">
      <Cipher />
      <div className="wrap relative py-20 md:py-28">
        <div data-quiet className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl">Un système à protéger, une équipe à renforcer&nbsp;?</h2>
          <p className="mt-5 max-w-xl text-lg text-soft">Parlons de vos enjeux de sécurité, de ce que j&apos;ai déjà fait et de ce que nous pourrions faire ensemble.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-main">Échangeons</Link>
            {cv && <a href={cv} download className="btn btn-line">Télécharger mon CV</a>}
            {site.linkedin && <Ext href={site.linkedin} className="btn btn-line">Me retrouver sur LinkedIn</Ext>}
          </div>
        </div>
      </div>
    </section>
  );
}
