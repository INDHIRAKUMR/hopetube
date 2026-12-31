import type { MetadataRoute } from "next";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dofacle.com";
  const routes = ["", "/solutions", "/work", "/about", "/contact", ...services.map((service) => `/solutions/${service.slug}`)];
  return routes.map((route) => ({ url: `${base}${route}`, changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : route.startsWith("/solutions/") ? 0.8 : 0.6 }));
}
