import Image from "next/image";
import type { Project } from "@/data/work-content";

const sourceHeights: Record<string, number> = {
  recepti: 1000,
  "delohub-si": 960,
  wtfcode: 900,
  borza: 1000,
  drivewise: 636,
  pulse: 664,
};

export function ProjectMedia({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return null;
  return (
    <Image
      src={project.image}
      alt={project.imageAlt ?? project.name}
      width={1440}
      height={sourceHeights[project.slug]}
      sizes={sizes}
      className="project-image"
    />
  );
}
