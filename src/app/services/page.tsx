import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Services", "Explore DOFACLE services: AI agents, SEO, AI-powered websites and business process automation.", "/services");
export default function ServicesPage() { return <BrandPage page="services" />; }
