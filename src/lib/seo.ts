import type { Metadata } from "next";

const siteOrigin = "https://dofacle.com";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteOrigin).toString();
  const socialTitle = title === "DOFACLE" ? title : title + " | DOFACLE";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "DOFACLE", title: socialTitle, description, url },
    twitter: { card: "summary", title: socialTitle, description },
  };
}
