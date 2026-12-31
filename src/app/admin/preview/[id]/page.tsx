import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getAdminSession, canManageContent } from "@/lib/admin-auth";
import { PageIntro } from "@/components/page-intro";
import { ContentBlocks } from "@/components/content-blocks";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Content preview", robots: { index: false, follow: false } };

export default async function ContentPreview({params}:{params:Promise<{id:string}>}){
  const admin=await getAdminSession();if(!admin)redirect("/admin/login");if(!canManageContent(admin.role))notFound();
  const {id}=await params;
  const result=await db.query<{title:string;slug:string;summary:string;body:Record<string,unknown>;status:string}>(
    "SELECT title,slug,summary,body,status FROM content_entries WHERE id=$1 LIMIT 1",[id]
  );
  const item=result.rows[0];if(!item)notFound();
  return <main id="main-content"><div className="preview-ribbon">ADMIN PREVIEW · {item.status.toUpperCase()}</div><PageIntro eyebrow={"Preview / "+item.slug} title={item.title} summary={item.summary}/><section className="section-wrap cms-page-content"><ContentBlocks body={item.body}/></section></main>;
}
