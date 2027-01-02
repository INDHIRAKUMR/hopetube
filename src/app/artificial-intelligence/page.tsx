import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Artificial Intelligence", "Discover DOFACLE's practical approach to AI agents, workflow assistance and responsible AI.", "/artificial-intelligence");
export default function ArtificialIntelligencePage() { return <BrandPage page="ai" />; }
