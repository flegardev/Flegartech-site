# FlegarDev QA report

## Baseline

The pre-redesign source tree matched the production tree at `cf2b002`. Lint, type checking, production build and the 14 baseline Playwright checks passed. The baseline runtime dependency audit reported zero advisories. The initial local browser-launch error was resolved by installing the Chromium revision required by that lockfile.

## Website checks

The redesigned production build generated 14 localized content URLs. The automated suite covers both languages, all six case studies, localized 404s, search and reset, keyboard menu behavior, theme persistence, reduced motion, social metadata, sitemap, contact links and image loading. Responsive checks cover 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Axe checks run on the homepage and all six cases in both languages and both themes.

## Lighthouse measurements

Lighthouse 13.8.0 and headless Chrome measured the local production server using the standard mobile and desktop presets. Scores are performance, accessibility, best practices and SEO.

| Page | Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| English home | Mobile | 99 | 100 | 100 | 100 | 760 ms | 0.020 |
| English home | Desktop | 100 | 100 | 100 | 100 | 254 ms | 0.001 |
| Slovenian case study | Mobile | 99 | 100 | 100 | 100 | 1,735 ms | 0.000 |
| Slovenian case study | Desktop | 100 | 100 | 100 | 100 | 475 ms | 0.000 |

These are synthetic navigation runs on two representative page templates. Field Core Web Vitals and full assistive-technology conformance are pending.

## Review and release

Preview uses the existing GitHub-to-Vercel integration. The production URL serves the approved production branch. See the [repository improvement report](REPOSITORY_IMPROVEMENT_REPORT.md) for project CI and deployment evidence.
