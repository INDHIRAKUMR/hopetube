import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { getAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if (await getAdminSession()) redirect("/admin");
  return <main id="main-content" className="admin-page"><div className="admin-login-panel"><a className="wordmark" href="/">DOFACLE<span>.</span></a><p className="eyebrow">Restricted workspace</p><h1>Admin sign in.</h1><p>Access is limited to authorised DOFACLE team members.</p><AdminLoginForm /><a className="admin-back-link" href="/">← Back to website</a></div></main>;
}
