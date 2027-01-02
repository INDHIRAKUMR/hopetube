import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Contact", "Contact DOFACLE about AI agents, SEO and AI-powered websites. Email dofacle@gmail.com.", "/contact");
export default function ContactPage() { return <BrandPage page="contact" />; }
