import Link from "next/link";
import { SkriptLogo } from "@/components/Logo";
import { getAllLogiciels } from "@/data/logiciels";

export default function HomePage() {
  const apps = getAllLogiciels();
  const hero = apps[0];
  return (
    <>
      <section className="panel hero">
        <SkriptLogo className="hero-logo" />
        <span className="badge current-ver">Version {hero.version} « {hero.nomVersion} » disponible</span>
        <h1><span className="grad-text">{hero.nom}</span></h1>
        <p className="lead">{hero.slogan}</p>
        <p className="sub">{hero.description}</p>
        <div className="row">
          <Link href={`/${hero.slug}/download`} className="top-btn lg ai-top-btn">Télécharger gratuitement</Link>
          <Link href={`/${hero.slug}`} className="top-btn lg">Découvrir le logiciel</Link>
        </div>
        <div className="row">
          {hero.plateformes.map((p) => <span className="badge" key={p}>{p}</span>)}
          <span className="badge">{hero.licence}</span>
        </div>
      </section>

      <h2 className="sec-title">Nos applications</h2>
      <div className="stack">
        {apps.map((app) => (
          <article className="cl-entry app-card" key={app.slug}>
            <SkriptLogo className="card-logo" />
            <div className="grow">
              <strong>{app.nom}</strong> <span className="badge">v{app.version}</span>
              <p className="muted">{app.description}</p>
            </div>
            <div className="file-btns">
              <Link className="btn" href={`/${app.slug}`}>Présentation</Link>
              <Link className="btn" href={`/${app.slug}/changelogs`}>Nouveautés</Link>
              <Link className="btn btn-primary" href={`/${app.slug}/download`}>Télécharger</Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
