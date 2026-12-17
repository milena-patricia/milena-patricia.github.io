/** Expériences, compétences, formation, centres d'intérêt. */

export type Experience = {
  company: string;
  place?: string;
  role: string;
  /** Exemple : "Mars à juin 2026". `null` = rien n'est affiché. */
  period: string | null;
  summary?: string;
  /** Thèmes de stage. */
  themes?: string[];
  projects?: string[];
};

export const experiences: Experience[] = [
  {
    company: "Commercial Bank-Cameroun",
    role: "Stages en cybersécurité",
    period: null,
    themes: ["Optimisation du SIEM LogRhythm", "Optimisation de Tripwire FIM"],
  },
  {
    company: "Gestion Bikam SARL",
    place: "Douala, Cameroun",
    role: "Sécurité et développement",
    period: null,
    summary: "Conception de Kamship, sécurité comprise. Développement du frontend d'AvoPages, avec des interventions sur la sécurité et les performances.",
    projects: ["kamship", "avopages"],
  },
  {
    company: "Achats Bikam",
    place: "Canada",
    role: "Sécurité applicative et développement full stack",
    period: null,
    summary: "Participation à l'audit de sécurité de la plateforme, développement de la marketplace et déploiement.",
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
    items: ["Application Security", "Security Auditing", "SIEM", "FIM", "Security Monitoring", "OWASP Top 10", "Burp Suite", "OWASP ZAP", "Semgrep", "Gitleaks", "Linux Security"],
    usedIn: ["achatsbikam", "kamship", "avopages"],
  },
  {
    title: "Gouvernance, risques et conformité",
    intro: "Identifier les risques, les traiter avec méthode et répondre aux exigences.",
    items: ["ISO 27001", "ISO 27005", "EBIOS RM", "Gestion des risques", "PCI DSS", "COBAC", "Documentation d'audit", "Gouvernance de l'IA"],
    usedIn: ["achatsbikam", "pfe-ia-agentique-soc"],
  },
  {
    title: "Intelligence artificielle",
    intro: "Des sujets que j'étudie, au service de la détection et de la réponse aux incidents.",
    items: ["IA appliquée à la cybersécurité", "Apprentissage automatique", "Apprentissage fédéré", "IA agentique", "Détection des comportements malveillants", "Réseaux VANET"],
    usedIn: ["vanet", "pfe-ia-agentique-soc"],
  },
  {
    title: "DevSecOps et infrastructure",
    intro: "Déployer, administrer des serveurs Linux et automatiser les vérifications.",
    items: ["GitHub Actions", "CI/CD", "Linux", "Ubuntu", "RHEL", "VPS", "NFS", "Git", "GitHub"],
    usedIn: ["achatsbikam", "kamship"],
  },
  {
    title: "Développement",
    intro: "Savoir construire une application aide à savoir où elle peut céder.",
    items: ["Python", "JavaScript", "React", "Next.js", "Laravel", "PHP", "MySQL", "Redis", "API REST", "HTML5", "CSS3"],
    usedIn: ["achatsbikam", "kamship", "avopages", "veia", "geospatialxpress", "firesync-237"],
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
  "Security Engineering", "Application Security", "SIEM et Security Monitoring", "Gouvernance, risques et conformité",
  "IA appliquée à la cybersécurité", "Gouvernance de l'IA", "Security Architecture", "DevSecOps et automatisation", "Recherche en cybersécurité",
];
