import { notFound } from "next/navigation";
import ChangelogList from "@/components/ChangelogList";
import { getLogicielBySlug } from "@/data/logiciels";

export const metadata = { title: "Changelogs" };

export default async function ChangelogsPage({ params }) {
  const { slug } = await params;
  const app = getLogicielBySlug(slug);
  if (!app) notFound();
  return <ChangelogList slug={slug} releases={app.changelogs} />;
}
