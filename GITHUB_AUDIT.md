# FlegarDev GitHub audit

Authentication was verified with the GitHub CLI as `flegardev`, the public account for Tini Flegar. The audit covered the portfolio repository, profile repository and 15 public project repositories. Public project status was checked against default-branch source, package manifests, workflows, GitHub releases and available public demos.

## Findings

| Area | Finding and action |
| --- | --- |
| Profile | The existing README had useful project links. The redesign adds the original light and dark brand banner and gives the six public case studies a consistent evidence format. |
| Portfolio | Live production came from `main` at `cf2b002`. Vercel history confirms that the Git integration has previously built both production commits and review branches. |
| Language and provenance | GitHub reported TypeScript for Recepti, Borza, DriveWise and Pulse, and PHP for DeloHubSI and WTFCode. These are aggregate repository-language labels. Architecture and deployment evidence have separate sources. |
| Modules | DriveWise, Pulse and Študentski Denar are domain modules with reusable components. Some repository topics described removed application layers. Their CI initially failed the high-severity dependency gate. |
| Extensions | The source candidate and the published Chrome Web Store package have separate evidence. Auto Life Logger’s existing CI failure occurred while installing its pinned Playwright on Ubuntu 26.04. |
| Android apps | The public default branches describe provisional Kissaten versions. Store status must be tied to the exact version and track. Earlier local Android worktrees contained uncommitted changes, so review work started from separate worktrees. |
| Releases and licenses | The audit did not find published GitHub releases in the examined public repositories. Store tracks, public demos and tagged releases describe different events. Existing licensing statements and notices were preserved. |
| Security contact | Repositories with an existing security policy keep it. Repositories missing a policy receive the business security reporting address and instructions for sharing a minimal redacted repro. |

## Recommended pins

1. [Flegartech-site](https://github.com/flegardev/Flegartech-site) — the portfolio and shared evidence.
2. [Recepti](https://github.com/flegardev/Recepti) — household permissions and a public sample.
3. [DeloHubSI](https://github.com/flegardev/DeloHubSI) — a Slovenian marketplace with API and operations work.
4. [WTFCode](https://github.com/flegardev/WTFCode) — queued static analysis and source-linked results.
5. [Borza](https://github.com/flegardev/Borza) — a multilingual learning product with deterministic simulations.
6. [Drivewise](https://github.com/flegardev/Drivewise) — typed telemetry and testable domain logic.

The [repository improvement report](REPOSITORY_IMPROVEMENT_REPORT.md) records review links and current checks.

## Metadata verification

The public repository descriptions and topics were corrected where primary source and manifests supported a change. The updates removed obsolete stack descriptions and added accurate Laravel, Android or domain-testing topics. GitHub rendered the profile draft, including the original banner, six case-study rows and the business email link.
