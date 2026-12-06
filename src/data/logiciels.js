// src/data/logiciels.js : tout le contenu du site. Les versions viennent de changelog.js (le même fichier que l'app).
import { CHANGELOG } from "./changelog";

const REPO = "https://github.com/Ridyx89/Skript-Draft";
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const formatDate = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d === 1 ? "1er" : d} ${MOIS[m - 1]} ${y}`; };

// Nom de l'app, préfixe des fichiers et tag GitHub de chaque version
const EDITIONS = {
  "1.3.1": { nom: "Skript Draft", prefix: "SkriptDraft", tag: "skriptdraft-v1.3.1" },
  "1.3.0": { nom: "Skript Draft", prefix: "SkriptDraft", tag: "skriptdraft-v1.3.0" },
  "1.2.1": { nom: "Skript", prefix: "Skript", tag: "skript-v1.2.1" },
  "1.2.0": { nom: "Skript", prefix: "Skript", tag: "skript-v1.2.0" },
  "1.1.0": { nom: "Seyes", prefix: "Seyes", tag: "seyes-v1.1.0" },
  "1.0.0": { nom: "Seyes", prefix: "Seyes", tag: "seyes-1.0.0" },
};

const KINDS = [["new", "Nouveautés"], ["changed", "Modifications"], ["fixed", "Corrections"]];

// Les anciennes versions n'ont qu'une liste : on en tire « Nouveautés » et, s'il y en a, « Corrections »
function sectionsOf(e) {
  let found;
  if (e.sections) {
    found = KINDS.map(([kind, label]) => ({ kind, label, items: e.sections.find((s) => s.kind === kind)?.items ?? [] }));
  } else {
    const re = /^Corrections\s*:\s*/;
    const fixLine = e.items.find((t) => re.test(t));
    const fixed = fixLine ? fixLine.replace(re, "").split(", ").map((t) => t[0].toUpperCase() + t.slice(1)) : [];
    found = [
      { kind: "new", label: "Nouveautés", items: e.items.filter((t) => t !== fixLine) },
      { kind: "fixed", label: "Corrections", items: fixed },
    ];
  }
  return found.filter((s) => s.items.length);
}

const versions = CHANGELOG.map((e) => {
  const ed = EDITIONS[e.version];
  const file = (type) => `${REPO}/releases/download/${ed.tag}/${ed.prefix}-${type}-${e.version}.exe`;
  return {
    version: e.version,
    nom: ed.nom,
    date: formatDate(e.date),
    titre: e.title,
    sections: sectionsOf(e),
    releaseUrl: `${REPO}/releases/tag/${ed.tag}`,
    setup: { url: file("Setup"), nom: `${ed.prefix}-Setup-${e.version}.exe` },
    portable: { url: file("Portable"), nom: `${ed.prefix}-Portable-${e.version}.exe` },
  };
});

const presentation = [
  {
    titre: "Présentation générale",
    contenu:
      "Skript Draft est une application Windows de prise de notes pour les cours. Elle reproduit la feuille à grands carreaux Seyès et réunit au même endroit classeurs, matières, chapitres, formules de maths, tableaux, images, export PDF et assistant IA.",
  },
  {
    titre: "Une feuille qui ressemble à du papier",
    contenu: "Le cahier s'adapte à ta façon d'écrire :",
    points: [
      "Quadrillage au choix : Seyès, petits carreaux, lignes, points ou aucun, avec une taille de carreaux réglable.",
      "Formats de page A3, A4, A5, A6, B5, Letter et Legal, en portrait ou en paysage.",
      "Interligne et espacement des paragraphes réglables, texte aligné sur les carreaux.",
      "30 polices dont 16 écritures manuscrites.",
    ],
  },
  {
    titre: "Tout pour rédiger",
    contenu: "Des outils de mise en forme pensés pour les cours :",
    points: [
      "Formules de maths, fractions et nombreux symboles.",
      "Tableaux de 1 à 15 lignes et colonnes, images et dessins redimensionnables.",
      "Onglet Dessin : traits, flèches, formes, crayon, texte et remplissage.",
      "Puces et numérotations, table des matières, rechercher / remplacer, pinceau de mise en forme.",
    ],
  },
  {
    titre: "Organisation, import et export",
    contenu: "Tes cours restent rangés et se partagent facilement :",
    points: [
      "Plusieurs classeurs avec nom et couleur, matières, chapitres et dossiers dans les dossiers, réorganisables par glisser-déposer.",
      "Import de documents .txt, .docx et .pdf, ou d'un dossier entier du disque.",
      "Export en PDF (avec ou sans carreaux), Word, Markdown et .txt.",
      "Sauvegarde automatique.",
    ],
  },
  {
    titre: "Assistant IA et confort d'écriture",
    contenu: "Des aides intégrées, sans quitter la page :",
    points: [
      "Assistant IA (clé API Groq gratuite) : corriger, reformuler, résumer, créer des fiches ou des QCM.",
      "Correction orthographique et autocorrection, en français ou en anglais.",
      "Thèmes clair, sombre et AMOLED, interface en verre dépoli avec animations réglables.",
      "Palette de commandes (Alt+Q ou Ctrl+Maj+P) et raccourcis personnalisables.",
    ],
  },
];

const skriptDraft = {
  slug: "skript-draft",
  nom: "Skript Draft",
  slogan: "Le cahier numérique pour prendre et organiser ses cours.",
  description:
    "Une application Windows de prise de notes : feuille à grands carreaux Seyès, classeurs par matières, formules de maths, tableaux, images, export PDF et assistant IA.",
  version: versions[0].version,
  dateVersion: versions[0].date,
  plateformes: ["Windows"],
  architecture: "Windows 10 / 11, 64 bits",
  githubUrl: REPO,
  releasesUrl: `${REPO}/releases`,
  issuesUrl: `${REPO}/issues/new`,
  presentation,
  versions,
};

// Phrase générée à partir du changelog : « La version 1.3.1 apporte 10 nouveautés, 14 modifications et 5 corrections. »
export function describeVersion(v) {
  const n = Object.fromEntries(v.sections.map((s) => [s.kind, s.items.length]));
  const plur = (k, one, many) => (n[k] ? `${n[k]} ${n[k] > 1 ? many : one}` : null);
  const parts = [plur("new", "nouveauté", "nouveautés"), plur("changed", "modification", "modifications"), plur("fixed", "correction", "corrections")].filter(Boolean);
  const list = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} et ${parts.at(-1)}` : parts[0];
  return `La version ${v.version} apporte ${list}.`;
}

export const logiciels = { "skript-draft": skriptDraft };

export function getLogicielBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  return logiciels[slug.toLowerCase()] || null;
}

export function getAllLogiciels() {
  return Object.values(logiciels);
}

export default logiciels;
