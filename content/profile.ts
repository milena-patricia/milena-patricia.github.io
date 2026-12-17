/** Expériences, compétences, formation, centres d'intérêt. */

export type Experience = {
  company: string;
  place?: string;
  role: string;
  /** Exemple : "Mars 2026 à aujourd'hui". `null` = rien n'est affiché. */
  period: string | null;
  summary: string;
  projects: string[];
};

export const experiences: Experience[] = [
  {
    company: "CBC",
    role: "Cybersécurité",
    period: null,
    summary:
      "Travaux sur des outils de sécurité en environnement bancaire : stockage et conservation des journaux du SIEM, surveillance de l'intégrité des fichiers.",
    projects: ["siem-logrhythm", "tripwire-fim"],
  },
  {
    company: "Gestion Bikam SARL",
    place: "Douala, Cameroun",
    role: "Développement et sécurité",
    period: null,
    summary:
      "Conception et sécurité de Kamship, en cours de développement. Responsable du frontend d'AvoPages, avec des interventions sur la sécurité et les performances.",
    projects: ["kamship", "avopages"],
  },
  {
    company: "Achats Bikam",
    place: "Canada",
    role: "Développement full stack et sécurité applicative",
    period: null,
    summary:
      "Développement de la marketplace, déploiement sur VPS et participation à l'audit de sécurité de la plateforme.",
    projects: ["achatsbikam"],
  },
  {
    company: "GeospatialXpress",
    role: "Conception et développement web",
    period: null,
    summary: "Réalisation de trois sites distincts : vitrine, vente et livraison.",
    projects: ["geospatialxpress"],
  },
];

/** `usedIn` renvoie aux projets où la compétence a servi. */
export const skills: { title: string; intro: string; items: string[]; usedIn: string[] }[] = [
  {
    title: "Cybersécurité",
    intro: "Auditer une application, surveiller un système, conserver les bonnes traces.",
    items: ["Application Security", "Security Auditing", "SIEM", "FIM", "OWASP Top 10", "OWASP ZAP", "Semgrep", "Gitleaks", "Linux Security", "Security Monitoring", "PCI DSS", "Gestion des risques"],
    usedIn: ["achatsbikam", "kamship", "siem-logrhythm", "tripwire-fim"],
  },
  {
    title: "Développement",
    intro: "Construire des applications web complètes, de l'interface à la base de données.",
    items: ["JavaScript", "React", "Next.js", "Laravel", "PHP", "Python", "HTML5", "CSS3", "MySQL", "Redis", "API REST"],
    usedIn: ["achatsbikam", "kamship", "avopages", "veia", "geospatialxpress"],
  },
  {
    title: "DevSecOps et infrastructure",
    intro: "Déployer, administrer des serveurs Linux et automatiser les vérifications.",
    items: ["Git", "GitHub", "GitHub Actions", "CI/CD", "Linux", "Ubuntu", "RHEL", "VPS", "NFS", "Déploiement d'applications"],
    usedIn: ["achatsbikam", "kamship", "siem-logrhythm"],
  },
  {
    title: "IA et recherche",
    intro: "Des sujets que j'étudie, au croisement de l'IA et de la sécurité.",
    items: ["IA appliquée à la cybersécurité", "Apprentissage automatique", "Apprentissage fédéré", "IA agentique", "Détection des comportements malveillants", "Réseaux VANET"],
    usedIn: ["vanet", "pfe-ia-agentique-soc"],
  },
];

export const education = {
  school: "Institut Universitaire de la Côte (IUC)",
  program: "Cycle ingénieur informatique, parcours 3iL France",
  speciality: "Spécialisation cybersécurité",
  level: "Dernière année",
  accreditation: "Formation accréditée CTI et reconnue EUR-ACE",
};

export type Certification = {
  name: string;
  detail: string;
  /** Nom d'un fichier déposé dans public/certificats/, ou `null`. */
  file: string | null;
};

export const certifications: Certification[] = [
  { name: "ETIAC 2026", detail: "Formation suivie et certification obtenue", file: null },
];

export const interests = [
  "Cybersecurity Engineering",
  "Application Security",
  "Secure Software Development",
  "Security Architecture",
  "SIEM et Security Monitoring",
  "DevSecOps",
  "Security Automation",
  "IA appliquée à la cybersécurité",
  "Recherche en cybersécurité",
];
