import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Solutions", "Explore DOFACLE solutions for customer engagement, search visibility and digital presence.", "/solutions");
export default function SolutionsPage() { return <BrandPage page="solutions" />; }
