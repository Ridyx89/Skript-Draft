import Link from "next/link";
import { logiciels } from "../data/logiciels";

export default function Home() {
  const liste = Object.entries(logiciels);

  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <header className="glass-panel p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in">
        <div>
          <h1 className="brand-grad text-3xl tracking-tight">Mes Logiciels</h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            Suite d’outils gratuits conçus pour la productivité et le quotidien.
          </p>
        </div>
        <span className="badge self-start sm:self-center">
          {liste.length} {liste.length > 1 ? "applications disponibles" : "application disponible"}
        </span>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {liste.map(([slug, app]) => (
          <article key={slug} className="glass-panel p-6 flex flex-col justify-between animate-in">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2 className="text-xl font-bold">{app.nom}</h2>
                <span className="badge current-ver">v{app.derniereVersion.version}</span>
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                {app.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <Link href={`/${slug}/download`} className="btn-grad flex-1">
                Télécharger
              </Link>
              <Link href={`/${slug}`} className="btn-soft">
                Découvrir
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
