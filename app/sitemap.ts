import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { nav, site } from "@/content/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map((n) => n.href), "/contact/", ...projects.map((p) => `/projets/${p.slug}/`)].map((p) => ({ url: site.url + p }));
}
