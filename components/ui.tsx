import Link from "next/link";
import { ArrowUpRight, CircleCheck, CircleDashed, Globe, LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";
import { statuses } from "@/content/projects";
import type { Shot, Status } from "@/content/types";

const icons = { "en-ligne": Globe, realise: CircleCheck, "en-cours": LoaderCircle, futur: CircleDashed };
const tones = { "en-ligne": "text-cyan", realise: "text-soft", "en-cours": "text-blue", futur: "text-violet" };

export function StatusTag({ status, note }: { status: Status; note?: string }) {
  const Icon = icons[status];
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-1.5 text-[0.95rem] font-semibold ${tones[status]}`}>
      <Icon aria-hidden size={17} className="shrink-0" />
      <span>{statuses[status]}</span>
      {note && <span className="font-normal text-soft">({note})</span>}
    </span>
  );
}

export function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-md bg-raise px-2.5 py-1 text-[0.95rem]">{t}</li>
      ))}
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
    <div className="wrap rise pt-14 pb-10 md:pt-20 md:pb-14">
      <h1 className="text-4xl md:text-5xl">{title}</h1>
      {children && <p className="mt-5 max-w-2xl text-lg text-soft">{children}</p>}
    </div>
  );
}

/** Capture d'écran : deux tailles WebP générées par scripts/images.mjs. */
export function Screen({ shot, priority, sizes }: { shot: Shot; priority?: boolean; sizes: string }) {
  return (
    <img
      src={`/images/${shot.src}-1200.webp`}
      srcSet={`/images/${shot.src}-640.webp 640w, /images/${shot.src}-1200.webp 1200w`}
      sizes={sizes} width={1200} height={750} alt={shot.alt}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} 
      className="block aspect-[16/10] w-full object-cover object-top"
    />
  );
}

export function Contact() {
  return (
    <section className="border-t border-line bg-raise no-print">
      <div className="wrap flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl">Une question sur mon travail ?</h2>
          <p className="mt-2 text-soft">Je réponds volontiers aux échanges autour d&apos;un projet, d&apos;un stage ou d&apos;un sujet de recherche.</p>
        </div>
        <Link href="/contact/" className="btn btn-main shrink-0">Me contacter</Link>
      </div>
    </section>
  );
}
