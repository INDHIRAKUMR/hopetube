import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db, isDatabaseConfigured } from "@/lib/db";
import { hashToken, isSameOrigin } from "@/lib/security";

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  const cookieStore = await cookies();
  const token = cookieStore.get("dofacle_admin_session")?.value;
  if (token && await isDatabaseConfigured()) {
    try { await db.query("UPDATE admin_sessions SET revoked_at=now() WHERE token_hash=$1 AND revoked_at IS NULL", [hashToken(token)]); } catch { /* Clear browser session even if the database is unavailable. */ }
  }
  cookieStore.set("dofacle_admin_session", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
  return NextResponse.json({ signedOut: true });
}
