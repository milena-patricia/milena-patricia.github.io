import type { Category, Project, Status } from "./types";

export const categories: { id: Category; label: string }[] = [
  { id: "cyber", label: "Cybersécurité" },
  { id: "dev", label: "Développement logiciel" },
  { id: "devsecops", label: "DevSecOps" },
  { id: "recherche", label: "Recherche et IA" },
  { id: "mobile", label: "Applications mobiles" },
];

export const statuses: Record<Status, string> = {
  "en-ligne": "En ligne",
  realise: "Réalisé",
  "en-cours": "En cours",
  futur: "Projet futur, non commencé",
};

/** L'ordre du tableau est l'ordre d'affichage. */
export const projects: Project[] = [
  {
    slug: "achatsbikam",
    name: "AchatsBikam",
    context: "Achats Bikam, Canada",
    kind: "Marketplace B2B",
    status: "en-ligne",
    categories: ["dev", "cyber", "devsecops"],
    summary:
      "Plateforme de commerce B2B entre acheteurs et fournisseurs, développée avec React et Laravel, puis auditée.",
    description:
      "AchatsBikam est une plateforme de commerce B2B qui met en relation des acheteurs et des fournisseurs.",
    problem:
      "Réunir trois publics (administrateur, fournisseur, client) et des abonnements payants sur une même plateforme, tout en sachant précisément ce qui est exposé et ce qui reste à corriger.",
    role: "Développement full stack, déploiement et participation à l'amélioration de la sécurité.",
    work: [
      {
        title: "Développement",
        items: [
          "Interface en React et backend en Laravel",
          "Conception et exploitation de la base MySQL, utilisation de Redis",
          "Espaces administrateur, fournisseur et client, avec leurs fonctionnalités métier",
          "Gestion des abonnements avec Stripe",
        ],
      },
      {
        title: "Déploiement",
        items: ["Mise en ligne sur un VPS Linux", "Gestion des environnements de staging et de production"],
      },
      {
        title: "Sécurité",
        items: [
          "Audit statique du code avec Semgrep",
          "Recherche de secrets exposés avec Gitleaks",
          "Tests dynamiques avec OWASP ZAP",
          "Inventaire des routes de l'API et analyse des vulnérabilités",
          "Documentation des résultats et identification des points à corriger",
        ],
      },
    ],
    results: [
      { value: "166", label: "routes API inventoriées" },
      { value: "0", label: "vulnérabilité critique" },
      { value: "0", label: "vulnérabilité élevée" },
      { value: "3", label: "moyennes" },
      { value: "3", label: "faibles" },
      { value: "1", label: "information" },
    ],
    resultsNote: "Niveaux de vulnérabilité relevés lors du dernier audit dynamique (DAST).",
    tech: ["React", "Laravel", "PHP", "MySQL", "Redis", "Stripe", "Linux", "GitHub", "Semgrep", "Gitleaks", "OWASP ZAP"],
    url: "https://achatsbikam.com",
    shot: {
      src: "achatsbikam",
      alt: "Page d'accueil du site AchatsBikam",
      caption: "Page d'accueil d'achatsbikam.com, décembre 2026",
    },
  },
  {
    slug: "kamship",
    name: "Kamship",
    context: "Gestion Bikam SARL, Douala, Cameroun",
    kind: "Transport et location d'engins",
    status: "en-cours",
    statusNote: "En développement, pas encore en production",
    categories: ["dev", "cyber", "devsecops"],
    summary:
      "Plateforme de transport de marchandises, de livraison en ville et de location d'engins au Cameroun. Je conçois l'ensemble, sécurité comprise.",
    description:
      "Kamship met en relation des personnes qui ont quelque chose à transporter et des transporteurs, des livreurs et des loueurs d'engins lourds au Cameroun.",
    problem:
      "Faire travailler ensemble des gens qui ne se connaissent pas : il faut vérifier les transporteurs, protéger les coordonnées et prouver que la marchandise a bien été remise.",
    role: "Conception et développement de l'ensemble de la plateforme, y compris sa sécurité.",
    work: [
      {
        title: "Déjà développé",
        items: [
          "Site public, inscription et connexion par code à usage unique",
          "Demandes de transport, offres, contre-offres et réservation",
          "Suivi de mission par étapes, avec photo de chargement et code de livraison",
          "Livraison en ville et suivi sur carte, position partagée avec l'accord du prestataire",
          "Paiement simulé en bac à sable, sans argent réel",
        ],
      },
      {
        title: "Sécurité mise en place",
        items: [
          "Double authentification pour les comptes de l'équipe",
          "Contrôle d'accès vérifié par des tests automatiques sur les routes de l'API",
          "Limitation du nombre de tentatives sur les actions sensibles",
          "Journal d'audit chaîné, pour repérer une modification après coup",
          "Suivi visible seulement par le client et le prestataire concernés",
        ],
      },
      {
        title: "Reste à faire",
        items: [
          "Paiement réel avec les opérateurs",
          "Envoi des SMS et messages WhatsApp",
          "Calendrier de disponibilité des véhicules",
          "Revue de sécurité, puis mise en production",
        ],
      },
    ],
    results: [
      { value: "97", label: "tests de l'API" },
      { value: "54", label: "tests de parcours complets" },
    ],
    resultsNote: "État du projet au 10 décembre 2026.",
    tech: ["Next.js", "React", "Tailwind CSS", "Laravel", "PHP", "MySQL", "Playwright", "GitHub Actions"],
    url: "https://staging.kamship.co",
    urlLabel: "Voir la préproduction",
    shot: {
      src: "kamship",
      alt: "Page d'accueil de Kamship en préproduction",
      caption: "Version de préproduction, avec des données de démonstration, décembre 2026",
    },
  },
  {
    slug: "avopages",
    name: "AvoPages",
    context: "Gestion Bikam SARL, Douala, Cameroun",
    kind: "Marketplace B2B",
    status: "en-ligne",
    categories: ["dev", "cyber"],
    summary:
      "Marketplace B2B panafricaine. Je suis responsable du frontend et j'interviens sur la sécurité et les performances.",
    description:
      "AvoPages réunit un annuaire professionnel et une marketplace B2B. La plateforme est développée en équipe.",
    problem: "Proposer une interface claire et rapide sur une plateforme riche en contenu.",
    role: "Responsable du développement frontend, avec des interventions sur la sécurité et les performances. Le backend est développé par Salim.",
    work: [
      {
        title: "Frontend",
        items: [
          "Conception des interfaces utilisateur",
          "Développement avec Next.js et intégration",
          "Participation à l'amélioration de l'expérience utilisateur",
        ],
      },
      {
        title: "Performances et sécurité",
        items: [
          "Analyse des performances",
          "Travail sur le cache et mise en place du lazy loading",
          "Intervention sur la sécurité de l'application",
        ],
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "GitHub"],
    url: "https://avopages.com",
    shot: {
      src: "avopages",
      alt: "Page d'accueil du site AvoPages",
      caption: "Page d'accueil d'avopages.com, décembre 2026",
    },
  },
  {
    slug: "siem-logrhythm",
    name: "Optimisation du SIEM LogRhythm",
    context: "CBC",
    kind: "Expérience professionnelle en milieu bancaire",
    status: "realise",
    categories: ["cyber"],
    summary:
      "Diagnostic de stockage et migration d'environ 1,7 To d'archives de journaux, en tenant compte de PCI DSS et COBAC.",
    description:
      "Travaux d'optimisation d'une infrastructure SIEM LogRhythm : administration de l'infrastructure de sécurité, gestion des journaux et gouvernance de leur conservation.",
    problem:
      "Un SIEM n'est utile que s'il a la place de conserver ses journaux. Il fallait comprendre la saturation du stockage et déplacer les archives inactives en respectant les durées de conservation exigées.",
    role: "Analyse, préparation du stockage d'archivage et migration des données.",
    work: [
      {
        title: "Analyse",
        items: [
          "Analyse de la capacité de stockage et diagnostic de saturation",
          "Analyse des archives inactives",
          "Étude des politiques de conservation des journaux",
          "Prise en compte des exigences PCI DSS et COBAC",
        ],
      },
      {
        title: "Migration",
        items: [
          "Préparation d'un espace d'archivage sur un serveur RHEL",
          "Migration des données vers un stockage NFS",
          "Organisation des archives",
        ],
      },
    ],
    results: [{ value: "≈ 1,7 To", label: "de données migrées vers le stockage d'archivage" }],
    tech: ["LogRhythm SIEM", "RHEL", "Linux", "NFS", "PCI DSS", "COBAC"],
    art: "logs",
    note: "Aucune donnée interne, adresse ou configuration n'est publiée ici, par respect de la confidentialité.",
  },
  {
    slug: "tripwire-fim",
    name: "Surveillance d'intégrité avec Tripwire",
    context: "CBC",
    kind: "Expérience professionnelle en milieu bancaire",
    status: "realise",
    categories: ["cyber"],
    summary: "Travaux sur la surveillance de l'intégrité des fichiers (FIM) avec Tripwire Axon, sur un environnement de test RHEL.",
    description:
      "La surveillance d'intégrité signale les fichiers modifiés sur un système. Ces travaux portaient sur la solution Tripwire Axon.",
    problem: "Intervenir sur un outil de surveillance demande un environnement de test séparé.",
    role: "Intervention sur Tripwire Axon et préparation de l'environnement de test.",
    work: [
      {
        title: "Réalisations",
        items: [
          "Intervention sur Tripwire Axon",
          "Préparation d'un environnement de test sur un serveur RHEL",
          "Travaux relatifs à la surveillance de l'intégrité des systèmes",
        ],
      },
    ],
    tech: ["Tripwire Axon", "FIM", "RHEL", "Linux"],
    art: "integrity",
    note: "Aucune donnée interne, adresse ou configuration n'est publiée ici, par respect de la confidentialité.",
  },
  {
    slug: "veia",
    name: "VEÏA",
    context: "Deux produits distincts",
    kind: "Vente, livraison et géolocalisation",
    status: "en-cours",
    categories: ["dev", "mobile"],
    summary:
      "Deux produits séparés : une plateforme web de vente et de livraison, et une application Android de suivi d'équipements GPS.",
    description:
      "VEÏA regroupe deux logiciels indépendants que je développe : une boutique en ligne avec gestion des livraisons, et une application mobile de géolocalisation.",
    role: "Conception et développement des deux produits.",
    work: [],
    products: [
      {
        name: "Plateforme web de vente et de livraison",
        kind: "Site e-commerce",
        status: "en-cours",
        description:
          "Les clients consultent les produits et commandent en ligne, puis paient à la livraison ou en boutique. Chaque public a son espace.",
        groups: [
          {
            title: "Espace client",
            items: ["Catalogue et passage de commande", "Compte et historique", "Suivi de la commande étape par étape"],
          },
          {
            title: "Espace administrateur",
            items: ["Gestion des commandes, produits et boutiques", "Gestion des clients et des livreurs", "Carte de supervision des livraisons"],
          },
          {
            title: "Espace livreur",
            items: ["Interface dédiée aux livraisons", "Partage de la position pendant le service"],
          },
        ],
        tech: ["React", "Vite", "Leaflet", "Laravel", "PHP", "MySQL"],
      },
      {
        name: "Application Android de géolocalisation",
        kind: "Application mobile",
        status: "en-cours",
        description:
          "Application indépendante de la boutique, pour gérer ses équipements GPS et consulter leur position.",
        groups: [
          {
            title: "Parcours",
            items: ["Écran de démarrage et quatre écrans de présentation", "Inscription et connexion par numéro de téléphone"],
          },
          {
            title: "Équipements",
            items: ["Liste des traceurs et de leur état", "Niveau de batterie", "Dernière position connue"],
          },
          {
            title: "Mise à l'essai",
            items: ["Génération de l'APK", "Installation et tests sur un téléphone Android"],
          },
        ],
      },
    ],
    art: "veia",
  },
  {
    slug: "geospatialxpress",
    name: "GeospatialXpress",
    context: "GeospatialXpress (GSX)",
    kind: "Trois sites pour une entreprise de géomatique",
    status: "realise",
    categories: ["dev"],
    summary: "Trois réalisations web distinctes pour la même entreprise : site vitrine, site de vente et site de livraison.",
    description: "GeospatialXpress propose des services de géomatique. J'ai réalisé trois sites distincts pour cette entreprise.",
    role: "Conception des interfaces et développement des trois sites.",
    work: [],
    products: [
      {
        name: "Site vitrine",
        kind: "Site institutionnel",
        status: "en-ligne",
        description: "Présente l'entreprise et ses activités.",
        groups: [
          {
            title: "Travaux",
            items: ["Conception de l'interface", "Développement du site", "Mise en ligne et livraison au client"],
          },
        ],
        tech: ["HTML5", "CSS3", "JavaScript", "PHP"],
        url: "https://gsx.cm",
        shot: {
          src: "gsx",
          alt: "Page d'accueil du site vitrine GeospatialXpress",
          caption: "Page d'accueil de gsx.cm, décembre 2026",
        },
      },
      {
        name: "Site de vente",
        kind: "Plateforme web",
        status: "realise",
        description: "Destiné à la vente des produits et services de l'entreprise.",
        groups: [
          {
            title: "Travaux",
            items: ["Réalisation de l'interface utilisateur", "Développement de l'interface de vente", "Intégration des fonctionnalités prévues"],
          },
        ],
      },
      {
        name: "Site de livraison",
        kind: "Plateforme web",
        status: "realise",
        description: "Dédié aux activités de livraison de l'entreprise.",
        groups: [
          {
            title: "Travaux",
            items: ["Conception de l'expérience utilisateur", "Développement de l'interface", "Intégration des fonctionnalités de livraison"],
          },
        ],
      },
    ],
    shot: {
      src: "gsx",
      alt: "Page d'accueil du site vitrine GeospatialXpress",
      caption: "Page d'accueil de gsx.cm, décembre 2026",
    },
  },
  {
    slug: "firesync-237",
    name: "PyroHarmony, équipe FireSync 237",
    context: "NASA Space Apps Challenge 2026, Douala",
    kind: "Hackathon international",
    status: "realise",
    statusNote: "Top 10",
    categories: ["dev", "recherche"],
    summary: "Harmoniser les feux détectés par deux capteurs satellites de la NASA. Projet d'équipe classé dans le top 10.",
    description:
      "PyroHarmony rapproche les points chauds relevés par les capteurs satellites MODIS et VIIRS, avec un focus sur Douala et le Cameroun.",
    problem:
      "VIIRS, ajouté en 2012, détecte bien plus de feux que MODIS. Additionner les deux fait croire à une explosion des incendies cette année-là.",
    role: "Membre d'une équipe de six personnes, avec un profil développement web et cybersécurité.",
    work: [
      {
        title: "Travail de l'équipe",
        items: [
          "Filtrage des feux de la zone étudiée",
          "Correction de la mesure selon l'angle de visée du satellite",
          "Rapprochement des détections distantes de moins d'un kilomètre",
          "Un seul événement conservé par incendie",
        ],
      },
      {
        title: "Interfaces du projet",
        items: ["Tableau de bord interactif", "Site de présentation", "Vue 3D de Douala"],
      },
    ],
    results: [
      { value: "Top 10", label: "pendant le hackathon" },
      { value: "26 ans", label: "de données réunies en une série continue" },
      { value: "3,5 M", label: "de feux détectés au Cameroun" },
    ],
    resultsNote: "Résultats collectifs, présentés par l'équipe à la fin du challenge.",
    tech: ["Python", "FastAPI", "Pandas", "Chart.js", "Leaflet", "Three.js", "MapLibre GL"],
    techLabel: "Technologies du projet",
    art: "fires",
  },
  {
    slug: "vanet",
    name: "Détection collaborative d'attaques dans les réseaux VANET",
    context: "Projet tutoré",
    kind: "Recherche académique",
    status: "en-cours",
    categories: ["recherche", "cyber"],
    summary: "Repérer les véhicules malveillants dans un réseau, par apprentissage fédéré respectueux de la vie privée.",
    description:
      "Thème complet : « Détection collaborative des attaques et des comportements malveillants dans les réseaux VANET par apprentissage fédéré respectueux de la vie privée. »",
    problem:
      "Des véhicules connectés s'échangent des alertes. Comment repérer ceux qui mentent sans centraliser les données de tous les conducteurs ?",
    role: "Cadrage du sujet, recherche bibliographique et analyse comparative.",
    work: [
      {
        title: "Travaux engagés",
        items: [
          "Définition du thème et cadrage du périmètre",
          "Recherche, sélection et analyse d'articles scientifiques",
          "Élaboration d'une revue de littérature comparative",
          "Exploration du jeu de données VeReMi Extension",
        ],
      },
      {
        title: "Attaques étudiées",
        items: ["Attaques Sybil", "Attaques par trou noir", "Déni de service (DoS)", "Fausses alertes d'accident"],
      },
      {
        title: "Objectifs",
        items: [
          "Étudier les réseaux véhiculaires et leurs mécanismes de détection",
          "Explorer l'apprentissage fédéré et la protection de la vie privée",
          "Comparer les approches existantes",
        ],
      },
    ],
    art: "vanet",
    note: "Recherche en cours : aucun résultat expérimental ni prototype à ce stade.",
  },
  {
    slug: "pfe-ia-agentique-soc",
    name: "IA agentique sécurisée pour un SOC bancaire",
    context: "Projet de fin d'études envisagé pour 2027",
    kind: "Projet futur",
    status: "futur",
    categories: ["recherche", "cyber"],
    summary: "Orchestrer la réponse aux incidents avec des agents d'IA, sous validation humaine obligatoire.",
    description:
      "Thème envisagé : « Conception et gouvernance d'une couche d'IA agentique sécurisée pour l'orchestration de la réponse aux incidents dans un SOC bancaire. »",
    problem: "Comment automatiser une partie du traitement des incidents sans retirer la décision aux analystes ?",
    role: "Une ambition personnelle et académique. Le travail n'a pas encore commencé.",
    work: [
      {
        title: "Objectifs envisagés",
        items: [
          "Concevoir une architecture d'IA agentique sécurisée et des agents spécialisés",
          "Analyser et qualifier les alertes de sécurité",
          "Automatiser certaines étapes et orchestrer la réponse aux incidents",
          "Rendre la validation humaine obligatoire",
          "Développer un prototype, puis évaluer sa sécurité et sa fiabilité",
        ],
      },
    ],
    tech: ["Python", "LangGraph", "FastAPI", "React", "PostgreSQL", "Docker"],
    techLabel: "Technologies envisagées",
    art: "agents",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
