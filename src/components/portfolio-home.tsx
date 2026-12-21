import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { copy } from "@/data/copy";
import { homePath, workPath, type Locale } from "@/data/locales";
import { projects } from "@/data/work-content";
import { siteConfig } from "@/data/site";
import { getRepositoryMetadata } from "@/lib/github";
import { repositoryName } from "@/lib/github-data";
import { structuredData } from "@/lib/portfolio-metadata";
import { Monogram } from "./brand-logo";
import { inquiryHref, SiteHeader } from "./portfolio-shell";
import { ProjectMedia } from "./project-media";
import { WorkCatalog } from "./work-catalog";

export async function PortfolioHome({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const work = projects(locale);
  const metadata = await getRepositoryMetadata();
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: t.role,
    url: new URL(homePath(locale), siteConfig.url).href,
    email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.githubUrl],
    address: { "@type": "PostalAddress", addressCountry: "SI" },
  };

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(person) }} />
        <section className="shell hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">{t.role} <span aria-hidden="true">/</span> {t.location}</p>
            <h1>{t.introLines.map((line, index) => <span className="hero-line" key={line}>{index ? " " : ""}{line}</span>)}</h1>
            <p className="hero-description">{t.introText}</p>
            <div className="actions">
              <a className="button primary" href="#work">{t.seeWork}<ArrowDown size={17} aria-hidden="true" /></a>
              <a className="text-link" href="#contact">{t.inquiry}<ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="hero-mark"><Monogram /></div>
        </section>

        <section className="shell section work-section" id="work">
          <div className="section-lead">
            <div><p className="eyebrow">{t.work}</p><h2>{t.workTitle}</h2></div>
            <p>{t.workIntro}</p>
          </div>
          <div className="feature-grid">
            {work.slice(0, 3).map((project, index) => (
              <article className={index === 0 ? "project-card flagship" : "project-card"} key={project.slug}>
                <Link className="project-plate" href={workPath(locale, project.slug)} tabIndex={-1} aria-hidden="true">
                  <ProjectMedia project={project} sizes={index === 0 ? "(max-width: 700px) 90vw, 58vw" : "(max-width: 700px) 90vw, 45vw"} />
                </Link>
                <div className="project-copy">
                  <p className="eyebrow">{t.categories[project.category]}</p>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <Link className="text-link" href={workPath(locale, project.slug)} aria-label={`${t.readCase}: ${project.name}`}>
                    {t.readCase} <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <h3 className="catalog-title">{t.catalog}</h3>
          <WorkCatalog locale={locale} entries={work.map(({ slug, name, category, summary, stack }) => ({ slug, name, category, summary, stack }))} />
        </section>

        <section className="section band" id="services">
          <div className="shell split">
            <div><p className="eyebrow">{t.services}</p><h2>{t.servicesTitle}</h2></div>
            <div className="services-list">
              {t.servicesList.map(([name, description]) => <article key={name}><h3>{name}</h3><p>{description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="shell section split" id="approach">
          <div><p className="eyebrow">{t.approach}</p><h2>{t.approachTitle}</h2></div>
          <ol className="steps">
            {t.steps.map(([name, description], index) => (
              <li key={name}>
                <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{name}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section band" id="about">
          <div className="shell split">
            <div><p className="eyebrow">{t.about}</p><h2>{t.aboutTitle}</h2></div>
            <div className="prose about-copy">
              <p className="lead">{t.aboutLead}</p><p>{t.aboutText}</p><p>{t.aboutTechnologies}</p>
            </div>
          </div>
        </section>

        <section className="shell section github-section" id="github">
          <div className="section-lead">
            <div><h2>{t.githubTitle}</h2><p>{t.githubText}</p></div>
            <a className="text-link" href={siteConfig.githubUrl}>{t.githubCta}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <ul className="activity-list">
            {work.map((project) => {
              const entry = metadata.repositories.find(({ name }) => name === repositoryName(project.repository));
              return (
                <li key={project.slug}>
                  <a href={project.repository}>{project.name}<ArrowUpRight size={14} aria-hidden="true" /></a>
                  {entry?.language && <span className="technical">{entry.language}</span>}
                  {entry?.pushedAt && <span className="activity-date">{t.githubPush} <time dateTime={entry.pushedAt}>{date.format(new Date(entry.pushedAt))}</time></span>}
                </li>
              );
            })}
          </ul>
          <p className="eyebrow activity-note">{t.githubAsOf} <time dateTime={metadata.checkedAt}>{date.format(new Date(metadata.checkedAt))}</time></p>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell split">
            <div><p className="eyebrow">{t.contact}</p><h2>{t.contactTitle}</h2></div>
            <div className="contact-detail">
              <p>{t.contactText}</p>
              <a className="button primary" href={inquiryHref(locale)}>{t.inquiry}<ArrowUpRight size={18} aria-hidden="true" /></a>
              <address>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              </address>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
