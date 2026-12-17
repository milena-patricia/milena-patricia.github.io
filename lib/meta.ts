import type { Metadata } from "next";
import { site } from "@/content/site";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = path === "/" ? `${site.name}, cybersécurité et développement` : `${title} | ${site.shortName}`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full, description, url: path, siteName: site.name, locale: "fr_FR", type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `Portfolio de ${site.name}` }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.png"] },
  };
}
