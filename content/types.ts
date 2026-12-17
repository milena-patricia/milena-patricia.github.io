export type Category = "cyber" | "dev" | "devsecops" | "recherche" | "mobile";
export type Status = "en-ligne" | "realise" | "en-cours" | "futur";
export type Art = "logs" | "integrity" | "vanet" | "agents" | "veia" | "fires";

export type Shot = { src: string; alt: string; caption: string };

/** Produit distinct au sein d'une même famille (VEÏA, GeospatialXpress). */
export type Product = {
  name: string;
  kind: string;
  status: Status;
  description: string;
  groups: { title: string; items: string[] }[];
  tech?: string[];
  url?: string;
  shot?: Shot;
};

export type Project = {
  slug: string;
  name: string;
  context: string;
  kind: string;
  status: Status;
  /** Précision affichée à côté du statut. */
  statusNote?: string;
  categories: Category[];
  /** Une phrase pour les cartes et le référencement. */
  summary: string;
  description: string;
  problem?: string;
  role: string;
  work: { title: string; items: string[] }[];
  results?: { value: string; label: string }[];
  resultsNote?: string;
  tech?: string[];
  techLabel?: string;
  products?: Product[];
  url?: string;
  /** Texte du bouton, « Voir le site » par défaut. */
  urlLabel?: string;
  /** Capture réelle, sinon illustration. */
  shot?: Shot;
  art?: Art;
  note?: string;
};
