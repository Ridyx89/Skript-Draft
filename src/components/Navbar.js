"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logiciels } from "../data/logiciels";

export function SkriptLogo({ size = 34 }) {
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} className="rounded-lg shadow-sm flex-none" aria-hidden="true">
      <defs>
        <linearGradient id="nav-skript-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="nav-glass-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#nav-skript-bg)" />
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#nav-glass-sheen)" />
      <rect x="26" y="26" width="460" height="460" rx="110" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="4" />
      <rect x="128" y="108" width="236" height="296" rx="34" fill="#ffffff" />
      <line x1="176" y1="126" x2="176" y2="386" stroke="#ec4899" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" />
      <rect x="198" y="164" width="126" height="16" rx="8" fill="#7c3aed" fillOpacity="0.85" />
      <rect x="198" y="206" width="110" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
      <rect x="198" y="244" width="124" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
      <rect x="198" y="282" width="76" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
      <g transform="translate(332, 312) rotate(38)">
        <rect x="-18" y="-76" width="36" height="112" rx="12" fill="#1e1b4b" stroke="#ffffff" strokeWidth="6" />
        <rect x="-15" y="12" width="30" height="10" fill="#ec4899" />
        <polygon points="-16,36 16,36 0,68" fill="#ffffff" stroke="#1e1b4b" strokeWidth="5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const apps = Object.entries(logiciels);
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b"
      style={{
        background: "var(--panel)",
        borderColor: "var(--line)",
        backdropFilter: "blur(16px) saturate(1.3)",
      }}
    >
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <SkriptLogo size={36} />
          <div>
            <div className="brand-grad text-base leading-tight">Mes Logiciels</div>
            <div className="text-[11px]" style={{ color: "var(--muted)" }}>
              Applications gratuites
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 flex-wrap">
          <Link
            href="/"
            className={`btn-soft text-xs py-2 px-3.5 ${pathname === "/" ? "font-bold" : ""}`}
            style={pathname === "/" ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}
          >
            Accueil
          </Link>

          {apps.map(([slug, app]) => {
            const isOpen = openMenu === slug;
            const isSectionActive = pathname.startsWith(`/${slug}`);
            const subItems = [
              { href: `/${slug}`, label: "Présentation complète" },
              { href: `/${slug}/download`, label: `Télécharger (v${app.derniereVersion.version})`, badge: "Dernière" },
              { href: `/${slug}/changelogs`, label: "Changelogs" },
              { href: `/${slug}/archives`, label: "Anciennes versions" },
            ];

            return (
              <div
                key={slug}
                className="relative"
                onMouseEnter={() => setOpenMenu(slug)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : slug)}
                  className="btn-soft text-xs py-2 px-3.5"
                  style={isSectionActive ? { borderColor: "var(--accent)", color: "var(--accent)" } : undefined}
                  aria-expanded={isOpen}
                >
                  <span>{app.nom}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`nav-chevron ${isOpen ? "open" : ""}`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div className={`nav-dropdown ${isOpen ? "open" : ""}`}>
                  {subItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`nav-drop-item ${pathname === item.href ? "active" : ""}`}
                    >
                      <span>{item.label}</span>
                      {item.badge && <span className="badge current-ver">{item.badge}</span>}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}

          <Link href="/bug-report" className="btn-grad text-xs py-2 px-3.5 ml-1">
            Signaler un bug
          </Link>
        </nav>
      </div>
    </header>
  );
}
