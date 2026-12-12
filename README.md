# FlegarDev · Tini Flegar

Bilingual portfolio for an independent software developer in Slovenia. The website presents six source-backed engineering case studies, services, and a direct inquiry route.

## Development

Use Node.js 22 or 24 and the committed npm lockfile.

```sh
npm ci
npm run dev
```

Open [the English homepage](http://localhost:3000/) or [the Slovenian homepage](http://localhost:3000/sl). Existing English case study links use `/work/[slug]`. The Slovenian counterparts are at `/sl/work/[slug]`.

The Next.js App Router shares case-study and homepage templates between the two languages. Copy is typed in `src/data`. Theme, language switching, and catalog filtering are the interactive parts. Public GitHub metadata is fetched server-side and cached for a day. `PORTFOLIO_GITHUB_OFFLINE=1` uses the dated snapshot. A server-side `GITHUB_TOKEN` is optional.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
npm audit --omit=dev --audit-level=high
```

Playwright starts the production build on localhost port 3105. Set `BASE_URL` to test an already running deployment. Coverage includes both languages, all case studies, seven layout widths, theme persistence, keyboard navigation, accessibility, images and metadata.

The DriveWise and Pulse captures are reproducible with Chromium, the two repository checkouts as siblings of the portfolio, and their npm dependencies installed. Run `npx --yes --package=tsx tsx scripts/capture-components.mjs` from the portfolio root.

## Brand and deployment

The serif F comes from the original FlegarDev banner. See the [brand guidelines](BRAND_GUIDELINES.md) for asset provenance, typography, and colors. `node scripts/generate-icons.mjs` regenerates marks and icons from the original light banner.

The existing Vercel Git integration builds review branches. The live production origin remains the source for canonical URLs. The business logo is served at `/email-signatures/optimized-logo.png` after the reviewed branch is released to production.

- [Redesign report](REDESIGN_REPORT.md)
- [QA report](QA_REPORT.md)
- [GitHub audit](GITHUB_AUDIT.md)
- [Repository improvements](REPOSITORY_IMPROVEMENT_REPORT.md)
