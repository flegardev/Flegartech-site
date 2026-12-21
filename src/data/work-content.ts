import type { Locale } from "./locales";
import { selectedWork } from "./selected-work";
import { categoriesBySlug, slWork, type WorkSlug } from "./work-sl";

export type Category = "household" | "marketplace" | "tools" | "learning" | "extensions";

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

const captions: Partial<Record<WorkSlug, string>> = {
  "delohub-si": "Job search on the DeloHubSI homepage.",
  wtfcode: "A saved analysis of the RealWorld API in the local WTFCode example.",
  borza: "The public academy homepage in German.",
};

export function projects(locale: Locale) {
  return selectedWork.map((entry) => {
    const slug = entry.slug as WorkSlug;
    const english: WorkText = entry;
    const translated: WorkText = locale === "sl" ? slWork[slug] : english;
    return {
      ...entry,
      ...translated,
      category: categoriesBySlug[slug],
      image: entry.image,
      imageCaption: translated.imageCaption ?? captions[slug],
      imageAlt: translated.imageAlt ?? entry.imageAlt,
    };
  });
}
export type Project = ReturnType<typeof projects>[number];
