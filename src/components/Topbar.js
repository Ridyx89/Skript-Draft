import Link from "next/link";
import { SkriptLogo } from "./Logo";
import TabBar from "./TabBar";
import ThemeSwitch from "./ThemeSwitch";
import LatestDownloadButton from "./LatestDownloadButton";
import { getAllLogiciels } from "@/data/logiciels";
import { getCurrentProfile } from "@/lib/supabase";

export default async function Topbar() {
  const apps = getAllLogiciels();
  const profile = await getCurrentProfile();
  const items = [
    { href: "/", label: "Accueil", exact: true },
    ...apps.map((a) => ({ href: `/${a.slug}`, label: a.nom })),
    { href: "/changelogs", label: "Changelogs" },
    { href: "/news", label: "Actus" },
    { href: "/roadmap", label: "Roadmap" },
  ];
  return (
    <header className="topbar">
      <Link href="/" className="brand site-brand">
        <SkriptLogo className="brand-logo" />
        <span>
          <span className="brand-name">Skript Draft</span>
          <span className="brand-sub">Hub &amp; releases</span>
        </span>
      </Link>
      <div className="rb-tab-host"><TabBar items={items} label="Navigation principale" /></div>
      <span className="spacer" />
      <ThemeSwitch />
      {profile ? (
        <Link href={profile.role === "admin" ? "/admin" : "/dashboard"} className="top-btn">
          {profile.role === "admin" ? "Admin" : "Mon espace"}
        </Link>
      ) : (
        <Link href="/login" className="top-btn">Connexion</Link>
      )}
      <LatestDownloadButton fallbackHref={`/${apps[0].slug}/download`} />
    </header>
  );
}
