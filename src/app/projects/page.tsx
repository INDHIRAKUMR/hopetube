import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";
export const metadata = createPageMetadata("Projects", "Explore selected DOFACLE projects. Project cards are editable placeholders until approved work is supplied.", "/projects");
export default function ProjectsPage() { return <BrandPage page="projects" />; }
