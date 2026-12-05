import fs from "node:fs";
import path from "node:path";

// Toute image déposée dans public/screenshots/ apparaît automatiquement sur le site (triée par nom de fichier).
// Le nom du fichier sert de légende : « 01-ruban-et-feuille.png » → « Ruban et feuille ».
const DIR = path.join(process.cwd(), "public", "screenshots");
const EXT = /\.(png|jpe?g|webp|avif|gif)$/i;

function label(file) {
  const t = file.replace(EXT, "").replace(/^\d+[-_. ]*/, "").replace(/[-_]+/g, " ").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : "Capture d’écran de Skript Draft";
}

export function getScreenshots() {
  try {
    return fs.readdirSync(DIR).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))
      .map((f) => ({ src: `/screenshots/${encodeURIComponent(f)}`, alt: label(f), caption: label(f) }));
  } catch {
    return [];
  }
}
