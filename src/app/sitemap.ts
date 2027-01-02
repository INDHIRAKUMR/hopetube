import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { db, isDatabaseConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://dofacle.com";
  const primaryRoutes = [
    "",
    "/about",
    "/technology",
    "/products",
    "/solutions",
    "/services",
    "/projects",
    "/contact",
    "/vision",
    "/artificial-intelligence",
    "/innovation",
    "/book-a-demo",
    "/work",
  ];
  const routes = [
    ...primaryRoutes,
    ...services.map((service) => `/solutions/${service.slug}`),
  ];
  const entries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/solutions/") ? 0.8 : 0.7,
  }));

  if (await isDatabaseConfigured()) {
    try {
      const pages = await db.query<{ slug: string; updated_at: Date }>(
        "SELECT slug,updated_at FROM content_entries WHERE content_type='page' AND status='published'",
      );
      for (const page of pages.rows) {
        entries.push({
          url: `${base}/pages/${page.slug}`,
          lastModified: page.updated_at,
          changeFrequency: "monthly",
          priority: 0.5,
        });
      }
    } catch {
      // Keep the known static sitemap available while the CMS database is offline.
    }
  }

  return entries;
}
