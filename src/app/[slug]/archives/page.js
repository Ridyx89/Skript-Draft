import { notFound } from "next/navigation";
import { UnsignedNote } from "@/components/UnsignedNote";
import { getAppLive } from "@/lib/app-data";

export const metadata = { title: "Anciennes versions" };

export default async function ArchivesPage({ params }) {
  const app = await getAppLive((await params).slug);
  if (!app) notFound();
  return (
    <>
    <UnsignedNote variant="full" />
    <div className="stack">
      {app.versions.map((v, i) => (
        <article key={v.version} id={`v${v.version}`} style={{ "--i": i }} className={`cl-entry${i === 0 ? " current" : ""}`}>
          <div className="ar-top">
            <strong className="ar-title">Version {v.version}</strong>
            <span className="badge">{v.nom}</span>
            {i === 0 && <span className="badge current-ver">Actuelle</span>}
            <span className="muted small">{v.date}</span>
          </div>
          <p className="ar-note">{v.titre}</p>
          <div className="file-btns">
            <a className="chip" href={v.setup.url}>Installateur (.exe)</a>
            {v.portable && <a className="chip" href={v.portable.url}>Portable (.exe)</a>}
            {v.releaseUrl && <a className="chip" href={v.releaseUrl} target="_blank" rel="noopener noreferrer">Notes sur GitHub</a>}
          </div>
        </article>
      ))}
    </div>
    </>
  );
}
