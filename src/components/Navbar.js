"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logiciels } from "@/data/logiciels";

export function SkriptLogo({ className = "w-9 h-9", size }) {
  const style = size ? { width: size, height: size } : undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      style={style}
      aria-label="Logo Skript Draft"
    >
      <defs>
        <linearGradient id="skript-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>

        <linearGradient id="glass-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
        </linearGradient>

        <filter id="soft-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="14"
            floodColor="#2e1065"
            floodOpacity="0.28"
          />
        </filter>
      </defs>

      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#skript-bg)" />
      <rect x="24" y="24" width="464" height="464" rx="112" fill="url(#glass-sheen)" />
      <rect
        x="26"
        y="26"
        width="460"
        height="460"
        rx="110"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.22"
        strokeWidth="4"
      />

      <g filter="url(#soft-shadow)">
        <rect x="128" y="108" width="236" height="296" rx="34" fill="#ffffff" />

        <line
          x1="176"
          y1="126"
          x2="176"
          y2="386"
          stroke="#ec4899"
          strokeOpacity="0.45"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <rect x="198" y="164" width="126" height="16" rx="8" fill="#7c3aed" fillOpacity="0.85" />
        <rect x="198" y="206" width="110" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
        <rect x="198" y="244" width="124" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
        <rect x="198" y="282" width="76" height="14" rx="7" fill="#94a3b8" fillOpacity="0.55" />
      </g>

      <g transform="translate(332, 312) rotate(38)">
        <rect
          x="-18"
          y="-76"
          width="36"
          height="112"
          rx="12"
          fill="#1e1b4b"
          stroke="#ffffff"
          strokeWidth="6"
        />
        <rect x="-15" y="12" width="30" height="10" fill="#ec4899" />
        <polygon
          points="-16,36 16,36 0,68"
          fill="#ffffff"
          stroke="#1e1b4b"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  const appsList = Object.values(logiciels || {});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleDropdown = (slug) => {
    setOpenDropdown((prev) => (prev === slug ? null : slug));
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#090d16]/95 backdrop-blur-xl border-b border-white/15 shadow-lg shadow-black/50"
          : "bg-[#090d16]/85 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <SkriptLogo className="w-9 h-9 drop-shadow-md" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold tracking-tight text-base leading-none group-hover:text-violet-300 transition-colors">
                Skript Draft
              </span>
              <span className="text-[11px] text-slate-400 font-medium tracking-wider uppercase mt-0.5">
                Hub & Releases
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2" aria-label="Navigation principale">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === "/"
                  ? "text-white bg-white/10 shadow-inner"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              Accueil
            </Link>

            {appsList.map((app) => {
              const isAppActive = pathname?.startsWith(`/${app.slug}`);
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
                    aria-haspopup="true"
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isAppActive || isOpen
                        ? "text-white bg-white/10"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{app.nom}</span>
                    <span className="text-[11px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30 font-mono">
                      v{app.version}
                    </span>
                    <svg
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div
                    className={`absolute left-0 mt-1.5 w-64 origin-top-left rounded-xl bg-[#0e1424]/98 backdrop-blur-xl border border-white/15 shadow-2xl shadow-black/70 p-2 transition-all duration-200 ${
                      isOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                    }`}
                  >
                    <div className="px-3 py-2 border-b border-white/10 mb-1.5">
                      <p className="text-xs font-semibold text-white">{app.nom}</p>
                      <p className="text-[11px] text-slate-400 truncate">
                        Version actuelle : {app.version}
                      </p>
                    </div>

                    <Link
                      href={`/${app.slug}`}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        pathname === `/${app.slug}`
                          ? "bg-violet-500/20 text-white font-medium"
                          : "text-slate-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span className="w-7 h-7 rounded-md bg-violet-500/20 text-violet-300 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </span>
                      <div>
                        <div className="leading-tight">Présentation</div>
                        <div className="text-[11px] text-slate-400">Fonctionnalités & outils</div>
                      </div>
                    </Link>

                    <Link
                      href={`/${app.slug}/download`}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        pathname === `/${app.slug}/download`
                          ? "bg-pink-500/20 text-white font-medium"
                          : "text-slate-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span className="w-7 h-7 rounded-md bg-pink-500/20 text-pink-300 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </span>
                      <div>
                        <div className="leading-tight">Télécharger</div>
                        <div className="text-[11px] text-slate-400">Windows, macOS & Linux</div>
                      </div>
                    </Link>

                    <Link
                      href={`/${app.slug}/changelogs`}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        pathname === `/${app.slug}/changelogs`
                          ? "bg-purple-500/20 text-white font-medium"
                          : "text-slate-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span className="w-7 h-7 rounded-md bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </span>
                      <div>
                        <div className="leading-tight">Notes de version</div>
                        <div className="text-[11px] text-slate-400">Nouveautés & correctifs</div>
                      </div>
                    </Link>

                    <Link
                      href={`/${app.slug}/archives`}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        pathname === `/${app.slug}/archives`
                          ? "bg-amber-500/20 text-white font-medium"
                          : "text-slate-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <span className="w-7 h-7 rounded-md bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                        </svg>
                      </span>
                      <div>
                        <div className="leading-tight">Archives</div>
                        <div className="text-[11px] text-slate-400">Anciennes versions</div>
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/Ridyx89/Skript-Draft/issues/new"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200"
            >
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
              Signaler un bug
            </a>
          </div>

          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Ouvrir le menu"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#090d16]/98 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-5 space-y-3">
          <Link
            href="/"
            className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
              pathname === "/"
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            }`}
          >
            Accueil
          </Link>

          {appsList.map((app) => (
            <div key={app.slug} className="rounded-xl bg-white/[0.03] border border-white/10 p-2.5 space-y-1">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-sm font-semibold text-white">{app.nom}</span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-mono">
                  v{app.version}
                </span>
              </div>
              <Link
                href={`/${app.slug}`}
                className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10"
              >
                Présentation
              </Link>
              <Link
                href={`/${app.slug}/download`}
                className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10"
              >
                Télécharger
              </Link>
              <Link
                href={`/${app.slug}/changelogs`}
                className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10"
              >
                Notes de version
              </Link>
              <Link
                href={`/${app.slug}/archives`}
                className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10"
              >
                Archives
              </Link>
            </div>
          ))}

          <a
            href="https://github.com/Ridyx89/Skript-Draft/issues/new"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/10"
          >
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            Signaler un bug
          </a>
        </div>
      )}
    </header>
  );
}
