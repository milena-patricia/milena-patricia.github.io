/** Identité, coordonnées et réglages du site. Voir docs/MAINTENANCE.md. */
export const site = {
  name: "Milena Patricia NANA NGONGANG",
  firstNames: "Milena Patricia",
  lastName: "NANA NGONGANG",
  shortName: "Milena Nana",
  title: "Cybersécurité, intelligence artificielle et GRC",
  status: "Dernière année du cycle ingénieur informatique, spécialisation cybersécurité",
  intro:
    "J'audite des applications, j'ai travaillé sur un SIEM et sur l'intégrité des fichiers en milieu bancaire, et j'étudie comment l'IA peut aider à détecter les attaques et à y répondre.",
  description:
    "Milena Patricia NANA NGONGANG, future ingénieure en cybersécurité : sécurité applicative, SIEM, IA appliquée à la détection, gouvernance, risques et conformité.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://milena-patricia.github.io",

  // Coordonnées : mettre `null` pour masquer un élément partout sur le site.
  email: "nanamilena000@gmail.com" as string | null,
  linkedin: "https://www.linkedin.com/in/milena-nana-325776314/" as string | null,
  github: "https://github.com/milena-patricia" as string | null,

  // CV : déposer le PDF dans public/cv/ sous ce nom. Le bouton apparaît dès que le fichier existe.
  cvFile: "CV-Milena-Nana-Ngongang.pdf",

  // Formulaire : clé d'accès publique Web3Forms. `null` = le message s'ouvre dans la messagerie du visiteur.
  web3formsKey: null as string | null,
};

export const nav = [
  { href: "/projets/", label: "Travaux" },
  { href: "/parcours/", label: "Parcours" },
  { href: "/competences/", label: "Compétences" },
  { href: "/a-propos/", label: "À propos" },
];
