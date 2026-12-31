import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession, canManageLeads } from "@/lib/admin-auth";

export async function GET() {
  const admin = await getAdminSession();
  if (!admin || !canManageLeads(admin.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const result = await db.query(
    "SELECT id,name,email,phone,organisation,website,service_interest,challenge_description,scope,timeline,budget_range,status,created_at,source_page FROM leads ORDER BY created_at DESC LIMIT 200",
  );
  await db.query("INSERT INTO audit_logs (actor_user_id,action,resource_type) VALUES ($1,'lead.list','lead_collection')", [admin.id]);
  return NextResponse.json({ items: result.rows }, { headers: { "Cache-Control": "no-store" } });
}
