import type { Category } from "@/data/work-content";

export type CatalogEntry = {
  slug: string;
  name: string;
  category: Category;
  summary: string;
  stack: string[];
};

export function filterProjects(entries: CatalogEntry[], category: Category | "all", query: string, locale: string) {
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase(locale);
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    if (category !== "all" && category !== entry.category) return false;
    const searchable = normalize([entry.name, entry.summary, ...entry.stack].join(" "));
    return words.every((word) => searchable.includes(word));
  });
}
