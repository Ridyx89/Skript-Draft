export const logiciels = {
  "skript-draft": {
    nom: "Skript Draft",
    tagline: "Éditeur de cours et prise de notes structurée avec mise en page cahier.",
    presentation:
      "Skript Draft (anciennement Seyès puis Skript) est un éditeur de cours et de prise de notes conçu pour retrouver le confort d'un vrai cahier numérique.\n\n" +
      "• Réglures Seyès, petits carreaux, lignes ou points avec marges et annotations libres\n" +
      "• Éditeur mathématique intégré (KaTeX), fractions, caractères spéciaux et outil Dessin\n" +
      "• Classeurs multiples par matières et chapitres avec sauvegarde automatique\n" +
      "• Assistant IA intégré (clé API Groq gratuite) capable d'agir directement sur le cours\n" +
      "• Import (.txt, .docx, .pdf) et export (PDF, Word, Markdown, texte) avec ou sans carreaux",
    derniereVersion: {
      version: "1.3.1",
      date: "30/11/2026",
      setupUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skriptdraft-v1.3.1/SkriptDraft-Setup-1.3.1.exe",
      portableUrl: "https://github.com/Ridyx89/Skript-Draft/releases/download/skriptdraft-v1.3.1/SkriptDraft-Portable-1.3.1.exe",
    },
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
              "Cartes du changelog réorganisées en catégories repliables avec commandes Tout déplier/Tout replier",
              "Menus d’outils enrichis d’aperçus visuels et de groupes au style dépoli",
              "À l’ouverture du panneau de correction, fermeture automatique du panneau IA déjà ouvert",
              "Couleurs des annotations adaptées au mode sombre de la feuille",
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
              "Écran de chargement au style de l'application avec barre de progression",
              "Centre de notifications dans la barre latérale (tri, sélection multiple, regroupement)",
              "Import d'un dossier du disque comme nouveau classeur (arborescence complète, .md, .txt, .docx, .pdf)",
              "Images et dessins redimensionnables avec 8 poignées et poignée de rotation",
              "Tableaux : choix du nombre de lignes et colonnes (1 à 15), surlignage cellule, ligne ou colonne",
              "Beaucoup plus de couleurs de texte et de surlignement, triées par famille",
              "Interligne et espacement des paragraphes applicables à tout le document ou à la sélection",
              "Police et taille mémorisées document par document ; réorganisation par glisser-déposer",
            ],
          },
          {
            kind: "changed",
            items: [
              "L'application s'appelle désormais Skript Draft",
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
              "Mémoire des dossiers ouverts/repliés conservée séparément pour chaque classeur",
            ],
          },
          {
            kind: "changed",
            items: [
              "Fenêtre des paramètres agrandie (70 % de l'écran) avec présentation en cartes sur 2 colonnes",
              "Fluidité améliorée lors de la frappe sur les longs cours",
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
        items: [
          "Import de documents .txt, .docx et .pdf",
          "Emplacement des cours au choix (Paramètres > Stockage)",
          "Plusieurs classeurs avec nom et couleur ; réglages par matière",
          "Marges visibles avec annotations libres au double-clic",
          "Numéro de page, en-tête et pied de page modifiables, feuille d'écriture sombre indépendante",
          "Correction automatique et choix de la langue (français / anglais)",
          "Assistant IA capable de lire et modifier la page et d'agir sur l'application",
          "Animations fluides réglables ou désactivables",
        ],
      },
      {
        version: "1.1.0",
        nomVersion: "Seyès",
        date: "19/11/2026",
        title: "Nouvelle interface et gros lot de fonctionnalités",
        items: [
          "Nouvelle interface (verre dépoli, accents de couleur, ruban à onglets) avec thèmes clair / sombre / AMOLED",
          "Paramètres : apparence, éditeur, fenêtre, raccourcis personnalisés, IA, à propos",
          "Classeur : dossiers dans les dossiers, glisser-déposer pour déplacer et réorganiser",
          "Export .txt et PDF avec ou sans carreaux ; formats de page (A3 à A6, B5, Letter, Legal)",
          "Taille des carreaux et types de quadrillage réglables (Seyès, petits carreaux, lignes, points, aucun)",
          "30 polices dont 16 écritures manuscrites",
          "Onglet Dessin, encadrement de blocs, fractions, caractères spéciaux et symboles mathématiques",
          "Assistant IA (clé API Groq gratuite) : corriger, reformuler, résumer, fiches, QCM",
        ],
      },
      {
        version: "1.0.0",
        nomVersion: "Seyès",
        date: "01/11/2026",
        title: "Première version",
        items: [
          "Page à grands carreaux Seyès",
          "Classeur par matières et chapitres, sauvegarde automatique",
          "Formules de maths, tableaux, images",
          "Export PDF, Word, Markdown",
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
