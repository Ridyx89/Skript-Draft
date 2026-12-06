import fs from "node:fs";
import path from "node:path";

// Captures d'écran, rangées par version : public/screenshots/1.3.1/01-ruban-et-feuille.png, etc.
// Le site n'affiche que celles de la version demandée (la dernière). Si ce sous-dossier n'existe pas ou est vide,
// il utilise les images posées directement dans public/screenshots/.
// Le nom du fichier donne l'ordre (tri numérique) et la légende : « 01-ruban-et-feuille.png » → « Ruban et feuille ».
const ROOT = path.join(process.cwd(), "public", "screenshots");
const EXT = /\.(png|jpe?g|webp|avif|gif)$/i;

function label(file) {
  const t = file.replace(EXT, "").replace(/^\d+[-_. ]*/, "").replace(/[-_]+/g, " ").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : "Capture d’écran de Skript Draft";
}

function list(dir, urlBase) {
  try {
    return fs.readdirSync(dir).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))
      .map((f) => ({ src: `${urlBase}/${encodeURIComponent(f)}`, alt: label(f), caption: label(f) }));
  } catch {
    return [];
  }
}

export function getScreenshots(version) {
  for (const sub of version ? [version, `v${version}`] : []) {
    const found = list(path.join(ROOT, sub), `/screenshots/${sub}`);
    if (found.length) return found;
  }
  return list(ROOT, "/screenshots");
}
