import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getAdminSession, canManageLeads } from "@/lib/admin-auth";
import { isSameOrigin } from "@/lib/security";

const schema = z.object({ status: z.enum(["new","reviewing","qualified","in_progress","closed","spam"]), internalNotes: z.string().max(5000).optional() });

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await getAdminSession();
  if (!admin || !canManageLeads(admin.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > 10000) return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(rawText); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Invalid lead update." }, { status: 400 });
  const { id } = await context.params;
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      "UPDATE leads SET status=$2, internal_notes=COALESCE($3,internal_notes), updated_at=now() WHERE id=$1 RETURNING id,status,updated_at",
      [id,parsed.data.status,parsed.data.internalNotes ?? null],
    );
    if (!result.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
    await client.query("INSERT INTO audit_logs (actor_user_id,action,resource_type,resource_id) VALUES ($1,'lead.update','lead',$2)", [admin.id,id]);
    await client.query("COMMIT");
    return NextResponse.json({ item: result.rows[0] }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    await client.query("ROLLBACK");
    return NextResponse.json({ error: "Lead update could not be saved." }, { status: 503 });
  } finally {
    client.release();
  }
}
