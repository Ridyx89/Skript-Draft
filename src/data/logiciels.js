export const LOGICIELS = [
  {
    slug: "skript-draft",
    nom: "Skript Draft",
    version: "1.3.1",
    dateMiseAJour: "Décembre 2026",
    categorie: "Éditeur & Script",
    tagline: "L'environnement d'écriture et de brouillon rapide pensé pour structurer vos idées et scripts sans distraction.",
    description: "Skript Draft est une application légère et réactive conçue pour rédiger, organiser et exporter vos notes, brouillons et scripts avec une mise en page claire (styles Seyès et Skript).",
    githubRepo: "https://github.com/Ridyx89/Skript-Draft",
    presentation: [
      {
        titre: "Une interface épurée sans distraction",
        contenu: "Conçu pour aller à l'essentiel, Skript Draft offre un espace de travail minimaliste qui met votre texte au premier plan, avec un démarrage instantané et une prise en main immédiate."
      },
      {
        titre: "Modes d'affichage Seyès et Skript",
        contenu: "Basculez en un clic entre le lignage cahier Seyès traditionnel et le mode Skript moderne pour adapter votre confort visuel selon le type de rédaction."
      },
      {
        titre: "Organisation et sauvegarde fluide",
        contenu: "Gérez plusieurs brouillons simultanément, retrouvez vos versions précédentes et exportez vos documents proprement dans des formats standards."
      },
      {
        titre: "Performances natives et légèreté",
        contenu: "Optimisé pour consommer un minimum de ressources système, le logiciel reste parfaitement fluide même sur des configurations modestes."
      }
    ],
    telechargements: [
      {
        plateforme: "Windows (64-bit) - Installateur",
        version: "1.3.1",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-Setup-1.3.1.exe",
        taille: "68 Mo"
      },
      {
        plateforme: "Windows (64-bit) - Version Portable",
        version: "1.3.1",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-win.zip",
        taille: "72 Mo"
      },
      {
        plateforme: "macOS (Universal Apple Silicon / Intel)",
        version: "1.3.1",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1.dmg",
        taille: "84 Mo"
      },
      {
        plateforme: "Linux (AppImage 64-bit)",
        version: "1.3.1",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1.AppImage",
        taille: "89 Mo"
      }
    ],
    archives: [
      {
        version: "1.3.0",
        date: "Novembre 2026",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.3.0"
      },
      {
        version: "1.2.0",
        date: "Octobre 2026",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.2.0"
      },
      {
        version: "1.1.0",
        date: "Septembre 2026",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.1.0"
      },
      {
        version: "1.0.0",
        date: "Août 2026",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/tag/v1.0.0"
      }
    ],
    changelogs: [
      {
        version: "1.3.1",
        date: "Décembre 2026",
        type: "Correctif & Stabilité",
        nouveautes: [
          "Amélioration de la précision du rendu sur les écrans haute densité (HiDPI / Retina)."
        ],
        ameliorations: [
          "Réduction du temps de démarrage à froid de 25 %.",
          "Meilleure gestion de la mémoire lors de l'ouverture de documents volumineux."
        ],
        corrections: [
          "Correction d'un décalage d'alignement mineur en mode lignage Seyès lors du zoom.",
          "Résolution d'un blocage rare à la fermeture de plusieurs onglets."
        ]
      },
      {
        version: "1.3.0",
        date: "Novembre 2026",
        type: "Mise à jour majeure",
        nouveautes: [
          "Introduction du nouveau moteur de thème double : bascule instantanée entre Seyès et Skript.",
          "Ajout de l'exportation rapide en PDF et Markdown."
        ],
        ameliorations: [
          "Refonte de la barre d'outils supérieure pour un accès plus rapide aux raccourcis.",
          "Sauvegarde automatique en arrière-plan toutes les 10 secondes."
        ],
        corrections: [
          "Correction de la restauration de la position du curseur après redémarrage."
        ]
      },
      {
        version: "1.2.0",
        date: "Octobre 2026",
        type: "Fonctionnalités",
        nouveautes: [
          "Support des onglets multiples pour travailler sur plusieurs brouillons en parallèle.",
          "Compteur de mots et de caractères en temps réel dans la barre d'état."
        ],
        ameliorations: [
          "Optimisation des raccourcis clavier standards."
        ],
        corrections: [
          "Correction d'un problème d'encodage UTF-8 à l'importation de fichiers .txt."
        ]
      },
      {
        version: "1.1.0",
        date: "Septembre 2026",
        type: "Améliorations",
        nouveautes: [
          "Ajout du mode plein écran sans distraction (Mode Focus)."
        ],
        ameliorations: [
          "Contraste amélioré pour le thème sombre."
        ],
        corrections: [
          "Correction de la taille de police par défaut sous Windows 11."
        ]
      },
      {
        version: "1.0.0",
        date: "Août 2026",
        type: "Version initiale",
        nouveautes: [
          "Première version publique stable de Skript Draft.",
          "Éditeur rapide avec lignage Seyès et sauvegarde locale automatique."
        ],
        ameliorations: [],
        corrections: []
      }
    ]
  }
];

export function getLogicielBySlug(slug) {
  return LOGICIELS.find((item) => item.slug === slug);
}
