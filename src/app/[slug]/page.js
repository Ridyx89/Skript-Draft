import { notFound } from "next/navigation";
import { getLogicielBySlug } from "@/data/logiciels";

export async function generateMetadata({ params }) {
  const app = getLogicielBySlug((await params).slug);
  return app ? { title: `${app.nom} — Présentation`, description: app.description } : { title: "Introuvable" };
}

export default async function PresentationPage({ params }) {
  const app = getLogicielBySlug((await params).slug);
  if (!app) notFound();
  return (
    <div className="grid">
      {app.presentation.map((s, i) => (
        <section key={i} style={{ "--i": i }} className={`panel feat${i === 0 ? " wide" : ""}`}>
          <h2>{s.titre}</h2>
          <p>{s.contenu}</p>
          {s.points && <ul className="ticks">{s.points.map((p, j) => <li key={j}>{p}</li>)}</ul>}
        </section>
      ))}
    </div>
  );
}
