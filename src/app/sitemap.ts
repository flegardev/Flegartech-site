import type { MetadataRoute } from "next";
import { homePath, locales, workPath } from "@/data/locales";
import { selectedWork } from "@/data/selected-work";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => new URL(path, siteConfig.url).href;
  return [undefined, ...selectedWork.map(({ slug }) => slug)].flatMap((slug) => {
    const paths = { en: slug ? workPath("en", slug) : homePath("en"), sl: slug ? workPath("sl", slug) : homePath("sl") };
    const languages = { en: absolute(paths.en), sl: absolute(paths.sl), "x-default": absolute(paths.en) };
    return locales.map((locale) => ({ url: absolute(paths[locale]), alternates: { languages } }));
  });
}
