"use client";

import Link from "next/link";
import { usePathname, notFound } from "next/navigation";
import { use } from "react";
import { logiciels } from "../../data/logiciels";

export default function AppLayout({ children, params }) {
  const { slug } = use(params);
  const pathname = usePathname();
  const app = logiciels[slug];

  if (!app) notFound();

  const tabs = [
    { href: `/${slug}`, label: "Présentation" },
    { href: `/${slug}/download`, label: `Télécharger (v${app.derniereVersion.version})` },
    { href: `/${slug}/changelogs`, label: "Changelogs" },
    { href: `/${slug}/archives`, label: "Anciennes versions" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 py-10">
      <div className="mb-4">
        <Link href="/" className="btn-soft text-xs py-1.5 px-3">
          ← Retour aux logiciels
        </Link>
      </div>

      <div className="glass-panel p-6 mb-6 animate-in">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h1 className="brand-grad text-3xl">{app.nom}</h1>
          <span className="badge current-ver">Dernière version : v{app.derniereVersion.version}</span>
        </div>
        <p className="text-sm mb-5" style={{ color: "var(--muted)" }}>
          {app.tagline}
        </p>

        <nav className="rb-tabs">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`rb-tab ${isActive ? "on" : ""}`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <main className="animate-in">{children}</main>
    </div>
  );
}
