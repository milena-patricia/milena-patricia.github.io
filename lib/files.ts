import { existsSync } from "node:fs";
import path from "node:path";
import { site } from "@/content/site";

/** Vérifié au moment du build : aucun lien ne peut pointer vers un fichier absent. */
export const publicFile = (folder: string, name: string | null) =>
  name && existsSync(path.join(process.cwd(), "public", folder, name)) ? `/${folder}/${name}` : null;

export const cvUrl = () => publicFile("cv", site.cvFile);
