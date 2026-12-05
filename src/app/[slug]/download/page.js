import { logiciels } from "../../../data/logiciels";

export default async function DownloadPage({ params }) {
  const { slug } = await params;
  const { derniereVersion } = logiciels[slug];

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center gap-3 mb-1">
        <h2 className="text-xl font-bold">Version {derniereVersion.version}</h2>
        <span className="badge current-ver">Actuelle</span>
      </div>
      <p className="text-xs mb-6" style={{ color: "var(--muted)" }}>
        Publiée le {derniereVersion.date} • Windows (64-bit)
      </p>

      <div className="flex flex-wrap gap-3">
        {derniereVersion.setupUrl && (
          <a href={derniereVersion.setupUrl} className="btn-grad">
            Télécharger l’installateur (Setup .exe)
          </a>
        )}
        {derniereVersion.portableUrl && (
          <a href={derniereVersion.portableUrl} className="btn-soft">
            Télécharger la version Portable (.exe)
          </a>
        )}
      </div>
    </div>
  );
}
