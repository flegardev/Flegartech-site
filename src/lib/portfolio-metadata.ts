import type { Metadata } from "next";
import { copy } from "@/data/copy";
import { homePath, workPath, type Locale } from "@/data/locales";
import { siteConfig } from "@/data/site";
import type { Project } from "@/data/work-content";

export function portfolioMetadata(locale: Locale, project?: Project): Metadata {
  const language = copy[locale];
  const title = project ? `${project.name} · ${language.caseStudy} | FlegarDev` : language.title;
  const description = project?.summary ?? language.description;
  const en = project ? workPath("en", project.slug) : homePath("en");
  const sl = project ? workPath("sl", project.slug) : homePath("sl");
  const canonical = locale === "en" ? en : sl;
  const image = locale === "en" ? "/opengraph-image" : "/sl/opengraph-image";

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    applicationName: siteConfig.brandName,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    alternates: { canonical, languages: { en, sl, "x-default": en } },
    openGraph: {
      type: "website", title, description, url: canonical,
      siteName: siteConfig.brandName,
      locale: locale === "en" ? "en_US" : "sl_SI",
      alternateLocale: locale === "en" ? ["sl_SI"] : ["en_US"],
      images: [{ url: image, width: 1200, height: 630, alt: `FlegarDev · ${siteConfig.name}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: { index: !siteConfig.isPreview, follow: !siteConfig.isPreview },
    icons: { icon: "/favicon.png", apple: "/apple-icon.png" },
    manifest: "/manifest.webmanifest",
  };
}

export function structuredData(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
