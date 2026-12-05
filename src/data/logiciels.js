export const logiciels = {
  "skript-draft": {
    nom: "Skript Draft",
    sousTitre: "Mon cahier numérique",
    tagline: "Traitement de texte pour écrire ses cours sur une vraie page à carreaux (Seyès), avec ruban à onglets, dessin vectoriel, formules mathématiques et assistant IA.",
    derniereVersion: {
      version: "1.3.1",
      date: "30/11/2026",
      setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skriptdraft-v1.3.1/SkriptDraft-Setup-1.3.1.exe",
      portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skriptdraft-v1.3.1/SkriptDraft-Portable-1.3.1.exe",
    },
    presentationSections: [
      {
        titre: "Une vraie page de cahier numérique calibrée au millimètre",
        description: "Skript Draft reproduit fidèlement la mise en page d'un cahier papier grâce à un moteur de rendu calibré sur grille millimétrée :",
        points: [
          "5 types de réglures : Seyès (grands carreaux), petits carreaux, lignes, points ou page vierge, avec taille des carreaux réglable de 4 à 14 mm.",
          "7 formats de papier (A3, A4, A5, A6, B5, Letter, Legal) en portrait ou paysage, avec 6 teintes de papier (Blanc, Crème, Bleuté, Vert doux, Gris clair, Nuit) et mode feuille sombre indépendant du thème.",
          "Marges visibles (haut, bas, gauche) avec marge rouge réglable, en-têtes/pieds de page dynamiques ({page}, {pages}, {title}, {subject}, {date}) et annotations libres posées au double-clic dans les marges.",
          "30 polices intégrées dont 16 écritures manuscrites (Kalam, Caveat, Patrick Hand, Schoolbell, Homemade Apple, Dancing Script…), interligne et espacement des paragraphes ajustables.",
        ],
      },
      {
        titre: "Organisation en classeurs, matières et chapitres",
        description: "Range tous tes cours sans jamais te perdre grâce à une arborescence complète :",
        points: [
          "Classeurs multiples personnalisables (nom et couleur) pour séparer lycée, fac ou projets personnels.",
          "Matières et sous-dossiers imbriqués avec icône dédiée, couleur propre et réglages par défaut pour chaque nouveau chapitre.",
          "Réorganisation par glisser-déposer et recherche instantanée dans l'arborescence.",
        ],
      },
      {
        titre: "Outils scientifiques, dessin vectoriel et mise en page",
        description: "Tout ce qu'il faut pour les matières scientifiques et littéraires sans quitter la page :",
        points: [
          "Éditeur mathématique LaTeX / KaTeX en ligne ou centré avec palette de 45 symboles (fractions, racines, vecteurs, intégrales, systèmes…) et constructeur rapide de fractions.",
          "Atelier de dessin vectoriel (SVG) intégré : crayon, traits, flèches, formes géométriques, repère orthonormé, texte, grille magnétique, redimensionnement sur 8 poignées et rotation.",
          "Tableaux de 1 à 15 lignes/colonnes avec surlignage par cellule, ligne ou colonne entière, encadrés personnalisables (8 styles de bordures, ombres, fond) et mots encadrés.",
          "Correction orthographique intégrée (panneau faute par faute, dictionnaire personnel) et typographie automatique française (guillemets « », espaces insécables, apostrophes).",
        ],
      },
      {
        titre: "Assistant IA intégré (Groq) et Import / Export complet",
        description: "Un assistant intelligent capable non seulement de répondre, mais aussi d'agir directement sur ton cours :",
        points: [
          "Assistant IA propulsé par l'API gratuite Groq (clé chiffrée localement via le coffre Windows) : corriger, reformuler, simplifier, résumer, traduire en 8 langues ou générer des fiches de révision et QCM.",
          "L'IA peut lire ton cours, insérer ou modifier des blocs, changer la mise en page ou créer des chapitres (annulable en un clic avec Ctrl+Z).",
          "Importation directe de fichiers .docx (Word), .pdf, .txt, .md et d'un dossier entier comme nouveau classeur.",
          "Exportation en PDF (avec ou sans carreaux et marge rouge), Word (.docx avec formules OMML natives), Markdown (.md), texte brut (.txt) et format natif .cahier avec sauvegardes automatiques (.bak).",
        ],
      },
    ],
    changelogs: [
      {
        version: "1.3.1",
        nomVersion: "Skript Draft",
        date: "30/11/2026",
        title: "Personnalisation et ergonomie",
        sections: [
          {
            kind: "new",
            items: [
              "Nouveaux fonds d’application, avec choix d’une image personnelle",
              "Palette de commandes accessible depuis le ruban, avec recherche d’actions et épinglage de huit favoris",
              "Bulle d’outils flottante à la sélection du texte, avec mise en forme, formule et accès à l’IA",
              "Onglets contextuels pour les tableaux et les images/dessins, avec leurs commandes dédiées",
              "Panneau de correction orthographique : examen faute par faute, ignorer, ajout au dictionnaire et autocorrection",
              "Copie des messages envoyés et reçus dans le panneau IA",
              "Bouton Supprimer ajouté aux notifications en bas à droite",
              "Ruban repensé en barre hybride adaptative : onglets flottants, tiroir repliable et accès rapide aux outils",
              "Recherche rapide des commandes au clavier (Alt+Q ou Ctrl+Maj+P)",
              "Ruban adaptatif avec groupes défilables sur les petits écrans, outils de dessin directs et onglets contextuels",
            ],
          },
          {
            kind: "changed",
            items: [
              "Suppression de l’avertissement de mise à jour 1.3.0 lié au changement de dossier : aucun dossier n’est déplacé au démarrage",
              "Glissements plus fluides et visibles à l’ouverture et à la fermeture des barres Rechercher/Remplacer, du ruban et des panneaux latéraux",
              "Onglets du ruban : contenu animé en fondu puis en glissement ; survol en dégradé continu",
              "Onglets centrés dans la barre supérieure et élargis pour mieux distinguer les noms et commandes",
              "Survol du bouton IA renforcé, avec couleurs plus soutenues et étoiles animées en 3D",
              "Zoom au trackpad plus progressif ; défilement pendant la sélection ramené à la vitesse normale",
              "Annulation (Ctrl+Z) des modifications IA comme des modifications manuelles",
              "Le panneau IA et la feuille de cours se déplacent avec une animation lors de l’ouverture et de la fermeture des panneaux latéraux",
              "Cartes du changelog réorganisées en catégories repliables avec commandes Tout déplier/Tout replier ; catégories ajoutées aux anciennes versions",
              "Clic sur toute l’en-tête d’une catégorie du changelog pour la déplier ou la replier",
              "Menus d’outils enrichis d’aperçus visuels et de groupes au style dépoli",
              "À l’ouverture du panneau de correction, fermeture automatique du panneau IA déjà ouvert",
              "Couleurs des annotations adaptées au mode sombre de la feuille ; commandes de dessin existant affichées uniquement lorsqu’elles sont utiles",
              "Le bouton Justifier est temporairement désactivé avec une indication explicite",
            ],
          },
          {
            kind: "fixed",
            items: [
              "Détection orthographique améliorée : langue et activation enregistrées appliquées dès le démarrage",
              "Suppression répétée avec Retour arrière rendue plus fluide, caractère par caractère",
              "État du bouton « Tout replier / Tout déplier » synchronisé après ouverture ou fermeture manuelle des dossiers",
              "Fermeture des fenêtres contextuelles fluidifiée",
              "Espacement corrigé avant les signes « ? » et « ! » selon le caractère précédent",
            ],
          },
        ],
      },
      {
        version: "1.3.0",
        nomVersion: "Skript Draft",
        date: "30/11/2026",
        title: "Skript Draft : migration sécurisée, notifications, images et dessins redimensionnables, tableaux et bien plus",
        sections: [
          {
            kind: "new",
            items: [
              "Migration sans perte vers Documents\\Skript Draft avec sauvegarde complète vérifiée",
              "Écran de chargement au style de l'application : logo, barre de progression avec pourcentage et fichiers chargés un par un",
              "Centre de notifications dans la barre latérale (tri, sélection multiple, regroupement des notifications répétées)",
              "Import d'un dossier du disque comme nouveau classeur (arborescence complète, .md, .txt, .docx, .pdf)",
              "Images et dessins redimensionnables depuis 8 poignées et une poignée de rotation",
              "Tableaux : choix du nombre de lignes et colonnes (1 à 15), surlignage cellule, ligne ou colonne",
              "Beaucoup plus de couleurs de texte et de surlignement, triées par famille",
              "Interligne et espacement des paragraphes applicables à tout le document ou à la sélection",
              "Police et taille mémorisées document par document ; réorganisation par glisser-déposer",
            ],
          },
          {
            kind: "changed",
            items: [
              "L'application s'appelle désormais Skript Draft (dossier par défaut Documents\\Skript Draft)",
              "Notifications repensées en bas à droite avec cartes colorées selon le type",
              "Marges adaptées (gauche, haut et bas) sans carreaux dans les marges",
              "Puces et styles d'écriture compatibles entre eux",
              "Démarrage plus rapide et exportation ciblée sur les feuilles de cours",
            ],
          },
          {
            kind: "fixed",
            items: [
              "Corrections lors du déplacement des cours et de la suppression de chapitres ou matières",
              "Correction du décalage des carreaux avec les formules à puissances ou fractions",
              "Correction de la sélection globale et de l'inversion des dessins SVG en mode feuille sombre",
            ],
          },
        ],
      },
      {
        version: "1.2.1",
        nomVersion: "Skript",
        date: "24/11/2026",
        title: "Paramètres repensés, fluidité et sécurité renforcée",
        sections: [
          {
            kind: "new",
            items: [
              "Mémoire des dossiers ouverts/repliés conservée séparément pour chaque classeur et lors d'un changement de dossier de stockage",
            ],
          },
          {
            kind: "changed",
            items: [
              "Fenêtre des paramètres agrandie (70 % de l'écran) avec présentation en cartes sur 2 colonnes",
              "Fluidité améliorée lors de la frappe sur les longs cours (recalcul de mise en page ciblé)",
              "Sécurité renforcée sur les fichiers .cahier et les dessins SVG",
            ],
          },
          {
            kind: "fixed",
            items: [
              "Correction de l'affichage du logo dans le classeur et sur l'écran d'accueil",
              "Annulation des modifications de l'assistant IA fiabilisée",
              "Correction d'un conflit d'affichage entre densité « Compacte » et police « Grand »",
            ],
          },
        ],
      },
      {
        version: "1.2.0",
        nomVersion: "Skript",
        date: "20/11/2026",
        title: "Import, classeurs multiples, marges, IA qui agit et bien plus",
        sections: [
          {
            kind: "new",
            items: [
              "Import de documents .txt, .docx et .pdf",
              "Emplacement des cours au choix (Paramètres > Stockage)",
              "Plusieurs classeurs avec nom et couleur ; réglages par matière",
              "Marges visibles avec annotations libres au double-clic",
              "Numéro de page, en-tête et pied de page modifiables, feuille d'écriture sombre indépendante",
              "Correction automatique et choix de la langue (français / anglais)",
              "Assistant IA capable de lire et modifier la page et d'agir sur l'application",
            ],
          },
          {
            kind: "changed",
            items: [
              "Animations fluides partout (règlables ou désactivables) et nombreux paramètres de style",
            ],
          },
          {
            kind: "fixed",
            items: [
              "Corrections sur le texte justifié, le zoom dans le ruban et la récupération des fichiers .cahier",
            ],
          },
        ],
      },
      {
        version: "1.1.0",
        nomVersion: "Seyès",
        date: "19/11/2026",
        title: "Nouvelle interface et gros lot de fonctionnalités",
        sections: [
          {
            kind: "new",
            items: [
              "Classeur : dossiers dans les dossiers, glisser-déposer pour déplacer et réorganiser",
              "Export .txt et PDF avec ou sans carreaux ; formats de page (A3 à A6, B5, Letter, Legal)",
              "Taille des carreaux et types de quadrillage réglables (Seyès, petits carreaux, lignes, points, aucun)",
              "30 polices dont 16 écritures manuscrites ; police et taille par sélection",
              "Onglet Dessin, encadrement de blocs, fractions, caractères spéciaux et symboles mathématiques",
              "Assistant IA (clé API Groq gratuite) : corriger, reformuler, résumer, fiches, QCM",
            ],
          },
          {
            kind: "changed",
            items: [
              "Nouvelle interface (verre dépoli, accents de couleur, ruban à onglets) avec thèmes clair / sombre / AMOLED",
              "Format de fichier v2 avec migration automatique et copie de sécurité",
            ],
          },
        ],
      },
      {
        version: "1.0.0",
        nomVersion: "Seyès",
        date: "01/11/2026",
        title: "Première version",
        sections: [
          {
            kind: "new",
            items: [
              "Page à grands carreaux Seyès",
              "Classeur par matières et chapitres, sauvegarde automatique",
              "Formules de maths, tableaux, images",
              "Export PDF, Word, Markdown",
            ],
          },
        ],
      },
    ],
    anciennesVersions: [
      {
        version: "1.3.0",
        nomVersion: "Skript Draft",
        date: "30/11/2026",
        setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skriptdraft-v1.3.0/SkriptDraft-Setup-1.3.0.exe",
        portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skriptdraft-v1.3.0/SkriptDraft-Portable-1.3.0.exe",
      },
      {
        version: "1.2.1",
        nomVersion: "Skript",
        date: "24/11/2026",
        setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skript-v1.2.1/Skript-Setup-1.2.1.exe",
        portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skript-v1.2.1/Skript-Portable-1.2.1.exe",
      },
      {
        version: "1.2.0",
        nomVersion: "Skript",
        date: "20/11/2026",
        setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skript-v1.2.0/Skript-Setup-1.2.0.exe",
        portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skript-v1.2.0/Skript-Portable-1.2.0.exe",
      },
      {
        version: "1.1.0",
        nomVersion: "Seyès",
        date: "19/11/2026",
        setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/seyes-v1.1.0/Seyes-Setup-1.1.0.exe",
        portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/seyes-v1.1.0/Seyes-Portable-1.1.0.exe",
      },
      {
        version: "1.0.0",
        nomVersion: "Seyès",
        date: "01/11/2026",
        setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/seyes-1.0.0/Seyes-Setup-1.0.0.exe",
        portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/seyes-1.0.0/Seyes-Portable-1.0.0.exe",
      },
    ],
  },
};
