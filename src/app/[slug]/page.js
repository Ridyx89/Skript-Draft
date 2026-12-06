import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { getScreenshots } from "@/lib/screenshots";
import { getLogicielBySlug } from "@/data/logiciels";
import { getAppLive } from "@/lib/app-data";

export async function generateMetadata({ params }) {
  const app = getLogicielBySlug((await params).slug);
  return app ? { title: `${app.nom} — Présentation`, description: app.description } : { title: "Introuvable" };
}

export default async function PresentationPage({ params }) {
  const app = await getAppLive((await params).slug);
  if (!app) notFound();
  const shots = getScreenshots(app.screenshotsVersion);
  const [intro, ...rest] = app.presentation;
  const card = (s, i) => (
        <section key={i} style={{ "--i": i }} className="panel feat">
          <h2>{s.titre}</h2>
          <p>{s.contenu}</p>
          {s.points && <ul className="ticks">{s.points.map((p, j) => <li key={j}>{p}</li>)}</ul>}
        </section>
  );
  return (
    <>
      <section className="panel feat intro"><h2>{intro.titre}</h2><p>{intro.contenu}</p></section>
      {shots.length > 0 && (
        <>
          <h2 className="sec-title">Aperçu de l’application</h2>
          <Gallery shots={shots} />
        </>
      )}
      <div className="grid">{rest.map((s, i) => card(s, i))}</div>
    </>
  );
}
