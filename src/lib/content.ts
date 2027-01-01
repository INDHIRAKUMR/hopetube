import { db, isDatabaseConfigured } from "@/lib/db";

export type CmsPage = { id:string; title:string; slug:string; summary:string; body:Record<string,unknown>; seo:Record<string,unknown> };

export async function getPublishedPage(slug:string):Promise<CmsPage|null> {
  if (!(await isDatabaseConfigured())) return null;
  const result = await db.query<CmsPage>(
    "SELECT id,title,slug,summary,body,seo FROM content_entries WHERE content_type='page' AND slug=$1 AND status='published' LIMIT 1",
    [slug],
  );
  return result.rows[0] ?? null;
}
