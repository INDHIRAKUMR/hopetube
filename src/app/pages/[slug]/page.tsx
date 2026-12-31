import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { ContentBlocks } from "@/components/content-blocks";
import { getPublishedPage } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;const page=await getPublishedPage(slug);
  if(!page)return {};
  const seo=page.seo||{};
  return createPageMetadata(typeof seo.title==="string"?seo.title:page.title,typeof seo.description==="string"?seo.description:page.summary,"/pages/"+slug);
}

export default async function CmsPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))notFound();
  const page=await getPublishedPage(slug);
  if(!page)notFound();
  return <main id="main-content"><PageIntro eyebrow="DOFACLE / Published page" title={page.title} summary={page.summary}/><section className="section-wrap cms-page-content"><ContentBlocks body={page.body}/></section></main>;
}
