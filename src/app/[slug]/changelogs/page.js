import { logiciels } from "../../../data/logiciels";

const SECTION_META = {
  new: { label: "Nouveautés", className: "cl-new" },
  changed: { label: "Modifications", className: "cl-changed" },
  fixed: { label: "Corrections", className: "cl-fixed" },
};

export default async function ChangelogsPage({ params }) {
  const { slug } = await params;
  const app = logiciels[slug];

  return (
    <div className="glass-panel p-6 space-y-4">
      {app.changelogs.map((log, index) => {
        const isCurrent = index === 0;
        const estAncienNom = log.nomVersion && log.nomVersion !== app.nom;

        return (
          <div key={log.version} className={`cl-entry ${isCurrent ? "current" : ""}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-base">v{log.version}</span>
                {isCurrent && <span className="badge current-ver">Version actuelle</span>}
                {estAncienNom && (
                  <span className="badge" style={{ opacity: 0.85 }}>
                    sous le nom « {log.nomVersion} »
                  </span>
                )}
              </div>
              <span className="cl-date">{log.date}</span>
            </div>

            {log.title && <div className="font-semibold text-sm mb-3">{log.title}</div>}

            {log.sections && (
              <div className="cl-sections">
                {log.sections.map((sec) => {
                  const meta = SECTION_META[sec.kind] || SECTION_META.new;
                  return (
                    <div key={sec.kind} className={`cl-sec ${meta.className}`}>
                      <div className="cl-sec-head mb-2">
                        <span>{meta.label}</span>
                        <span className="cl-count">{sec.items.length}</span>
                      </div>
                      <ul className="cl-items text-sm" style={{ color: "var(--text-2)" }}>
                        {sec.items.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}

            {log.items && (
              <ul className="cl-items text-sm mt-2" style={{ color: "var(--text-2)" }}>
                {log.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
