"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { logiciels } from "@/data/logiciels";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (slug) => {
    setOpenDropdown((prev) => (prev === slug ? null : slug));
  };

  return (
    <header ref={navRef} className="navbar-fixed">
      <div className="navbar-container">
        <Link
          href="/"
          className="navbar-brand"
          onClick={() => setOpenDropdown(null)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="navLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
            </defs>
            <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#navLogoGrad)" />
            <path
              d="M21 23C21 20.2386 23.2386 18 26 18H39C41.7614 18 44 20.2386 44 23C44 25.7614 41.7614 28 39 28H25C22.2386 28 20 30.2386 20 33C20 35.7614 22.2386 38 25 38H38C40.7614 38 43 40.2386 43 43C43 45.7614 40.7614 48 38 48H24"
              stroke="white"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Skript Draft</span>
        </Link>

        <nav className="navbar-links">
          {Object.values(logiciels).map((app) => {
            const isOpen = openDropdown === app.slug;
            return (
              <div key={app.slug} className="dropdown-wrapper">
                <button
                  type="button"
                  className={`dropdown-trigger ${isOpen ? "active" : ""}`}
                  onClick={() => toggleDropdown(app.slug)}
                  aria-expanded={isOpen}
                >
                  <span>{app.nom}</span>
                  <span className={`dropdown-arrow ${isOpen ? "open" : ""}`}>▼</span>
                </button>

                <div className={`dropdown-menu ${isOpen ? "open" : ""}`}>
                  <Link
                    href={`/${app.slug}`}
                    className="dropdown-item"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Présentation
                  </Link>
                  <Link
                    href={`/${app.slug}/download`}
                    className="dropdown-item"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Télécharger
                  </Link>
                  <Link
                    href={`/${app.slug}/changelogs`}
                    className="dropdown-item"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Notes de mise à jour
                  </Link>
                  <Link
                    href={`/${app.slug}/archives`}
                    className="dropdown-item"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Archives
                  </Link>
                </div>
              </div>
            );
          })}

          <a
            href="https://github.com/Ridyx89/Skript-Draft/issues/new"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-bug-btn"
          >
            Signaler un bug
          </a>
        </nav>
      </div>
    </header>
  );
}
