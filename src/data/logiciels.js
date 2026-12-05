export const logiciels = {
  "skript-draft": {
    slug: "skript-draft",
    nom: "Skript Draft",
    version: "1.3.1",
    dateSortie: "Décembre 2026",
    licence: "Open Source / Gratuit",
    plateformes: ["Windows", "macOS", "Linux"],
    repoGithub: "https://github.com/Ridyx89/Skript-Draft",
    tagline:
      "Le traitement de texte hybride conçu pour la prise de notes scolaire, la saisie au clavier et l'annotation manuscrite sur réglure Seyès.",
    description:
      "Skript Draft réunit la rapidité d'un traitement de texte moderne, la fidélité d'un cahier d'écolier grand carreaux (réglure Seyès) et un moteur de dessin vectoriel fluide. Pensé pour les élèves, étudiants et enseignants, il permet d'écrire directement sur les lignes, de tracer des figures géométriques précises et d'exporter des documents propres au format PDF ou natif.",

    presentation: {
      introduction:
        "Contrairement aux traitements de texte classiques qui imposent une page blanche rigide ou aux applications de prise de notes purement manuscrites qui négligent le clavier, Skript Draft a été pensé dès l'origine comme un cahier numérique hybride. Chaque ligne de texte s'aligne naturellement sur la réglure Seyès ou millimétrée, tandis que les outils de dessin et de géométrie s'intègrent directement sur la feuille sans jamais casser la mise en page.",
      sections: [
        {
          titre: "Réglure Seyès authentique & moteur typographique",
          description:
            "Le moteur d'affichage reproduit avec précision les grands carreaux français (marge rouge verticale, lignes principales violettes et interlignes bleus) tout en garantissant que le texte saisi au clavier repose exactement sur la ligne de base.",
          points: [
            "Alignement automatique de la hauteur de ligne et de la taille de police sur l'espacement exact des carreaux Seyès.",
            "Changement instantané du type de papier : grands carreaux Seyès, petits carreaux 5x5 mm, ligné simple ou feuille blanche.",
            "Gestion multi-pages dynamique avec sauts de page intelligents, en-têtes personnalisables (date, matière, titre) et numérotation automatique.",
            "Support complet de la mise en forme riche : gras, italique, soulignement double ou simple, couleurs d'encre scolaires (bleu stylo, rouge, vert, noir) et surlignage.",
            "Raccourcis clavier dédiés pour changer rapidement de couleur d'encre ou insérer des puces et encadrés de définition."
          ]
        },
        {
          titre: "Annotation manuscrite, stylet et outils de géométrie",
          description:
            "Conçu pour fonctionner aussi bien à la souris qu'avec un stylet sur écran tactile ou tablette graphique, Skript Draft intègre une couche vectorielle superposée au texte.",
          points: [
            "Tracé vectoriel haute précision avec lissage intelligent des courbes et gestion de la sensibilité à la pression du stylet.",
            "Outils de géométrie intégrés : tracé de segments droits avec aimantation sur les intersections du quadrillage, cercles, angles et flèches.",
            "Gomme vectorielle sélective permettant d'effacer un trait complet ou une portion précise sans altérer le texte ni la réglure.",
            "Sélection lasso pour déplacer, redimensionner ou recolorer n'importe quel schéma ou annotation manuscrite après coup.",
            "Insertion d'images, de captures d'écran et de tableaux redimensionnables avec habillage fluide autour des lignes."
          ]
        },
        {
          titre: "Formats de fichiers natifs (.skript) et export haute fidélité",
          description:
            "Vos cours et brouillons sont enregistrés localement dans un format ouvert et léger, tout en restant immédiatement partageables ou imprimables.",
          points: [
            "Format natif .skript léger et structuré conservant séparément la couche texte, les calques vectoriels et les métadonnées du cahier.",
            "Sauvegarde automatique en arrière-plan et récupération de session en cas de fermeture inattendue.",
            "Export PDF vectoriel haute définition avec option d'inclusion ou de masquage de la réglure Seyès à l'impression.",
            "Import et export de documents compatibles pour faciliter l'archivage et le partage entre élèves et professeurs."
          ]
        },
        {
          titre: "Architecture performante et respect de la vie privée",
          description:
            "Skript Draft fonctionne intégralement hors ligne sur votre ordinateur : aucun compte requis, aucune télémétrie et aucun stockage imposé dans le cloud.",
          points: [
            "Démarrage instantané et faible empreinte mémoire même sur des cahiers de plusieurs dizaines de pages illustrées.",
            "Interface épurée sans distraction avec barre d'outils contextuelle et mode plein écran immersif.",
            "Mode sombre adaptatif inversant intelligemment le contraste de la feuille pour le travail nocturne sans fatigue visuelle.",
            "100 % gratuit, sans publicité et développé de manière ouverte sur GitHub."
          ]
        }
      ]
    },

    telechargements: [
      {
        os: "Windows",
        architecture: "Windows 10 / 11 (64-bit)",
        format: "Installateur (.exe)",
        taille: "68 Mo",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-Setup-1.3.1.exe",
        recommande: true,
        instructions: "Lancez l'installateur exécutable et suivez les étapes à l'écran. Le raccourci Bureau et l'association des fichiers .skript sont configurés automatiquement."
      },
      {
        os: "Windows (Portable)",
        architecture: "Windows 10 / 11 (64-bit)",
        format: "Archive ZIP (.zip)",
        taille: "64 Mo",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-win-portable.zip",
        recommande: false,
        instructions: "Extrayez l'archive dans le dossier de votre choix (ou sur une clé USB) et exécutez Skript Draft.exe sans droits administrateur."
      },
      {
        os: "macOS",
        architecture: "Apple Silicon & Intel (Universal)",
        format: "Image disque (.dmg)",
        taille: "74 Mo",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1-universal.dmg",
        recommande: false,
        instructions: "Ouvrez le fichier .dmg et glissez Skript Draft dans votre dossier Applications."
      },
      {
        os: "Linux",
        architecture: "x86_64 (Ubuntu, Debian, Fedora, Arch)",
        format: "AppImage (.AppImage)",
        taille: "79 Mo",
        url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.1/Skript-Draft-1.3.1.AppImage",
        recommande: false,
        instructions: "Rendez le fichier exécutable (chmod +x Skript-Draft-1.3.1.AppImage) puis lancez-le directement."
      }
    ],

    changelogs: [
      {
        version: "1.3.1",
        date: "Décembre 2026",
        titre: "Stabilisation du moteur Seyès et optimisation de l'export PDF",
        type: "Correctif & Optimisation",
        resume:
          "Mise à jour de maintenance corrigeant le décalage vertical sur les écrans haute densité (HiDPI) et accélérant l'exportation des cahiers volumineux.",
        nouveautes: [
          "Ajout du verrouillage magnétique sur les intersections du quadrillage Seyès lors du tracé de segments droits.",
          "Nouveau raccourci clavier Ctrl+Shift+R permettant de basculer instantanément l'affichage de la réglure."
        ],
        ameliorations: [
          "Réduction de 40 % du temps de génération des fichiers PDF sur les documents de plus de 30 pages.",
          "Meilleure fluidité du zoom tactile et du défilement au trackpad sous Windows et macOS."
        ],
        correctifs: [
          "Correction d'un léger décalage de la ligne de base du texte sur les écrans configurés avec une mise à l'échelle Windows à 125 % ou 150 %.",
          "Correction d'un bug empêchant la restauration de la dernière couleur d'encre sélectionnée après l'utilisation de la gomme.",
          "Résolution d'une erreur d'encodage lors de l'ouverture de fichiers .skript contenant des caractères accentués dans le nom de dossier."
        ]
      },
      {
        version: "1.3.0",
        date: "Novembre 2026",
        titre: "Outils de géométrie, sélection lasso et mode sombre adaptatif",
        type: "Mise à jour majeure",
        resume:
          "Introduction complète des outils de géométrie assistée, de la manipulation vectorielle par lasso et d'un thème sombre respectueux de la lisibilité.",
        nouveautes: [
          "Ajout des outils de géométrie : segment droit, cercle, rectangle et flèche directionnelle avec aperçu en temps réel.",
          "Nouvel outil de sélection lasso permettant d'entourer, déplacer, dupliquer ou recolorer un groupe de traits manuscrits.",
          "Ajout du mode sombre adaptatif avec inversion douce des couleurs de feuille et des encres."
        ],
        ameliorations: [
          "Refonte de la barre d'outils supérieure pour un accès plus rapide aux quatre couleurs d'encre scolaires (bleu, rouge, vert, noir).",
          "Prise en charge native de la pression du stylet sur les tablettes graphiques Wacom, XP-Pen et écrans Surface."
        ],
        correctifs: [
          "Correction du chevauchement des sauts de page lorsque des schémas vectoriels dépassaient la marge inférieure.",
          "Correction d'une fuite mémoire lors de l'annulation répétée (Ctrl+Z) d'actions de dessin complexes."
        ]
      },
      {
        version: "1.2.0",
        date: "Octobre 2026",
        titre: "Insertion d'images, encadrés de cours et sauvegarde automatique",
        type: "Nouvelles fonctionnalités",
        resume:
          "Enrichissement de l'éditeur hybride avec la gestion des images, des blocs de définition et la protection automatique contre la perte de données.",
        nouveautes: [
          "Support du glisser-déposer et du collage direct (Ctrl+V) d'images et captures d'écran sur la feuille.",
          "Ajout des blocs encadrés prédéfinis (Définition, Théorème, Exemple, Remarque) alignés sur le quadrillage Seyès.",
          "Mise en place de la sauvegarde automatique toutes les 30 secondes avec restauration automatique après crash."
        ],
        ameliorations: [
          "Amélioration du rendu typographique des listes à puces et numérotées sur grands carreaux.",
          "Ajout d'un compteur de pages et d'un aperçu miniature dans la barre latérale."
        ],
        correctifs: [
          "Correction d'un problème de curseur bloqué après le redimensionnement d'une image en bas de page.",
          "Correction de la marge rouge qui disparaissait lors de l'impression directe sans export PDF préalable."
        ]
      },
      {
        version: "1.1.0",
        date: "Septembre 2026",
        titre: "Format natif .skript, papiers multiples et export PDF vectoriel",
        type: "Nouvelles fonctionnalités",
        resume:
          "Première grande évolution apportant le format de fichier unifié .skript et le choix entre plusieurs types de réglures.",
        nouveautes: [
          "Création du format de fichier natif .skript combinant texte structuré et calques vectoriels.",
          "Ajout des réglures petits carreaux (5x5 mm), ligné simple et feuille blanche en complément du papier Seyès.",
          "Option d'export PDF avec ou sans arrière-plan quadrillé."
        ],
        ameliorations: [
          "Optimisation du rendu Canvas pour maintenir 60 images par seconde lors du dessin à main levée.",
          "Ajout de l'en-tête scolaire automatique (Date à droite, Matière et Titre soulignés)."
        ],
        correctifs: [
          "Correction de la largeur des colonnes de marge sur le papier grands carreaux.",
          "Correction des raccourcis clavier de mise en forme (Ctrl+B, Ctrl+I, Ctrl+U) sur disposition AZERTY."
        ]
      },
      {
        version: "1.0.1",
        date: "Août 2026",
        titre: "Correctifs de lancement et compatibilité multi-plateforme",
        type: "Correctif",
        resume:
          "Corrections rapides suite aux premiers retours utilisateurs sur Windows 10 et Linux.",
        nouveautes: [],
        ameliorations: [
          "Amélioration de la netteté des polices de caractères à l'écran.",
          "Ajout de la boîte de dialogue de confirmation avant fermeture d'un document non enregistré."
        ],
        correctifs: [
          "Correction d'un crash au démarrage sous Linux lorsque le dossier Documents n'existait pas.",
          "Correction du bouton de réinitialisation du zoom à 100 %."
        ]
      },
      {
        version: "1.0.0",
        date: "Août 2026",
        titre: "Version initiale publique de Skript Draft",
        type: "Version initiale",
        resume:
          "Première version stable de Skript Draft proposant l'éditeur de texte aligné sur réglure Seyès et l'annotation au stylet.",
        nouveautes: [
          "Éditeur de texte riche aligné ligne par ligne sur une réglure Seyès grand carreaux.",
          "Outil stylo, surligneur et gomme superposables au texte.",
          "Exportation des documents au format PDF et impression directe.",
          "Disponibilité native pour Windows, macOS et Linux."
        ],
        ameliorations: [],
        correctifs: []
      }
    ],

    archives: [
      {
        version: "1.3.0",
        date: "Novembre 2026",
        notes: "Outils de géométrie, sélection lasso et mode sombre adaptatif.",
        fichiers: [
          {
            plateforme: "Windows (Installateur)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-Setup-1.3.0.exe"
          },
          {
            plateforme: "Windows (Portable)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-1.3.0-win-portable.zip"
          },
          {
            plateforme: "macOS (Universal)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-1.3.0-universal.dmg"
          },
          {
            plateforme: "Linux (AppImage)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.3.0/Skript-Draft-1.3.0.AppImage"
          }
        ]
      },
      {
        version: "1.2.0",
        date: "Octobre 2026",
        notes: "Insertion d'images, encadrés de cours et sauvegarde automatique.",
        fichiers: [
          {
            plateforme: "Windows (Installateur)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.0/Skript-Draft-Setup-1.2.0.exe"
          },
          {
            plateforme: "macOS (Universal)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.0/Skript-Draft-1.2.0-universal.dmg"
          },
          {
            plateforme: "Linux (AppImage)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.2.0/Skript-Draft-1.2.0.AppImage"
          }
        ]
      },
      {
        version: "1.1.0",
        date: "Septembre 2026",
        notes: "Format natif .skript, papiers multiples et export PDF vectoriel.",
        fichiers: [
          {
            plateforme: "Windows (Installateur)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.1.0/Skript-Draft-Setup-1.1.0.exe"
          },
          {
            plateforme: "macOS (Universal)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.1.0/Skript-Draft-1.1.0-universal.dmg"
          },
          {
            plateforme: "Linux (AppImage)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.1.0/Skript-Draft-1.1.0.AppImage"
          }
        ]
      },
      {
        version: "1.0.0",
        date: "Août 2026",
        notes: "Version initiale publique de Skript Draft.",
        fichiers: [
          {
            plateforme: "Windows (Installateur)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.0.0/Skript-Draft-Setup-1.0.0.exe"
          },
          {
            plateforme: "macOS (Universal)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.0.0/Skript-Draft-1.0.0-universal.dmg"
          },
          {
            plateforme: "Linux (AppImage)",
            url: "https://github.com/Ridyx89/Skript-Draft/releases/download/v1.0.0/Skript-Draft-1.0.0.AppImage"
          }
        ]
      }
    ]
  }
};

export function getLogicielBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  return logiciels[slug.toLowerCase()] || null;
}

export function getAllLogiciels() {
  return Object.values(logiciels);
}

export default logiciels;
