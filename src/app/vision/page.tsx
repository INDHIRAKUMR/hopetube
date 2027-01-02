import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Our Vision", "Explore the DOFACLE vision for useful, connected and responsible intelligent technology.", "/vision");
export default function VisionPage() { return <BrandPage page="vision" />; }
