import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("About", "Discover the philosophy, mission, values and ambitions behind DOFACLE.", "/about");
export default function AboutPage() { return <BrandPage page="about" />; }
