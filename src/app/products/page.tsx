import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Products", "Explore the DOFACLE product portfolio. Product details are marked as editable placeholders until confirmed.", "/products");
export default function ProductsPage() { return <BrandPage page="products" />; }
