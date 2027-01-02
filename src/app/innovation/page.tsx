import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Innovation & Research", "Explore the ideas and research themes shaping DOFACLE's approach to useful technology.", "/innovation");
export default function InnovationPage() { return <BrandPage page="innovation" />; }
