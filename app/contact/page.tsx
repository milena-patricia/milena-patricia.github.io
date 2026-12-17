import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Ext, PageHead } from "@/components/ui";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

const text = "Pour échanger sur un projet, un stage ou un sujet de recherche.";
export const metadata = pageMeta("Contact", text, "/contact/");

export default function Page() {
  return (
    <>
      <PageHead title="Contact">{text}</PageHead>
      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[1fr_1.5fr]">
        <ul className="border-t border-line self-start">
          {site.email && <li className="border-b border-line py-5"><p className="text-soft">E-mail</p><a href={`mailto:${site.email}`} className="link mt-1 inline-flex items-center gap-2 text-lg break-all"><Mail aria-hidden size={18} className="shrink-0" />{site.email}</a></li>}
          {site.linkedin && <li className="border-b border-line py-5"><p className="text-soft">LinkedIn</p><Ext href={site.linkedin} className="link mt-1 text-lg">{site.shortName}</Ext></li>}
          {site.github && <li className="border-b border-line py-5"><p className="text-soft">GitHub</p><Ext href={site.github} className="link mt-1 text-lg">{site.github.split("/").pop()}</Ext></li>}
        </ul>
        {site.email && <ContactForm />}
      </div>
    </>
  );
}
