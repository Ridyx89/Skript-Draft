import { notFound } from "next/navigation";
import ChangelogList from "@/components/ChangelogList";
import { getAppLive } from "@/lib/app-data";

export const metadata = { title: "Changelogs" };

export default async function ChangelogsPage({ params }) {
  const { slug } = await params;
  const app = await getAppLive(slug);
  if (!app) notFound();
  return <ChangelogList slug={slug} versions={app.versions} />;
}
