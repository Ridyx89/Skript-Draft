import { logiciels } from "../../../data/logiciels";

export default async function ArchivesPage({ params }) {
  const { slug } = await params;
  const app = logiciels[slug];

  if (!app.anciennesVersions || app.anciennesVersions.length === 0) {
    return (
      <div className="glass-panel p-6 text-sm" style={{ color: "var(--muted)" }}>
        Aucune ancienne version archivée pour le moment.
      </div>
    );
  }

  return (
    <div className="glass-panel p-6 space-y-3">
      {app.anciennesVersions.map((v) => {
        const estAncienNom = v.nomVersion && v.nomVersion !== app.nom;

        return (
          <div key={v.version} className="cl-entry flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold">Version {v.version}</span>
              {estAncienNom && (
                <span className="badge" style={{ opacity: 0.85 }}>
                  sous le nom « {v.nomVersion} »
                </span>
              )}
              <span className="text-xs ml-1" style={{ color: "var(--muted)" }}>
                {v.date}
              </span>
            </div>

            <div className="flex gap-2">
              {v.setupUrl && (
                <a href={v.setupUrl} className="btn-soft text-xs py-1.5 px-3">
                  Setup (.exe)
                </a>
              )}
              {v.portableUrl && (
                <a href={v.portableUrl} className="btn-soft text-xs py-1.5 px-3">
                  Portable (.exe)
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
