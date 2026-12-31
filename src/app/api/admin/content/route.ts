import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getAdminSession, canManageContent } from "@/lib/admin-auth";
import { isSameOrigin } from "@/lib/security";

const contentSchema = z.object({
  contentType: z.enum(["page","service","work","faq","insight"]),
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  summary: z.string().trim().max(500).default(""),
  body: z.record(z.string(), z.unknown()).default({}),
  seo: z.record(z.string(), z.unknown()).default({}),
  status: z.enum(["draft","review","published","archived"]).default("draft"),
});

export async function GET() {
  const admin = await getAdminSession();
  if (!admin || !canManageContent(admin.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const result = await db.query("SELECT id,content_type,title,slug,summary,body,seo,status,updated_at,published_at FROM content_entries ORDER BY updated_at DESC LIMIT 200");
  return NextResponse.json({ items: result.rows }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const admin = await getAdminSession();
  if (!admin || !canManageContent(admin.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request origin could not be verified." }, { status: 403 });
  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > 100000) return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  let raw: unknown;
  try { raw = JSON.parse(rawText); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = contentSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Please check the content fields.", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  if (parsed.data.status === "published" && admin.role !== "owner") return NextResponse.json({ error: "Only an owner can publish content." }, { status: 403 });

  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const item = parsed.data;
    const result = await client.query(
      `INSERT INTO content_entries (content_type,title,slug,summary,body,seo,status,created_by,updated_by,published_by,published_at)
       VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,$8,$8,CASE WHEN $7='published' THEN $8 ELSE NULL END,CASE WHEN $7='published' THEN now() ELSE NULL END)
       RETURNING id,content_type,title,slug,summary,body,seo,status,updated_at`,
      [item.contentType,item.title,item.slug,item.summary,JSON.stringify(item.body),JSON.stringify(item.seo),item.status,admin.id],
    );
    const id = result.rows[0].id as string;
    await client.query("INSERT INTO content_revisions (content_entry_id,snapshot,changed_by) SELECT id,jsonb_build_object('contentType',content_type,'title',title,'slug',slug,'summary',summary,'body',body,'seo',seo,'status',status),$2 FROM content_entries WHERE id=$1", [id,admin.id]);
    await client.query("INSERT INTO audit_logs (actor_user_id,action,resource_type,resource_id) VALUES ($1,'content.create','content_entry',$2)", [admin.id,id]);
    await client.query("COMMIT");
    return NextResponse.json({ item: result.rows[0] }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    await client.query("ROLLBACK");
    return NextResponse.json({ error: "Content could not be saved. Check for a duplicate slug." }, { status: 409 });
  } finally {
    client.release();
  }
}
