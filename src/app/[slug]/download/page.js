import { notFound } from "next/navigation";
import { getLogicielBySlug } from "@/data/logiciels";

export const metadata = { title: "Télécharger" };

export default async function DownloadPage({ params }) {
  const app = getLogicielBySlug((await params).slug);
  if (!app) notFound();
  const v = app.versions[0];
  return (
    <>
      <section className="panel dl-head">
        <div>
          <h2>Version {v.version}</h2>
          <p className="muted">Publiée le {v.date}</p>
        </div>
        <span className="badge current-ver">Actuelle</span>
      </section>
      <div className="stack">
        <article className="cl-entry os">
          <div>
            <h3>Windows</h3>
            <span className="muted small">{app.architecture}</span>
          </div>
          <div className="file-btns">
            <a className="btn btn-primary" href={v.setup.url}>Installateur {v.setup.taille && <small>{v.setup.taille}</small>}</a>
            <a className="btn" href={v.portable.url}>Version portable {v.portable.taille && <small>{v.portable.taille}</small>}</a>
          </div>
        </article>
      </div>
      <p className="muted small">Une autre version ? Consulte les <a className="link-btn" href={`/${app.slug}/archives`}>anciennes versions</a>.</p>
    </>
  );
}
