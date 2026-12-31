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
  let raw: unknown;
  try { raw = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Invalid lead update." }, { status: 400 });
  const { id } = await context.params;
  const result = await db.query(
    "UPDATE leads SET status=$2, internal_notes=COALESCE($3,internal_notes), updated_at=now() WHERE id=$1 RETURNING id,status,updated_at",
    [id,parsed.data.status,parsed.data.internalNotes ?? null],
  );
  if (!result.rowCount) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  await db.query("INSERT INTO audit_logs (actor_user_id,action,resource_type,resource_id) VALUES ($1,'lead.update','lead',$2)", [admin.id,id]);
  return NextResponse.json({ item: result.rows[0] });
}
