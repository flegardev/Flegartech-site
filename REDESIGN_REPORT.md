# FlegarDev redesign report

## Website

The redesign replaces the green portfolio theme with a monochrome editorial system based on the original serif F. It adds a services section, a five-step engineering approach and a direct project inquiry with email, telephone and GitHub contact. The mobile disclosure uses native HTML with Escape and focus handling.

All six English case-study URLs remain available. Slovenian pages share the same project keys and templates, with localized navigation, metadata, project copy, search and error pages. The language switch links to the equivalent route. The existing theme preference, project filtering and direct source links are preserved.

## Project and GitHub evidence

Each case study describes the problem, implementation, architecture, key decisions and verification limits. The DriveWise and Pulse screenshots render the real repository components with fixture data. Other project images come from reviewed captures already checked into the portfolio. A full-size capture is available from each case study.

The GitHub section shows the six approved public repositories using a one-day metadata cache and a dated local snapshot. Release details appear only for a valid public release. The service has a bounded timeout. GitHub connectivity is independent of navigation, search, project links and contact.

## Scope of changes

- App Router routes, metadata routes, shared layouts and case-study templates
- Type and color tokens, project presentation, controls, responsive layouts and navigation
- Bilingual content, project evidence, GitHub metadata and brand assets
- Browser and data tests, documentation and business signature integration

See the [QA report](QA_REPORT.md) for actual measurements and the [repository improvement report](REPOSITORY_IMPROVEMENT_REPORT.md) for review PRs. The portfolio continues through the review branch and its Vercel preview. Production publication requires explicit approval.

## Delivery

The implemented application is available from the [portfolio review PR](https://github.com/flegardev/Flegartech-site/pull/8) and the [protected Vercel preview](https://flegardev-portfolio-4nfo9662p-flegar-dev.vercel.app/). The original production snapshot is `cf2b002`. Vercel served the business email asset from the preview; the public production logo address becomes available with the approved release.

The business signature files were updated in the adjacent `email-signatures` folder. A local copy of the pre-redesign business files is available in `signature-baseline`. The personal signature files were kept separate.
