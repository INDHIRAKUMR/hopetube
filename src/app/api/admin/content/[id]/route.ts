import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getAdminSession, canManageContent } from "@/lib/admin-auth";
import { isSameOrigin } from "@/lib/security";

const updateSchema = z.object({
  title: z.string().trim().min(2).max(180).optional(),
  slug: z.string().trim().min(2).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  summary: z.string().trim().max(500).optional(),
  body: z.record(z.string(), z.unknown()).optional(),
  seo: z.record(z.string(), z.unknown()).optional(),
  status: z.enum(["draft","review","published","archived"]).optional(),
});

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await getAdminSession();
  if (!admin || !canManageContent(admin.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > 100000) return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(rawText); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = updateSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Please check the supplied fields." }, { status: 400 });
  if (parsed.data.status === "published" && admin.role !== "owner") return NextResponse.json({ error: "Only an owner can publish content." }, { status: 403 });
  const { id } = await context.params;
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const current = await client.query<{status:string}>("SELECT status FROM content_entries WHERE id=$1 FOR UPDATE", [id]);
    if (!current.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Content not found." }, { status: 404 });
    }
    if (current.rows[0].status === "published" && admin.role !== "owner") {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Only an owner can edit published content." }, { status: 403 });
    }
    const patch = parsed.data;
    const result = await client.query(
      `UPDATE content_entries SET
       title=COALESCE($2,title), slug=COALESCE($3,slug), summary=COALESCE($4,summary),
       body=COALESCE($5::jsonb,body), seo=COALESCE($6::jsonb,seo),
       status=COALESCE($7,status), updated_by=$8, updated_at=now(),
       published_by=CASE WHEN $7='published' THEN $8 ELSE published_by END,
       published_at=CASE WHEN $7='published' THEN COALESCE(published_at,now()) ELSE published_at END
       WHERE id=$1 RETURNING id,content_type,title,slug,summary,body,seo,status,updated_at`,
      [id,patch.title ?? null,patch.slug ?? null,patch.summary ?? null,patch.body ? JSON.stringify(patch.body) : null,patch.seo ? JSON.stringify(patch.seo) : null,patch.status ?? null,admin.id],
    );
    await client.query("INSERT INTO content_revisions (content_entry_id,snapshot,changed_by) SELECT id,jsonb_build_object('contentType',content_type,'title',title,'slug',slug,'summary',summary,'body',body,'seo',seo,'status',status),$2 FROM content_entries WHERE id=$1", [id,admin.id]);
    await client.query("INSERT INTO audit_logs (actor_user_id,action,resource_type,resource_id) VALUES ($1,'content.update','content_entry',$2)", [admin.id,id]);
    await client.query("COMMIT");
    return NextResponse.json({ item: result.rows[0] }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    await client.query("ROLLBACK");
    return NextResponse.json({ error: "Content could not be updated. Check for a duplicate slug." }, { status: 409 });
  } finally {
    client.release();
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await getAdminSession();
  if (!admin || admin.role !== "owner") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  const { id } = await context.params;
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query("DELETE FROM content_entries WHERE id=$1 RETURNING id", [id]);
    if (!result.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Content not found." }, { status: 404 });
    }
    await client.query("INSERT INTO audit_logs (actor_user_id,action,resource_type,resource_id) VALUES ($1,'content.delete','content_entry',$2)", [admin.id,id]);
    await client.query("COMMIT");
    return NextResponse.json({ deleted: true });
  } catch {
    await client.query("ROLLBACK");
    return NextResponse.json({ error: "Content could not be deleted." }, { status: 503 });
  } finally {
    client.release();
  }
}
