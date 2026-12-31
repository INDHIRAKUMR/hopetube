import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { getAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if (!process.env.DATABASE_URL) return <main id="main-content" className="admin-page"><div className="admin-login-panel"><Link className="wordmark" href="/">DOFACLE<span>.</span></Link><p className="eyebrow">Workspace setup required</p><h1>Admin access is not configured.</h1><p>Connect PostgreSQL, apply database/schema.sql, and create the first owner account before signing in.</p><Link className="admin-back-link" href="/">← Back to website</Link></div></main>;
  if (await getAdminSession()) redirect("/admin");
  return <main id="main-content" className="admin-page"><div className="admin-login-panel"><Link className="wordmark" href="/">DOFACLE<span>.</span></Link><p className="eyebrow">Restricted workspace</p><h1>Admin sign in.</h1><p>Access is limited to authorised DOFACLE team members.</p><AdminLoginForm /><Link className="admin-back-link" href="/">← Back to website</Link></div></main>;
}
