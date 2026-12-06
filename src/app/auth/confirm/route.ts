import { redirect } from "next/navigation";
import { setSessionCookies, supabaseFetch, type AuthSession } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Lien des e-mails Supabase : /auth/confirm?token_hash=...&type=recovery (ou signup)
// Le jeton est échangé côté serveur contre une session, stockée dans les cookies.
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const tokenHash = params.get("token_hash") ?? "";
  const type = params.get("type") ?? "";

  if (!tokenHash || (type !== "recovery" && type !== "signup" && type !== "email")) {
    redirect("/login?error=" + encodeURIComponent("Lien invalide."));
  }

  const res = await supabaseFetch<AuthSession>("/auth/v1/verify", {
    method: "POST",
    body: { type, token_hash: tokenHash },
    anon: true,
  });
  const session = res.data;
  if (!res.ok || !session?.access_token || !session.refresh_token) {
    redirect("/forgot-password?error=" + encodeURIComponent("Lien expiré ou déjà utilisé. Redemande un e-mail."));
  }

  await setSessionCookies({ access_token: session.access_token, refresh_token: session.refresh_token, expires_in: session.expires_in ?? 3600 });
  redirect(type === "recovery" ? "/reset-password" : "/dashboard?ok=" + encodeURIComponent("E-mail confirmé, bienvenue !"));
}
