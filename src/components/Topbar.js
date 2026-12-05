import Link from "next/link";
import { SkriptLogo } from "./Logo";
import TabBar from "./TabBar";
import ThemeSwitch from "./ThemeSwitch";
import { getAllLogiciels } from "@/data/logiciels";

export default function Topbar() {
  const apps = getAllLogiciels();
  const items = [{ href: "/", label: "Accueil", exact: true }, ...apps.map((a) => ({ href: `/${a.slug}`, label: a.nom }))];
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
      <Link href={`/${apps[0].slug}/download`} className="top-btn ai-top-btn">Télécharger</Link>
    </header>
  );
}
