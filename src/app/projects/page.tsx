import { createPageMetadata } from "@/lib/seo";
import { BrandPage } from "@/components/brand-site";

export const metadata = createPageMetadata(
  "Projects & demonstrations",
  "Explore illustrative DOFACLE concepts across connected workflows, digital experiences and operational systems.",
  "/projects",
);

export default function ProjectsPage() {
  return <BrandPage page="projects" />;
}
