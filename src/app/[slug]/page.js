import { notFound } from 'next/navigation';
import Link from 'next/link';
import { logiciels } from '../../../data/logiciels';

export async function generateStaticParams() {
  return logiciels.map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const app = logiciels.find((item) => item.slug === slug);

  if (!app) {
    return { title: 'Logiciel introuvable | Skript Draft' };
  }

  return {
    title: `${app.nom} — Présentation | Skript Draft`,
    description: app.descriptionCourte,
  };
}

export default async function PresentationPage({ params }) {
  const { slug } = await params;
  const app = logiciels.find((item) => item.slug === slug);

  if (!app) {
    notFound();
  }

  return (
    <main className="page-container">
      {/* En-tête de présentation */}
      <header className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <span style={{
            display: 'inline-block',
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            fontSize: '0.85rem',
            fontWeight: 600,
            background: 'rgba(99, 102, 241, 0.2)',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            color: '#c7d2fe'
          }}>
            Dernière version : v{app.versionActuelle}
          </span>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link href={`/${app.slug}/telecharger`} className="btn-primary">
              Télécharger
            </Link>
            <Link href={`/${app.slug}/changelogs`} className="btn-secondary">
              Changelogs
            </Link>
          </div>
        </div>

        <h1 className="gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>
          {app.nom}
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.6, maxWidth: '800px' }}>
          {app.descriptionCourte}
        </p>
      </header>

      {/* Sections détaillées de présentation */}
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {app.presentation?.map((section, index) => (
          <section key={index} className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '1rem', color: '#fff' }}>
              {section.titre}
            </h2>

            {section.contenu && (
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.7, marginBottom: section.points ? '1.25rem' : 0 }}>
                {section.contenu}
              </p>
            )}

            {section.points && section.points.length > 0 && (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                {section.points.map((point, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    color: 'rgba(255, 255, 255, 0.88)',
                    lineHeight: 1.5
                  }}>
                    <span style={{ color: '#818cf8', fontWeight: 'bold', marginTop: '0.1rem' }}>✦</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
