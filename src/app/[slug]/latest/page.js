import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import LatestNotes from "@/components/LatestNotes";
import { UnsignedNote } from "@/components/UnsignedNote";
import { getScreenshots } from "@/lib/screenshots";
import { describeVersion, getLogicielBySlug } from "@/data/logiciels";

export const metadata = { title: "Dernière version" };

export default async function LatestPage({ params }) {
  const { slug } = await params;
  const app = getLogicielBySlug(slug);
  if (!app) notFound();
  const v = app.versions[0];
  const shots = getScreenshots(v.version);
  return (
    <>
      <section className="panel latest-head">
        <span className="badge current-ver">Dernière version</span>
        <h2>{v.titre}</h2>
        <p className="muted small">Version {v.version}, {v.nom}, publiée le {v.date}</p>
        <p className="lead">{describeVersion(v)}</p>
        <div className="stats">
          {v.sections.map((s) => <span key={s.kind} className={`stat cat-${s.kind}`}>{s.items.length} {s.label.toLowerCase()}</span>)}
        </div>
        <div className="file-btns">
          <Link className="top-btn ai-top-btn" href={`/${slug}/download`}>Télécharger la {v.version}</Link>
          <Link className="btn" href={`/${slug}/changelogs`}>Voir tout l’historique</Link>
        </div>
        <UnsignedNote />
      </section>
      {shots.length > 0 && (
        <>
          <h2 className="sec-title">Aperçu de la version {v.version}</h2>
          <Gallery shots={shots} />
        </>
      )}
      <h2 className="sec-title">Ce qui change</h2>
      <LatestNotes sections={v.sections} />
    </>
  );
}
