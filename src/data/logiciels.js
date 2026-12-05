// src/data/logiciels.js

const presentationData = [
  {
    titre: "Présentation générale",
    contenu:
      "Skript Draft est une application de bureau gratuite et open source pensée pour l'écriture manuscrite et l'annotation sur PC, Mac et Linux. Conçue pour offrir la réactivité d'un véritable cahier papier, elle combine des réglages d'écriture avancés (lissage de trait en temps réel, simulation de pression, grille d'alignement) avec un export PDF haute précision.",
  },
  {
    titre: "Un studio d'écriture complet et configurable",
    contenu:
      "Chaque outil dispose d'un panneau de réglages dédiés permettant d'adapter l'interface à votre usage :",
    points: [
      "Quatre outils de tracé : Stylo (trait net et précis), Crayon (texture granuleuse), Feutre (opacité et largeur adaptatives) et Surligneur (encre translucide qui ne masque pas le texte).",
      "Lissage du trait en temps réel : un algorithme de stabilisation ajustable qui corrige les micro-tremblements à la souris comme au stylet.",
      "Réglages complets de plume : épaisseur fine, sensibilité à la pression, angle de calligraphie et palette de couleurs personnalisable.",
      "Trois modes de gomme : gomme de trait (supprime un tracé entier au survol), gomme de précision (efface par zone) et effacement complet de la page.",
    ],
  },
  {
    titre: "Trois environnements de travail dédiés",
    contenu:
      "Basculez à tout moment entre trois espaces adaptés à la prise de notes, au brouillon ou à la mise en page :",
    points: [
      "Mode Feuille : pages format A4 configurables (feuille blanche, lignée, petits carreaux 5×5 mm ou grands carreaux Seyès avec marge rouge), ajout illimité de pages et export PDF multi-pages.",
      "Mode Tableau : canevas infini avec zoom fluide et déplacement libre pour vos schémas, cartes mentales et brainstorming.",
      "Mode Double page : affichage côte à côte de deux feuilles pour relire un brouillon tout en rédigeant au propre.",
    ],
  },
  {
    titre: "Productivité, sécurité et respect de la vie privée",
    contenu:
      "Skript Draft fonctionne intégralement en local sur votre machine, sans création de compte ni télémétrie :",
    points: [
      "Sauvegarde automatique en arrière-plan et format de projet natif (.skript) conservant tous vos tracés vectoriels.",
      "Import d'images et de documents PDF existants pour les annoter directement à la main.",
      "Système d'historique Annuler / Rétablir illimité et raccourcis clavier personnalisables.",
      "Application multiplateforme légère disponible avec installeur ou en version portable sans installation.",
    ],
  },
];

const changelogsData = [
  {
    version: "1.3.1",
    date: "5 décembre 2026",
    nom: "Seyès",
    resume:
      "Correctif de stabilité sur la gestion des grilles Seyès, l'export PDF haute définition et la sauvegarde automatique.",
    nouveautes: [
      "Correction d'un décalage d'alignement des interlignes Seyès lors du zoom arrière en mode Feuille.",
      "Amélioration de la netteté des traits vectoriels lors de l'exportation au format PDF multi-pages.",
      "Résolution d'un blocage rare de la sauvegarde automatique lors de la fermeture rapide de l'application.",
      "Optimisation de la consommation mémoire sur les documents contenant plus de 30 pages annotées.",
    ],
    categories: {
      améliorations: [
        "Netteté accrue des traits vectoriels lors de l'export PDF multi-pages.",
        "Réduction de l'empreinte mémoire sur les cahiers volumineux.",
      ],
      corrections: [
        "Alignement exact des interlignes Seyès quel que soit le niveau de zoom.",
        "Fiabilisation de la sauvegarde automatique à la fermeture.",
      ],
    },
  },
  {
    version: "1.3.0",
    date: "28 novembre 2026",
    nom: "Seyès",
    resume:
      "Introduction des réglages de papier Seyès (grands carreaux), du mode Double page et de nouveaux contrôles de plume.",
    nouveautes: [
      "Ajout du réglure Seyès (grands carreaux avec marge rouge) et des petits carreaux 5×5 mm en mode Feuille.",
      "Nouveau mode d'affichage Double page pour consulter et annoter deux feuilles côte à côte.",
      "Ajout du réglage d'angle de plume et amélioration du lissage de trait en temps réel.",
      "Nouveau sélecteur rapide de couleurs favorites dans la barre d'outils flottante.",
    ],
    categories: {
      nouveautes: [
        "Papier grands carreaux Seyès avec marge rouge et petits carreaux 5×5 mm.",
        "Mode Double page côte à côte.",
        "Réglage d'angle de plume et palette rapide de couleurs favorites.",
      ],
      améliorations: [
        "Algorithme de lissage de trait plus fluide à la souris comme au stylet.",
      ],
    },
  },
  {
    version: "1.2.1",
    date: "14 novembre 2026",
    nom: "Skript",
    resume:
      "Amélioration de la détection des tablettes graphiques sous Windows et macOS et correctifs sur l'outil Surligneur.",
    nouveautes: [
      "Meilleure prise en charge de la courbe de pression des stylets Wacom, Huion et XP-Pen.",
      "Correction du rendu de superposition du Surligneur sur les fonds lignés et quadrillés.",
      "Ajout du raccourci clavier Ctrl+Shift+E pour exporter directement le document courant en PDF.",
    ],
    categories: {
      améliorations: [
        "Courbe de pression affinée pour les tablettes graphiques Wacom, Huion et XP-Pen.",
        "Nouveau raccourci clavier Ctrl+Shift+E pour l'export PDF.",
      ],
      corrections: [
        "Rendu translucide du Surligneur corrigé sur les papiers quadrillés et lignés.",
      ],
    },
  },
  {
    version: "1.2.0",
    date: "2 novembre 2026",
    nom: "Skript",
    resume:
      "Arrivée de l'importation et de l'annotation de fichiers PDF et images, ainsi que des versions portables.",
    nouveautes: [
      "Importation de fichiers PDF multi-pages et d'images (PNG, JPG, WebP) directement sur vos feuilles.",
      "Ajout du mode Tableau infini avec navigation panoramique fluide et mini-carte.",
      "Publication des éditions portables (sans installation) pour Windows et Linux.",
      "Ajout de la gomme de précision par zone en complément de la gomme de trait.",
    ],
    categories: {
      nouveautes: [
        "Import et annotation directe de fichiers PDF et images.",
        "Mode Tableau infini avec déplacement libre.",
        "Versions portables Windows et Linux sans installation.",
        "Gomme de précision par zone.",
      ],
    },
  },
  {
    version: "1.1.0",
    date: "18 octobre 2026",
    nom: "Skript",
    resume:
      "Refonte de l'interface sombre, ajout du format de sauvegarde natif .skript et du lissage de trait.",
    nouveautes: [
      "Nouveau format de fichier natif .skript permettant de sauvegarder et rouvrir vos cahiers complets.",
      "Introduction du stabilisateur de trait ajustable (0 à 100 %) pour une écriture fluide à la souris.",
      "Nouvelle interface sombre à contraste doux conçue pour les longues sessions d'écriture.",
      "Ajout des outils Crayon et Feutre aux côtés du Stylo.",
    ],
    categories: {
      nouveautes: [
        "Format de fichier natif .skript.",
        "Stabilisateur de trait ajustable de 0 à 100 %.",
        "Outils Crayon et Feutre.",
      ],
      améliorations: [
        "Interface sombre repensée pour réduire la fatigue visuelle.",
      ],
    },
  },
  {
    version: "1.0.0",
    date: "1 octobre 2026",
    nom: "Skript",
    resume:
      "Première version publique stable de Skript Draft pour Windows, macOS et Linux.",
    nouveautes: [
      "Moteur de dessin vectoriel fluide avec outil Stylo, Surligneur et Gomme de trait.",
      "Mode Feuille A4 blanche ou lignée avec ajout de pages et export PDF.",
      "Historique Annuler / Rétablir complet et fonctionnement 100 % hors ligne.",
    ],
    categories: {
      nouveautes: [
        "Moteur vectoriel temps réel (Stylo, Surligneur, Gomme de trait).",
        "Mode Feuille A4 et export PDF.",
        "Fonctionnement 100 % local et hors ligne.",
      ],
    },
  },
];

const telechargementsParOS = [
  {
    os: "Windows",
    architecture: "64-bit (Windows 10 / 11)",
    icone: "windows",
    installateur: {
      nom: "Installeur Windows (.exe)",
      fichier: "Skript-Draft-Setup-1.3.1.exe",
      taille: "78 Mo",
      url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-Setup-1.3.1.exe",
    },
    portable: {
      nom: "Version Portable (.exe)",
      fichier: "Skript-Draft-1.3.1-Portable.exe",
      taille: "76 Mo",
      url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-Portable.exe",
    },
  },
  {
    os: "macOS",
    architecture: "Apple Silicon (M1/M2/M3/M4) & Intel",
    icone: "macos",
    installateur: {
      nom: "Image disque macOS (.dmg)",
      fichier: "Skript-Draft-1.3.1-universal.dmg",
      taille: "92 Mo",
      url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-universal.dmg",
    },
    portable: {
      nom: "Archive ZIP macOS (.zip)",
      fichier: "Skript-Draft-1.3.1-mac.zip",
      taille: "89 Mo",
      url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-mac.zip",
    },
  },
  {
    os: "Linux",
    architecture: "x86_64 (Ubuntu, Debian, Fedora, Arch)",
    icone: "linux",
    installateur: {
      nom: "Paquet Debian / Ubuntu (.deb)",
      fichier: "skript-draft_1.3.1_amd64.deb",
      taille: "74 Mo",
      url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/skript-draft_1.3.1_amd64.deb",
    },
    portable: {
      nom: "AppImage universelle (.AppImage)",
      fichier: "Skript-Draft-1.3.1.AppImage",
      taille: "82 Mo",
      url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1.AppImage",
    },
  },
];

const archivesData = [
  {
    version: "1.3.1",
    date: "5 décembre 2026",
    nom: "Seyès",
    actuelle: true,
    note: "Version stable recommandée — Correctifs Seyès & export PDF.",
    releaseUrl: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.3.1",
    fichiers: [
      { label: "Windows (Installeur .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-Setup-1.3.1.exe" },
      { label: "Windows (Portable .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-Portable.exe" },
      { label: "macOS (.dmg)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-universal.dmg" },
      { label: "Linux (.AppImage)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1.AppImage" },
      { label: "Linux (.deb)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/skript-draft_1.3.1_amd64.deb" },
    ],
  },
  {
    version: "1.3.0",
    date: "28 novembre 2026",
    nom: "Seyès",
    actuelle: false,
    note: "Grands carreaux Seyès, mode Double page et réglages de plume.",
    releaseUrl: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.3.0",
    fichiers: [
      { label: "Windows (Installeur .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-Setup-1.3.0.exe" },
      { label: "macOS (.dmg)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-1.3.0-universal.dmg" },
      { label: "Linux (.AppImage)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-1.3.0.AppImage" },
    ],
  },
  {
    version: "1.2.1",
    date: "14 novembre 2026",
    nom: "Skript",
    actuelle: false,
    note: "Courbe de pression stylets et correctifs Surligneur.",
    releaseUrl: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.2.1",
    fichiers: [
      { label: "Windows (Installeur .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.1/Skript-Draft-Setup-1.2.1.exe" },
      { label: "macOS (.dmg)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.1/Skript-Draft-1.2.1-universal.dmg" },
      { label: "Linux (.AppImage)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.1/Skript-Draft-1.2.1.AppImage" },
    ],
  },
  {
    version: "1.2.0",
    date: "2 novembre 2026",
    nom: "Skript",
    actuelle: false,
    note: "Annotation de PDF, mode Tableau infini et versions portables.",
    releaseUrl: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.2.0",
    fichiers: [
      { label: "Windows (Installeur .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.0/Skript-Draft-Setup-1.2.0.exe" },
      { label: "macOS (.dmg)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.0/Skript-Draft-1.2.0-universal.dmg" },
      { label: "Linux (.AppImage)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.0/Skript-Draft-1.2.0.AppImage" },
    ],
  },
  {
    version: "1.1.0",
    date: "18 octobre 2026",
    nom: "Skript",
    actuelle: false,
    note: "Format natif .skript, lissage de trait et interface sombre.",
    releaseUrl: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.1.0",
    fichiers: [
      { label: "Windows (Installeur .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.1.0/Skript-Draft-Setup-1.1.0.exe" },
      { label: "macOS (.dmg)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.1.0/Skript-Draft-1.1.0-universal.dmg" },
    ],
  },
  {
    version: "1.0.0",
    date: "1 octobre 2026",
    nom: "Skript",
    actuelle: false,
    note: "Première version publique stable de Skript Draft.",
    releaseUrl: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.0.0",
    fichiers: [
      { label: "Windows (Installeur .exe)", url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.0.0/Skript-Draft-Setup-1.0.0.exe" },
    ],
  },
];

const skriptDraft = {
  slug: "skript-draft",
  nom: "Skript Draft",
  slogan: "Le studio d'écriture manuscrite et d'annotation rapide pour ordinateur.",
  description:
    "Une application de bureau fluide, gratuite et open source pour écrire, schématiser et annoter vos PDF comme sur du vrai papier, sur Windows, macOS et Linux.",
  version: "1.3.1",
  nomVersion: "Seyès",
  dateVersion: "5 décembre 2026",
  licence: "Open Source (MIT)",
  plateformes: ["Windows", "macOS", "Linux"],
  githubUrl: "https://github.com/Ridyx89/Skript-Draft",
  releasesUrl: "https://github.com/Ridyx89/Skript-Draft/releases",
  issuesUrl: "https://github.com/Ridyx89/Skript-Draft/issues/new",

  // Alias rétrocompatibles pour toutes les pages (/[slug], /download, /archives, /changelogs)
  derniereVersion: {
    version: "1.3.1",
    nom: "Seyès",
    date: "5 décembre 2026",
    notes: changelogsData[0].nouveautes,
  },
  presentation: presentationData,
  sections: presentationData,
  changelogs: changelogsData,
  telechargements: telechargementsParOS,
  downloads: telechargementsParOS,
  archives: archivesData,
  versions: archivesData,
};

export const logiciels = {
  "skript-draft": skriptDraft,
};

export function getLogicielBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  return logiciels[slug.toLowerCase()] || null;
}

export function getAllLogiciels() {
  return Object.values(logiciels);
}

export default logiciels;


