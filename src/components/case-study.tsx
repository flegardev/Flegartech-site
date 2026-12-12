import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { copy } from "@/data/copy";
import { homePath, workPath, type Locale } from "@/data/locales";
import { projects } from "@/data/work-content";
import { siteConfig } from "@/data/site";
import { getLatestRelease, getRepositoryMetadata } from "@/lib/github";
import { repositoryName } from "@/lib/github-data";
import { portfolioMetadata, structuredData } from "@/lib/portfolio-metadata";
import { ProjectMedia } from "./project-media";
import { sectionHref, SiteHeader } from "./portfolio-shell";

export function projectParams() {
  return projects("en").map(({ slug }) => ({ slug }));
}

export function caseMetadata(locale: Locale, slug: string) {
  const project = projects(locale).find((work) => work.slug === slug);
  return project ? portfolioMetadata(locale, project) : { title: copy[locale].notFoundTitle, robots: { index: false } };
}

export async function CaseStudy({ locale, slug }: { locale: Locale; slug: string }) {
  const work = projects(locale);
  const index = work.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = work[index];
  const next = work[(index + 1) % work.length];
  const t = copy[locale];
  const name = repositoryName(project.repository);
  const [release, metadata] = await Promise.all([getLatestRelease(name), getRepositoryMetadata()]);
  const repository = metadata.repositories.find((row) => row.name === name);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    inLanguage: locale,
    url: new URL(workPath(locale, project.slug), siteConfig.url).href,
    author: { "@type": "Person", name: siteConfig.name, url: new URL(homePath(locale), siteConfig.url).href },
  };

  return (
    <>
      <SiteHeader locale={locale} slug={slug} />
      <main className="shell case-study" id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(projectSchema) }} />
        <Link className="text-link back-link" href={sectionHref(locale, "work")}><ArrowLeft size={17} aria-hidden="true" />{t.back}</Link>
        <header className="case-heading">
          <p className="eyebrow">{t.categories[project.category]}</p>
          <h1>{project.name}</h1>
          <p className="lead">{project.summary}</p><p className="case-status">{project.status}</p>
          <div className="actions">
            <a className="button primary" href={project.repository}>{t.source}<ArrowUpRight size={17} aria-hidden="true" /></a>
            {project.demo && <a className="text-link" href={project.demo}>{project.demoLabel}<ArrowUpRight size={17} aria-hidden="true" /></a>}
          </div>
        </header>
        {project.image && (
          <figure className="case-media">
            <ProjectMedia project={project} sizes="(max-width: 760px) 92vw, (max-width: 1500px) 86vw, 1280px" />
            <figcaption><span>{project.imageCaption}</span><a className="text-link" href={project.image}>{t.openScreenshot}<ArrowUpRight size={14} aria-hidden="true" /></a></figcaption>
          </figure>
        )}
        <div className="case-content">
          <aside className="case-facts">
            <section className="verification-note">
              <h2>{t.verification}</h2><p>{project.verification}</p>
            </section>
            <section>
              <h2>{t.technologies}</h2><ul className="technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            {(repository?.language || repository?.pushedAt || release) && (
              <section>
                <h2>GitHub</h2>
                <dl>
                  {repository?.language && <><dt>{t.githubLanguage}</dt><dd>{repository.language}</dd></>}
                  {repository?.pushedAt && <><dt>{t.githubPush}</dt><dd><time dateTime={repository.pushedAt}>{date.format(new Date(repository.pushedAt))}</time></dd></>}
                  {release && <><dt>{t.githubRelease}</dt><dd><a href={release.url}>{release.tag}</a> <time dateTime={release.publishedAt}>{date.format(new Date(release.publishedAt))}</time></dd></>}
                </dl>
              </section>
            )}
          </aside>
          <div className="case-narrative prose">
            <section><h2>{t.problem}</h2><p>{project.problem}</p></section>
            <section><h2>{t.solution}</h2><p>{project.solution}</p></section>
            <section><h2>{t.architecture}</h2><ol className="architecture">
              {project.architecture.map((node) => <li key={node}>{node}</li>)}
            </ol></section>
            <section><h2>{t.decisions}</h2><ul className="decisions">
              {project.decisions.map((decision) => <li key={decision}>{decision}</li>)}
            </ul></section>
          </div>
        </div>
        <Link href={workPath(locale, next.slug)} className="next-project">
          <span><span className="eyebrow">{t.nextProject}</span><strong>{next.name}</strong></span>
          <ArrowRight size={25} aria-hidden="true" />
        </Link>
      </main>
    </>
  );
}
