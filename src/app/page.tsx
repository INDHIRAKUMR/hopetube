import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Home", "DOFACLE provides AI agents, SEO, AI-powered websites and business process automation for businesses ready to move forward.", "/");
export default function HomePage() { return <BrandPage page="home" />; }
