import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { getProject, statuses } from "@/content/projects";
import { Cipher } from "./cipher";
import { Decrypt } from "./decrypt";
import type { Shot, Status } from "@/content/types";

const tones: Record<Status, string> = { "en-ligne": "text-safe", realise: "text-safe", "en-cours": "text-blue", futur: "text-ai" };

export function StatusTag({ status, note }: { status: Status; note?: string }) {
  return (
    <p className={`text-[0.95rem] font-semibold ${tones[status]}`}>
      {statuses[status]}
      {note && <span className="font-normal text-soft"> ({note})</span>}
    </p>
  );
}

export function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => <li key={t} className="bg-[#16223c] px-3 py-1 text-[0.95rem]">{t}</li>)}
    </ul>
  );
}

export function Ext({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 ${className}`}>
      {children}
      <ArrowUpRight aria-hidden size={17} className="shrink-0" />
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="relative border-b border-line">
      <Cipher />
      <div className="wrap relative py-16 md:py-24">
        <div data-quiet className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl"><Decrypt>{title}</Decrypt></h1>
          {children && <p className="mt-5 max-w-2xl text-lg text-soft">{children}</p>}
        </div>
      </div>
    </div>
  );
}

/** Capture d'écran : deux tailles WebP générées par scripts/images.mjs. */
export function Screen({ shot, priority, sizes }: { shot: Shot; priority?: boolean; sizes: string }) {
  return (
    <div className={`scan ${priority ? "" : "live"}`}>
      <img
        src={`/images/${shot.src}-1200.webp`}
        srcSet={`/images/${shot.src}-640.webp 640w, /images/${shot.src}-1200.webp 1200w`}
        sizes={sizes} width={1200} height={750} alt={shot.alt}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
}

export function ProjectLinks({ slugs }: { slugs: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {slugs.map((s) => {
        const p = getProject(s);
        return p && <li key={s}><Link href={`/projets/${s}/`} className="link inline-block py-1.5">{p.name}</Link></li>;
      })}
    </ul>
  );
}
