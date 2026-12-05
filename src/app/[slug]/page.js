import Link from 'next/link';
import { notFound } from 'next/navigation';
import { logiciels } from '@/data/logiciels';

export async function generateStaticParams() {
  return Object.keys(logiciels).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const logiciel = logiciels[slug];

  if (!logiciel) {
    return {
      title: 'Application introuvable | Skript Draft',
    };
  }

  return {
    title: `${logiciel.nom} — Présentation | Skript Draft`,
    description: logiciel.sousTitre || logiciel.description,
  };
}

export default async function LogicielPresentationPage({ params }) {
  const { slug } = await params;
  const logiciel = logiciels[slug];

  if (!logiciel) {
    notFound();
  }

  const sections = Array.isArray(logiciel.presentation) ? logiciel.presentation : [];

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="glass-panel rounded-3xl p-8 sm:p-12 mb-10 border border-white/10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Version {logiciel.versionActuelle}
          </span>
          {logiciel.plateformes && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10">
              {logiciel.plateformes}
            </span>
          )}
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
          {logiciel.nom}
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-3xl">
          {logiciel.sousTitre || logiciel.description}
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href={`/${slug}/telecharger`}
            className="btn-primary px-6 py-3 rounded-xl font-semibold text-white transition-all"
          >
            Télécharger v{logiciel.versionActuelle}
          </Link>
          <Link
            href={`/${slug}/changelogs`}
            className="px-6 py-3 rounded-xl font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
          >
            Notes de mise à jour
          </Link>
        </div>
      </div>

      {sections.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, index) => (
            <section
              key={section.id || index}
              id={section.id}
              className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10"
            >
              <h2 className="text-xl font-bold text-white mb-3">
                {section.titre}
              </h2>
              {section.contenu && (
                <p className="text-slate-300 leading-relaxed mb-4">
                  {section.contenu}
                </p>
              )}
              {Array.isArray(section.points) && section.points.length > 0 && (
                <ul className="space-y-2 text-slate-300 text-sm">
                  {section.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-indigo-400 mt-1">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
