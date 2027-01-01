import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { db, isDatabaseConfigured } from "@/lib/db";
import { getAdminSession, canManageContent, canManageLeads } from "@/lib/admin-auth";
import { AdminConsole } from "@/components/admin-console";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin workspace", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isDatabaseConfigured())) return <main id="main-content" className="admin-page"><div className="admin-login-panel"><Link className="wordmark" href="/">DOFACLE<span>.</span></Link><p className="eyebrow">Workspace setup required</p><h1>Database not configured.</h1><p>Bind the Supabase database through Cloudflare Hyperdrive, apply database/schema.sql, then create the first owner account using the documented bootstrap script.</p><Link className="admin-back-link" href="/">← Back to website</Link></div></main>;
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");
  const content = canManageContent(admin.role) ? await db.query("SELECT id,content_type,title,slug,summary,body,seo,status,updated_at FROM content_entries ORDER BY updated_at DESC LIMIT 100") : { rows: [] };
  const leads = canManageLeads(admin.role) ? await db.query("SELECT id,name,email,phone,organisation,website,service_interest,challenge_description,scope,timeline,budget_range,status,created_at FROM leads ORDER BY created_at DESC LIMIT 100") : { rows: [] };
  const serialise = (value: unknown) => JSON.parse(JSON.stringify(value));
  return <main id="main-content" className="admin-page"><AdminConsole content={serialise(content.rows)} leads={serialise(leads.rows)} role={admin.role}/></main>;
}
