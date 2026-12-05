import Link from "next/link";
import "./globals.css";
import { logiciels } from "../data/logiciels";

export const metadata = {
  title: "Mes Logiciels — Skript Draft",
  description: "Téléchargement gratuit de mes applications",
};

export default function RootLayout({ children }) {
  const apps = Object.entries(logiciels);

  return (
    <html lang="fr">
      <body>
        {/* Barre de navigation fixe en haut */}
        <header
          className="sticky top-0 z-50 border-b"
          style={{
            background: "var(--panel)",
            borderColor: "var(--line)",
            backdropFilter: "blur(16px) saturate(1.3)",
          }}
        >
          <div className="max-w-4xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
            <Link href="/" className="brand-grad text-lg tracking-tight no-underline">
              Mes Logiciels
            </Link>

            <nav className="flex items-center gap-2">
              <Link href="/" className="btn-soft text-xs py-1.5 px-3">
                Accueil
              </Link>
              {apps.map(([slug, app]) => (
                <Link key={slug} href={`/${slug}`} className="btn-soft text-xs py-1.5 px-3">
                  {app.nom}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
