import Link from "next/link";
import { rest, type Changelog } from "@/lib/supabase";

// Bouton « Télécharger » : lien direct vers le .exe de la dernière version stable publiée.
// Sans version en base, il retombe sur la page de téléchargement du site.
export default async function LatestDownloadButton({
  className = "top-btn ai-top-btn",
  fallbackHref = "/skript-draft/download",
  label,
}: {
  className?: string;
  fallbackHref?: string;
  label?: string;
}) {
  const res = await rest<Pick<Changelog, "version" | "download_url">[]>(
    "/changelogs?select=version,download_url&channel=eq.stable&is_published=eq.true&download_url=not.is.null&order=published_at.desc&limit=1",
    { anon: true, revalidate: 300, tags: ["latest-changelog"] },
  );
  const latest = res.data?.[0];
  if (latest?.download_url) {
    return (
      <a className={className} href={latest.download_url} rel="noopener noreferrer">
        {label ?? `Télécharger la v${latest.version}`}
      </a>
    );
  }
  return (
    <Link className={className} href={fallbackHref}>
      {label ?? "Télécharger"}
    </Link>
  );
}
