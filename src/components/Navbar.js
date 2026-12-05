"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logiciels } from "@/data/logiciels";

export function SkriptLogo({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skriptGradBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="skriptGradStroke" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E0E7FF" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#skriptGradBg)" />
      <rect
        x="4.75"
        y="4.75"
        width="54.5"
        height="54.5"
        rx="15.25"
        stroke="white"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      {/* Lignes cahier Seyes stylisees */}
      <line x1="16" y1="22" x2="48" y2="22" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="32" x2="48" y2="32" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="42" x2="48" y2="42" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="22" y1="15" x2="22" y2="49" stroke="#F43F5E" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
      {/* Plume / Trait d'ecriture fluide */}
      <path
        d="M20 43.5C24.5 41.5 29.5 36.5 34.5 29.5C38.5 23.9 42.5 19.5 46 18C44.8 22.2 41.2 27.6 36.5 32.8C31.8 38 26.2 42.2 20 43.5Z"
        fill="url(#skriptGradStroke)"
      />
      <path
        d="M18.5 45.5C23.5 44.5 28.5 44.8 34 45.2C38.5 45.5 42.5 44.8 46.5 43.2"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  const listeLogiciels = Object.values(logiciels || {});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const toggleDropdown = (slug) => {
    setOpenDropdown((prev) => (prev === slug ? null : slug));
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30"
          : "bg-slate-950/60 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo + Titre */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="transition-transform duration-300 group-hover:scale-105">
            <SkriptLogo size={34} />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-white tracking-tight text-base leading-none">
              Skript <span className="text-indigo-400">Draft</span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5">
              Hub &amp; Releases
            </span>
          </div>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-2">
          <Link
            href="/"
            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              pathname === "/"
                ? "bg-white/10 text-white shadow-inner"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            Accueil
          </Link>

          {listeLogiciels.map((app) => {
            const isActive = pathname?.startsWith(`/${app.slug}`);
            const isOpen = openDropdown === app.slug;

            return (
              <div
                key={app.slug}
                className="relative"
                onMouseEnter={() => setOpenDropdown(app.slug)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => toggleDropdown(app.slug)}
                  aria-expanded={isOpen}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive || isOpen
                      ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"
                      : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <span>{app.nom}</span>
                  {app.versionActuelle && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-400/20">
                      v{app.versionActuelle}
                    </span>
                  )}
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-indigo-300" : "text-slate-400"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Menu Deroulant Anime */}
                <div
                  className={`dropdown-menu absolute left-0 mt-2 w-64 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/60 p-2 transition-all duration-200 origin-top-left ${
                    isOpen
                      ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                  }`}
                >
                  <div className="px-3 py-2 border-b border-white/5 mb-1.5">
                    <p className="text-xs font-semibold text-white">{app.nom}</p>
                    <p className="text-[11px] text-slate-400 line-clamp-1">
                      {app.accroche || "Cahier numérique & éditeur Seyès"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <Link
                      href={`/${app.slug}`}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                        pathname === `/${app.slug}`
                          ? "bg-indigo-500/20 text-indigo-300 font-medium"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>Présentation</span>
                      <span className="text-xs text-slate-500">Aperçu</span>
                    </Link>

                    <Link
                      href={`/${app.slug}/download`}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                        pathname === `/${app.slug}/download`
                          ? "bg-indigo-500/20 text-indigo-300 font-medium"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>Télécharger</span>
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-medium">
                        v{app.versionActuelle}
                      </span>
                    </Link>

                    <Link
                      href={`/${app.slug}/changelogs`}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                        pathname === `/${app.slug}/changelogs`
                          ? "bg-indigo-500/20 text-indigo-300 font-medium"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>Notes de version</span>
                      <span className="text-xs text-slate-500">
                        {app.changelogs?.length || 6} v.
                      </span>
                    </Link>

                    <Link
                      href={`/${app.slug}/archives`}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                        pathname === `/${app.slug}/archives`
                          ? "bg-indigo-500/20 text-indigo-300 font-medium"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>Archives</span>
                      <span className="text-xs text-slate-500">Anciennes</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Actions droite + Bouton Mobile */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://github.com/Ridyx89/Skript-Draft/issues/new"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-rose-500/15 text-slate-200 hover:text-rose-200 border border-white/10 hover:border-rose-500/30 transition-all duration-200"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
            <span>Signaler un bug</span>
          </a>

          {/* Bouton Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Ouvrir le menu"
            className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-5 space-y-3">
          <Link
            href="/"
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
              pathname === "/"
                ? "bg-indigo-500/20 text-indigo-300"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            Accueil
          </Link>

          {listeLogiciels.map((app) => (
            <div key={app.slug} className="rounded-2xl bg-white/[0.03] border border-white/10 p-3 space-y-1.5">
              <div className="flex items-center justify-between px-2 pb-1.5 border-b border-white/5">
                <span className="text-sm font-semibold text-white">{app.nom}</span>
                {app.versionActuelle && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                    v{app.versionActuelle}
                  </span>
                )}
              </div>
              <Link
                href={`/${app.slug}`}
                className="block px-2.5 py-1.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                Présentation
              </Link>
              <Link
                href={`/${app.slug}/download`}
                className="block px-2.5 py-1.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                Télécharger
              </Link>
              <Link
                href={`/${app.slug}/changelogs`}
                className="block px-2.5 py-1.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                Notes de version
              </Link>
              <Link
                href={`/${app.slug}/archives`}
                className="block px-2.5 py-1.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              >
                Archives
              </Link>
            </div>
          ))}

          <a
            href="https://github.com/Ridyx89/Skript-Draft/issues/new"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/15 text-rose-200 border border-rose-500/30"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span>Signaler un bug sur GitHub</span>
          </a>
        </div>
      )}
    </header>
  );
}
