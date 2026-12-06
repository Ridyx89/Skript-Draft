import { NextResponse } from "next/server";
import { rest } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Appelée par le Cron Vercel (vercel.json) : une requête légère empêche Supabase de mettre le projet en pause.
// Vercel envoie automatiquement « Authorization: Bearer <CRON_SECRET> » si la variable CRON_SECRET est définie.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Non autorisé" }, { status: 401 });
  }

  const res = await rest("/news?select=id&limit=1", { anon: true });
  return NextResponse.json(
    { ok: res.ok, status: res.status, error: res.error, at: new Date().toISOString() },
    { status: res.ok ? 200 : 502 },
  );
}
