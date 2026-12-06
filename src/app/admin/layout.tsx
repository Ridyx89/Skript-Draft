import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getCurrentProfile } from "@/lib/supabase";

export const metadata = { title: "Administration" };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?error=" + encodeURIComponent("Connecte-toi pour continuer."));
  if (profile.role !== "admin") redirect("/dashboard");

  return (
    <div className="ac-wrap page-in">
      <section className="panel ac-head">
        <div className="grow">
          <h1>Administration</h1>
          <p className="muted">Connecté en tant que {profile.username} ({profile.email})</p>
        </div>
        <Link className="btn" href="/dashboard">Mon espace</Link>
      </section>
      {children}
    </div>
  );
}
