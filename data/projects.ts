import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "minasa",
    kind: "Projet personnel",
    flagship: true,
    name: "Minassa",
    tagline:
      "Plateforme e-learning pour la préparation du baccalauréat tunisien : cours, exercices corrigés, quiz, classes virtuelles et salles de révision en temps réel.",
    objective:
      "Regrouper sur une seule plateforme tout ce qu'il faut pour préparer le baccalauréat tunisien, avec des espaces dédiés aux élèves, aux professeurs et aux administrateurs.",
    architecture: [
      { label: "Next.js", detail: "Interface web" },
      { label: "API Laravel", detail: "Backend" },
      { label: "MySQL", detail: "Base de données" },
    ],
    achievedLabel: "Fonctionnalités réalisées",
    achieved: [
      "Espaces élève, professeur et administrateur, avec authentification Laravel Sanctum",
      "Contenus organisés par section, matière et chapitre : cours, exercices corrigés et quiz interactifs",
      "Classes virtuelles intégrées avec Jitsi Meet, avec réservation des séances par les élèves",
      "Salles « Study With Me » : minuteur Pomodoro synchronisé, chat et notifications en temps réel (Laravel Reverb, WebSockets)",
      "Forum et gamification : points d'expérience, niveaux et badges",
      "Tableau de bord d'administration avec statistiques",
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Laravel 12", "MySQL", "Tailwind CSS", "Laravel Reverb", "WebSockets", "Jitsi Meet"],
    role: "Projet personnel que j'ai développé : interface Next.js, API Laravel et base de données.",
    contribution: [
      "Interface développée avec Next.js, React et TypeScript",
      "API développée avec Laravel et sécurisée avec Sanctum",
      "Fonctionnalités en temps réel avec Laravel Reverb",
      "Organisation des données dans MySQL",
    ],
    status: { label: "Version fonctionnelle", detail: "Les fonctionnalités présentées sont développées. Le code source est dans un dépôt privé." },
    captures: [
      { file: "Minassa_01_tableau_de_bord_eleve.png", title: "Tableau de bord de l'élève", description: "Matières de la section, cours disponibles, points d'expérience et niveau de progression." },
      { file: "Minassa_06_study_with_me.png", title: "Salles « Study With Me »", description: "Révision collaborative en temps réel, avec minuteur Pomodoro synchronisé et chat entre élèves." },
      { file: "Minassa_08_seances_de_cours.png", title: "Séances de cours en direct", description: "Réservation de séances animées par des professeurs, en classe virtuelle Jitsi Meet." },
    ],
    accent: "violet",
  },
  {
    slug: "smartdent",
    kind: "Projet personnel",
    name: "SmartDent",
    tagline: "Application full-stack de gestion de cabinet dentaire : rendez-vous, dossiers médicaux, paiements, schéma dentaire interactif et portail patient, déployable avec Docker.",
    objective:
      "Centraliser dans une application le travail quotidien d'un cabinet dentaire (accueil, soins, facturation, personnel), avec un accès adapté à chaque rôle : administrateur, dentiste, secrétaire et patient.",
    architecture: [
      { label: "React + Vite", detail: "Interface web" },
      { label: "API Laravel 11", detail: "Backend" },
      { label: "MySQL", detail: "Base de données" },
    ],
    achievedLabel: "Fonctionnalités réalisées",
    achieved: [
      "Authentification et gestion des rôles (administrateur, dentiste, secrétaire, patient)",
      "Gestion des patients et des rendez-vous, avec statuts et liste d'attente",
      "Dossiers médicaux, réservés aux dentistes et aux administrateurs",
      "Schéma dentaire interactif avec historique des modifications par dent",
      "Paiements et statistiques mensuelles ; génération de PDF (reçus, ordonnances, export du dossier)",
      "Tableau de bord : rendez-vous du jour, graphiques de rendez-vous et de revenus, taux d'occupation et d'absences",
      "Messagerie interne et notifications",
      "Gestion des employés, des plannings et des congés",
      "Portail patient : réservation et annulation de rendez-vous, factures, dossier, schéma dentaire",
      "Conteneurisation Docker et pipeline CI/CD GitHub Actions, avec registre d'images GHCR",
      "Déploiement automatisé avec pyinfra et supervision avec Uptime Kuma",
    ],
    technologies: ["Laravel 11", "React 18", "MySQL", "Docker", "GitHub Actions", "PHP", "Laravel Sanctum", "Spatie Permission", "Vite", "Tailwind CSS", "API REST"],
    role: "Projet personnel que j'ai développé : base de données, API Laravel et interface React.",
    contribution: [
      "Modélisation de la base de données (migrations Laravel)",
      "API REST avec accès limité selon le rôle de l'utilisateur",
      "Interface React connectée à l'API (Axios, React Query)",
      "Génération de documents PDF",
      "Mise en place de Docker, du pipeline CI/CD et du déploiement",
    ],
    skills: [
      "Contrôle d'accès par rôles",
      "Conception d'une API REST",
      "Liaison entre une interface React et une API",
      "Modélisation d'une base de données relationnelle",
    ],
    status: {
      label: "Prototype fonctionnel",
      detail:
        "Projet personnel d'apprentissage, avec des données de démonstration. Il n'est pas présenté comme un produit en service dans un cabinet.",
    },
    github: "https://github.com/wiem-arfaoui9/SmartDent",
    captures: [
      { file: "SmartDent_02_tableau_de_bord.png", title: "Tableau de bord du cabinet", description: "Patients, rendez-vous du jour, revenus du mois et graphiques mensuels." },
      { file: "SmartDent_05_schema_dentaire.png", title: "Schéma dentaire interactif", description: "État de chaque dent en notation FDI, avec l'historique des soins." },
      { file: "SmartDent_07_portail_patient.png", title: "Portail patient", description: "Rendez-vous, dossier médical, factures et prise de rendez-vous en ligne." },
    ],
    accent: "amber",
  },
  {
    slug: "siga",
    kind: "Stage",
    name: "SIGA",
    tagline: "Plateforme web de suivi des missions et des utilisateurs, réalisée en stage : affectation des missions, circuit de validation et tableau de bord statistique.",
    context: "Stage de janvier à février 2026 · SIGA (Système Informatique et Gestion Automatisée), Les Berges du Lac",
    objective:
      "Permettre à un administrateur de confier des missions à des agents et de suivre leur avancement jusqu'à la validation.",
    architecture: [
      { label: "Angular", detail: "Interface web" },
      { label: "API Spring Boot", detail: "Backend" },
      { label: "MySQL", detail: "Base de données" },
    ],
    achievedLabel: "Fonctionnalités de l'application",
    achieved: [
      "Connexion sécurisée avec des rôles Administrateur et Agent",
      "Gestion des utilisateurs par l'administrateur",
      "Création de missions avec date d'échéance, affectées à un agent",
      "Parcours de validation : l'agent termine sa mission, l'administrateur la valide ou la renvoie à corriger",
      "Tableau de bord de suivi des missions",
    ],
    technologies: ["Java", "Spring Boot", "Spring Security", "Angular", "MySQL", "API REST", "Git"],
    role: "Stagiaire développeur, au sein d'un binôme de développement.",
    contribution: [
      "Backend : module des missions (entité, repository, service et contrôleur REST : création, modification, suppression, consultation par utilisateur), avec accès limité selon le rôle",
      "Frontend Angular : écran de gestion des missions pour l'administrateur et écran « mes missions » pour l'agent",
      "Service Angular de communication avec l'API et protection des pages réservées à l'administrateur",
      "Travail en équipe avec Git et GitHub",
    ],
    skills: [
      "Développement d'une API REST avec Spring Boot",
      "Sécurisation des accès par rôle",
      "Consommation d'une API depuis Angular",
      "Collaboration sur un dépôt Git commun",
    ],
    status: {
      label: "Stage terminé",
      detail: "Stage effectué de janvier à février 2026. Le dépôt est partagé avec l'autre développeur du projet.",
    },
    github: "https://github.com/wiem-arfaoui9/Siga",
    // À n'ajouter dans /public/projets qu'avec l'accord de l'entreprise.
    captures: [
      { file: "SIGA_02_tableau_de_bord.png", title: "Tableau de bord", description: "Statistiques des missions, répartition des statuts et charge de travail par agent." },
      { file: "SIGA_03_missions.png", title: "Gestion des missions", description: "Affectation aux agents, suivi des échéances, validation ou renvoi en correction." },
      { file: "SIGA_06_mes_missions_agent.png", title: "Espace agent", description: "Missions de l'agent connecté, avec leur statut et leur échéance." },
    ],
    accent: "cyan",
  },
  {
    slug: "moodly-ai",
    kind: "Projet académique",
    name: "Moodly AI",
    tagline: "Application web d'analyse de sentiments : elle classe un texte (positif, négatif ou neutre), explique le résultat et en extrait les mots-clés.",
    context: "Projet SOA · ISET Zaghouan",
    objective: "Analyser automatiquement le sentiment d'un texte saisi par l'utilisateur, à l'aide de l'API Google Gemini.",
    architecture: [
      { label: "Angular", detail: "Interface web" },
      { label: "API Spring Boot", detail: "Backend" },
      { label: "Google Gemini", detail: "API d'IA" },
    ],
    achievedLabel: "Fonctionnalités de l'application",
    achieved: [
      "Analyse du sentiment d'un texte : positif, négatif ou neutre",
      "Explication du résultat et extraction des mots-clés",
      "Validation des textes saisis et gestion centralisée des erreurs",
    ],
    technologies: ["Java 17", "Spring Boot", "API REST", "Angular", "Google Gemini"],
    role: "Réalisation du backend.",
    contribution: [
      "API REST développée avec Spring Boot",
      "Connexion à l'API Google Gemini",
      "Validation des entrées et gestion des erreurs",
    ],
    status: { label: "Terminé", detail: "Projet réalisé dans le cadre du cours SOA." },
    captures: [
      { file: "MoodlyAI_01_analyse.png", title: "Analyse de sentiments", description: "Saisie du texte, puis affichage du sentiment, de l'explication et des mots-clés." },
    ],
    accent: "cyan",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
