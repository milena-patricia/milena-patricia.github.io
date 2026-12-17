/** Identité, coordonnées et réglages du site. Voir docs/MAINTENANCE.md. */
export const site = {
  name: "Milena Patricia NANA NGONGANG",
  firstNames: "Milena Patricia",
  lastName: "NANA NGONGANG",
  shortName: "Milena Nana",
  title: "Cybersecurity Engineer | Software Developer",
  status: "Étudiante en dernière année du cycle ingénieur informatique, spécialisation cybersécurité",
  intro:
    "Je conçois et développe des solutions numériques en combinant ingénierie logicielle, sécurité des systèmes et automatisation. Ce site rassemble mon travail, son avancement et ce que j'apprends en chemin.",
  description:
    "Portfolio de Milena Patricia NANA NGONGANG, future ingénieure en informatique spécialisée en cybersécurité : projets de développement, sécurité applicative, SIEM et recherche.",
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
  { href: "/projets/", label: "Projets" },
  { href: "/experience/", label: "Expérience" },
  { href: "/competences/", label: "Compétences" },
  { href: "/recherche/", label: "Recherche" },
  { href: "/certifications/", label: "Formation" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];
