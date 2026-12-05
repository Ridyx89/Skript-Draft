import Link from "next/link";
import { logiciels } from "../data/logiciels";
import { SkriptLogo } from "../components/Navbar";

export default function Home() {
  const liste = Object.entries(logiciels);

  return (
    <main className="max-w-5xl mx-auto px-5 py-10">
      <header className="glass-panel p-6 sm:p-8 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in">
        <div>
          <h1 className="brand-grad text-3xl sm:text-4xl tracking-tight">Mes Logiciels</h1>
          <p className="text-sm mt-1.5" style={{ color: "var(--muted)" }}>
            Suite d’outils gratuits pour Windows conçus pour la prise de notes, la productivité et le quotidien.
          </p>
        </div>
        <span className="badge self-start sm:self-center">
          {liste.length} {liste.length > 1 ? "applications disponibles" : "application disponible"}
        </span>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {liste.map(([slug, app]) => (
          <article key={slug} className="glass-panel p-6 flex flex-col justify-between animate-in">
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3.5">
                  <SkriptLogo size={46} />
                  <div>
                    <h2 className="text-xl font-bold leading-tight">{app.nom}</h2>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                      {app.sousTitre}
                    </div>
                  </div>
                </div>
                <span className="badge current-ver">v{app.derniereVersion.version}</span>
              </div>

              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                {app.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link href={`/${slug}/download`} className="btn-grad flex-1">
                Télécharger (v{app.derniereVersion.version})
              </Link>
              <Link href={`/${slug}`} className="btn-soft">
                Présentation
              </Link>
              <Link href={`/${slug}/changelogs`} className="btn-soft">
                Changelogs
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
