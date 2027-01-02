import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Book a Demo", "Request a DOFACLE demo and explore AI agents, SEO and AI-powered websites.", "/book-a-demo");
export default function BookDemoPage() { return <BrandPage page="demo" />; }
