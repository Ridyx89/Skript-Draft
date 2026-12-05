import { notFound } from "next/navigation";
import { getLogicielBySlug } from "@/data/logiciels";

export const metadata = { title: "Anciennes versions" };

export default async function ArchivesPage({ params }) {
  const app = getLogicielBySlug((await params).slug);
  if (!app) notFound();
  return (
    <div className="stack">
      {app.archives.map((v) => (
        <article key={v.version} id={`v${v.version}`} className={`cl-entry${v.actuelle ? " current" : ""}`}>
          <div className="ar-top">
            <strong className="ar-title">Version {v.version}</strong>
            <span className="badge">« {v.nom} »</span>
            {v.actuelle && <span className="badge current-ver">Actuelle</span>}
            <span className="muted small">{v.date}</span>
          </div>
          <p className="ar-note">{v.note}</p>
          <div className="file-btns">
            {v.fichiers.map((f) => <a key={f.url} className="chip" href={f.url}>{f.label}</a>)}
            <a className="chip" href={v.releaseUrl} target="_blank" rel="noopener noreferrer">Notes sur GitHub</a>
          </div>
        </article>
      ))}
    </div>
  );
}
