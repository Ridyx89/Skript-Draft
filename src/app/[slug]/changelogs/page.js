'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { logiciels } from '@/data/logiciels';

export default function ChangelogsPage({ params }) {
  const resolvedParams = use(params);
  const logiciel = logiciels.find((l) => l.slug === resolvedParams.slug);

  if (!logiciel) {
    notFound();
  }

  const [openVersions, setOpenVersions] = useState(() => {
    const initial = {};
    if (logiciel.changelogs && logiciel.changelogs.length > 0) {
      initial[logiciel.changelogs[0].version] = true;
    }
    return initial;
  });

  const toggleVersion = (version) => {
    setOpenVersions((prev) => ({
      ...prev,
      [version]: !prev[version],
    }));
  };

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Link
            href={`/${logiciel.slug}`}
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            ← Retour à {logiciel.nom}
          </Link>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          Notes de mise à jour — <span className="text-gradient">{logiciel.nom}</span>
        </h1>
        <p className="text-slate-300 text-lg">
          Historique complet des versions, nouveautés et correctifs de l&apos;application.
        </p>
      </div>

      <div className="space-y-4">
        {logiciel.changelogs?.map((release, index) => {
          const isOpen = !!openVersions[release.version];
          return (
            <div
              key={release.version}
              className="glass-panel rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
            >
              <button
                type="button"
                onClick={() => toggleVersion(release.version)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                    v{release.version}
                  </span>
                  {release.titre && (
                    <span className="text-lg font-semibold text-white">
                      {release.titre}
                    </span>
                  )}
                  {index === 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      Dernière version
                    </span>
                  )}
                  {release.date && (
                    <span className="text-sm text-slate-400">
                      • {release.date}
                    </span>
                  )}
                </div>

                <span
                  className={`text-slate-400 transition-transform duration-300 ml-4 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  ▼
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-white/10 space-y-5 animate-fadeIn">
                  {release.categories ? (
                    release.categories.map((cat, idx) => (
                      <div key={idx}>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 mb-2">
                          {cat.nom}
                        </h3>
                        <ul className="space-y-2 text-slate-300 text-sm sm:text-base">
                          {cat.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2.5">
                              <span className="text-indigo-400 mt-1">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <ul className="space-y-2 text-slate-300 text-sm sm:text-base">
                      {release.changements?.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-indigo-400 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pt-2">
                    <Link
                      href={`/${logiciel.slug}/telecharger`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-indigo-200 transition-colors"
                    >
                      Télécharger cette version →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
