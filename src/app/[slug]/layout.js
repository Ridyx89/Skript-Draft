import { notFound } from "next/navigation";
import { SkriptLogo } from "@/components/Logo";
import TabBar from "@/components/TabBar";
import { getAllLogiciels } from "@/data/logiciels";
import { getAppLive } from "@/lib/app-data";

export function generateStaticParams() {
  return getAllLogiciels().map((a) => ({ slug: a.slug }));
}

export default async function AppLayout({ children, params }) {
  const { slug } = await params;
  const app = await getAppLive(slug);
  if (!app) notFound();

  const items = [
    { href: `/${slug}`, label: "Présentation", exact: true },
    { href: `/${slug}/latest`, label: "Dernière version", exact: true },
    { href: `/${slug}/download`, label: "Télécharger", exact: true },
    { href: `/${slug}/changelogs`, label: "Changelogs", exact: true },
    { href: `/${slug}/archives`, label: "Anciennes versions", exact: true },
  ];

  return (
    <>
      <section className="panel app-head">
        <div className="app-head-top">
          <SkriptLogo className="app-logo" />
          <div className="grow">
            <h1><span className="brand-name big">{app.nom}</span></h1>
            <p className="muted">{app.slogan}</p>
          </div>
          <span className="badge current-ver">Dernière version : v{app.version}</span>
        </div>
        <div className="badges">
          {app.plateformes.map((p) => <span className="badge" key={p}>{p}</span>)}
        </div>
        <TabBar items={items} label={`Navigation ${app.nom}`} />
      </section>
      {children}
    </>
  );
}
