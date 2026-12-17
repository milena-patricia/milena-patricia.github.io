import Link from "next/link";
import { getProject } from "@/content/projects";

export function ProjectLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {slugs.map((s) => { const p = getProject(s); return p && <li key={s}><Link href={`/projets/${s}/`} className="link inline-block py-1.5">{p.name}</Link></li>; })}
    </ul>
  );
}
