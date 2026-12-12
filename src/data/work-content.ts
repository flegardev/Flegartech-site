import type { Locale } from "./locales";
import { selectedWork } from "./selected-work";
import { categoriesBySlug, slWork, type WorkSlug } from "./work-sl";

export type Category = "household" | "marketplace" | "tools" | "learning" | "modules";

export type WorkText = {
  summary: string;
  status: string;
  verification: string;
  problem: string;
  solution: string;
  decisions: string[];
  architecture: string[];
  imageAlt?: string;
  imageCaption?: string;
  demoLabel?: string;
};

const media: Partial<Record<WorkSlug, { image: string; caption: string }>> = {
  drivewise: { image: "/projects/drivewise/component-example.webp", caption: "Repository components rendered with sample data." },
  pulse: { image: "/projects/pulse/component-example.webp", caption: "Repository components rendered with sample data." },
};

const captions: Partial<Record<WorkSlug, string>> = {
  recepti: "The public kitchen preview, using sample data.",
  "delohub-si": "Job search on the DeloHubSI homepage.",
  wtfcode: "A repository overview from the project’s documentation.",
  borza: "The public academy homepage in German.",
};

export function projects(locale: Locale) {
  return selectedWork.map((entry) => {
    const slug = entry.slug as WorkSlug;
    const english: WorkText = entry;
    const translated: WorkText = locale === "sl" ? slWork[slug] : english;
    const screenshot = media[slug];
    return {
      ...entry,
      ...translated,
      category: categoriesBySlug[slug],
      image: screenshot?.image ?? entry.image,
      imageCaption: translated.imageCaption ?? screenshot?.caption ?? captions[slug],
      imageAlt: translated.imageAlt ?? entry.imageAlt,
    };
  });
}
export type Project = ReturnType<typeof projects>[number];
