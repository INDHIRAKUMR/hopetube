import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { db, isDatabaseConfigured } from "@/lib/db";
import { consumeRateLimit, hashToken, isSameOrigin, newSessionToken, requestAddressKey } from "@/lib/security";

const schema = z.object({ email: z.string().email().max(254), password: z.string().min(1).max(200) });

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  if (!(await isDatabaseConfigured()) || !process.env.RATE_LIMIT_SECRET || process.env.RATE_LIMIT_SECRET.length < 32) {
    return NextResponse.json({ error: "Admin authentication is not configured." }, { status: 503 });
  }
  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > 5000) return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(rawText); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });

  try {
    if (!(await consumeRateLimit("admin-login", requestAddressKey(request), 8, 900))) {
      return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
    }
    if (!(await consumeRateLimit("admin-login-email", parsed.data.email.toLowerCase(), 6, 900))) {
      return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
    }
    const result = await db.query<{id:string;email:string;display_name:string;role:string;password_hash:string}>(
      "SELECT id,email,display_name,role,password_hash FROM admin_users WHERE lower(email)=lower($1) AND is_active=true LIMIT 1",
      [parsed.data.email],
    );
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(parsed.data.password, user.password_hash))) {
      return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
    }
    const token = newSessionToken();
    const client = await db.connect();
    try {
      await client.query("BEGIN");
      await client.query("INSERT INTO admin_sessions (admin_user_id,token_hash,expires_at) VALUES ($1,$2,now()+interval '12 hours')", [user.id,hashToken(token)]);
      await client.query("UPDATE admin_users SET last_login_at=now(),updated_at=now() WHERE id=$1", [user.id]);
      await client.query("INSERT INTO audit_logs (actor_user_id,action,resource_type,resource_id) VALUES ($1,'admin.login','admin_user',$1)", [user.id]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    const cookieStore = await cookies();
    cookieStore.set("dofacle_admin_session", token, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict",
      path: "/", maxAge: 60 * 60 * 12,
    });
    return NextResponse.json({ authenticated: true, user: { email: user.email, displayName: user.display_name, role: user.role } });
  } catch {
    return NextResponse.json({ error: "Authentication service is temporarily unavailable." }, { status: 503 });
  }
}
