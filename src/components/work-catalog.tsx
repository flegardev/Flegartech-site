"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { copy, projectCount } from "@/data/copy";
import { workPath, type Locale } from "@/data/locales";
import type { Category } from "@/data/work-content";
import { filterProjects, type CatalogEntry } from "@/lib/project-search";

export function WorkCatalog({ entries, locale }: { entries: CatalogEntry[]; locale: Locale }) {
  const t = copy[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const categories = ["all", ...new Set(entries.map((entry) => entry.category))] as const;
  const visible = filterProjects(entries, category, query, locale);

  return (
    <div className="catalog">
      <div className="catalog-tools">
        <label className="search-field">
          <Search size={19} aria-hidden="true" />
          <span className="sr-only">{t.search}</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.placeholder} />
        </label>
        <div className="filters" role="group" aria-label={t.categoriesLabel}>
          {categories.map((key) => (
            <button type="button" aria-pressed={category === key} key={key} onClick={() => setCategory(key)}>
              {key === "all" ? t.all : t.categories[key]}
            </button>
          ))}
        </div>
      </div>
      <p className="catalog-count eyebrow" role="status">{projectCount(locale, visible.length)}</p>
      {visible.length ? (
        <ul className="catalog-list">
          {visible.map((entry) => (
            <li key={entry.slug}>
              <Link href={workPath(locale, entry.slug)} className="catalog-entry">
                <span><strong>{entry.name}</strong><span className="eyebrow">{t.categories[entry.category]}</span></span>
                <span className="catalog-summary">{entry.summary}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <h4>{t.noResults}</h4>
          <p>{t.noResultsHelp}</p>
          <button type="button" className="button secondary" onClick={() => { setQuery(""); setCategory("all"); }}>{t.reset}</button>
        </div>
      )}
    </div>
  );
}
