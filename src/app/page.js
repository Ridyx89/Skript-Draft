import Link from 'next/link';
import { logiciels } from '../data/logiciels';
import { SkriptLogo } from '../components/Navbar';

export default function HomePage() {
  const listeLogiciels = Object.values(logiciels || {});

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Section Héro */}
      <section className="text-center py-12 sm:py-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          Écosystème logiciel libre &amp; open-source
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
          Des outils pensés pour la{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            clarté et la rapidité
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-300 leading-relaxed mb-10">
          Découvrez et téléchargez nos applications de bureau multiplateformes conçues
          pour accompagner la prise de notes, l&apos;organisation et la productivité au quotidien.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/skript-draft/download"
            className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all"
          >
            Télécharger Skript Draft
          </Link>
          <Link
            href="/skript-draft"
            className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold transition-all"
          >
            Découvrir le logiciel
          </Link>
        </div>
      </section>

      {/* Grille des logiciels */}
      <section className="mt-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Nos applications</h2>
          <span className="text-sm text-slate-400">
            {listeLogiciels.length} {listeLogiciels.length > 1 ? 'logiciels disponibles' : 'logiciel disponible'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {listeLogiciels.map((app) => {
            const versionActuelle =
              app?.version ||
              app?.derniereVersion?.version ||
              (Array.isArray(app?.changelogs) && app.changelogs[0]?.version) ||
              '1.3.1';

            return (
              <div
                key={app.slug}
                className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-slate-900/60 backdrop-blur-xl hover:border-indigo-500/40 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 shrink-0">
                      <SkriptLogo className="w-10 h-10" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-white">{app.nom}</h3>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          v{versionActuelle}
                        </span>
                        {app.categorie && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10">
                            {app.categorie}
                          </span>
                        )}
                      </div>

                      <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                        {app.tagline || app.descriptionCourte || app.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-slate-400">
                        <span>Windows</span>
                        <span>•</span>
                        <span>macOS</span>
                        <span>•</span>
                        <span>Linux</span>
                        <span>•</span>
                        <span>Gratuit &amp; Open-Source</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                    <Link
                      href={`/${app.slug}`}
                      className="w-full sm:w-auto text-center px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-sm font-medium transition-all"
                    >
                      Présentation
                    </Link>
                    <Link
                      href={`/${app.slug}/changelogs`}
                      className="w-full sm:w-auto text-center px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-sm font-medium transition-all"
                    >
                      Nouveautés
                    </Link>
                    <Link
                      href={`/${app.slug}/download`}
                      className="w-full sm:w-auto text-center px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-500/20 transition-all"
                    >
                      Télécharger
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
