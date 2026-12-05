import { notFound } from "next/navigation";
import { getLogicielBySlug } from "@/data/logiciels";

export const metadata = { title: "Télécharger" };

export default async function DownloadPage({ params }) {
  const app = getLogicielBySlug((await params).slug);
  if (!app) notFound();
  return (
    <>
      <section className="panel dl-head">
        <div>
          <h2>Version {app.version} « {app.nomVersion} »</h2>
          <p className="muted">Publiée le {app.dateVersion}, gratuite et sans compte.</p>
        </div>
        <span className="badge current-ver">Actuelle</span>
      </section>
      <div className="stack">
        {app.telechargements.map((os) => (
          <article className="cl-entry os" key={os.os}>
            <div>
              <h3>{os.os}</h3>
              <span className="muted small">{os.architecture}</span>
            </div>
            <div className="file-btns">
              <a className="btn btn-primary" href={os.installateur.url}>{os.installateur.nom} <small>{os.installateur.taille}</small></a>
              <a className="btn" href={os.portable.url}>{os.portable.nom} <small>{os.portable.taille}</small></a>
            </div>
          </article>
        ))}
      </div>
      <p className="muted small">Un autre système ou une autre version ? <a className="link-btn" href={app.releasesUrl} target="_blank" rel="noopener noreferrer">Toutes les releases sur GitHub</a>.</p>
    </>
  );
}
