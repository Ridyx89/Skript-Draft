import { redirect } from "next/navigation";
import Flash from "@/components/Flash";
import { resetPasswordAction } from "@/app/actions";
import { getCurrentUser } from "@/lib/supabase";
import { first } from "@/lib/format";

export const metadata = { title: "Nouveau mot de passe" };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function ResetPasswordPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  // On arrive ici connecté par le lien de l'e-mail (voir /auth/confirm)
  if (!(await getCurrentUser())) {
    redirect("/forgot-password?error=" + encodeURIComponent("Lien expiré ou déjà utilisé. Redemande un e-mail de réinitialisation."));
  }

  return (
    <div className="ac-wrap page-in">
      <section className="panel ac-head">
        <div className="grow">
          <h1>Choisir un nouveau mot de passe</h1>
          <p className="muted">8 caractères minimum.</p>
        </div>
      </section>

      <Flash ok={first(sp.ok)} error={first(sp.error)} />

      <section className="ac-card">
        <form action={resetPasswordAction} className="ac-form">
          <label className="ac-field">
            <span>Nouveau mot de passe</span>
            <input className="ac-input" type="password" name="new_password" minLength={8} autoComplete="new-password" required />
          </label>
          <label className="ac-field">
            <span>Confirmer le mot de passe</span>
            <input className="ac-input" type="password" name="confirm_password" minLength={8} autoComplete="new-password" required />
          </label>
          <div><button type="submit" className="btn btn-primary">Enregistrer le mot de passe</button></div>
        </form>
      </section>
    </div>
  );
}
