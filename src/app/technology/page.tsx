import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Technology", "Explore the technology principles behind DOFACLE's intelligent digital experiences.", "/technology");
export default function TechnologyPage() { return <BrandPage page="technology" />; }
