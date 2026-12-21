export type SelectedWork = {
  slug: string; name: string; category: string; summary: string; stack: string[];
  repository: string; image?: string; imageAlt?: string; imageCaption?: string; demo?: string;
  demoLabel?: string; status: string; verification: string;
  problem: string; solution: string; decisions: string[]; architecture: string[];
};
export const selectedWork: SelectedWork[] = [
  {
    slug: "wtfcode", name: "WTFCode", category: "Developer tools",
    summary: "Evidence-backed repository maps that help developers understand unfamiliar code before changing it.",
    stack: ["PHP", "Node.js", "Tree-sitter", "PostgreSQL"],
    repository: "https://github.com/flegardev/WTFCode",
    image: "/projects/wtfcode/public-example.png", imageAlt: "WTFCode showing the saved RealWorld API analysis and its evidence tabs",
    status: "Container pilot tested · hosted pilot pending", verification: "The December pilot candidate imported public repositories and verified worker processing, account export and deletion in CI. The hosted database is inactive, and hosted controls and residual high and critical image advisories still need review.",
    problem: "A developer entering an unfamiliar repository needs relationships and evidence, not confident guesses about how the system works.",
    solution: "A PHP application coordinates bounded static analyzers in isolated PHP and Node processes. Results become dependency graphs, route maps, security review leads and change-impact evidence.",
    decisions: ["Treat imported repositories as untrusted: do not install dependencies or execute their code.", "Move long scans into durable jobs with lease tokens and bounded retries.", "Keep database credentials and GitHub App keys on the server.", "Use a separately supervised worker; a web request cannot provide a durable queue consumer."],
    architecture: ["PHP web interface", "PostgreSQL job queue", "Supervised scan worker", "Isolated static analyzers"]
  },
  {
    "slug": "avtonet-garage",
    "name": "AvtoNetGaraža",
    "category": "Browser extension",
    "stack": [
      "JavaScript",
      "Chrome Storage"
    ],
    "repository": "https://github.com/flegardev/Avtonet-garage",
    "image": "/projects/avtonet-garage/main-feature.webp",
    "summary": "Save car listings and compare asking prices over time.",
    "status": "Chrome extension",
    "verification": "The repository documents a published package and a separate upgrade. Store rollout of the upgrade remains unverified.",
    "problem": "A changed asking price is hard to spot across several saved listings.",
    "solution": "The extension keeps saved listings and their price history in local browser storage.",
    "decisions": [
      "Keep a history for each listing.",
      "Distinguish a saved price from the current asking price."
    ],
    "architecture": [
      "Listing",
      "Browser extension",
      "Local garage",
      "Price history"
    ],
    "imageAlt": "Saved vehicle listings in the garage extension"
  },
  {
    slug: "delohub-si", name: "DeloHubSI", category: "Marketplace software",
    summary: "A Slovenian job marketplace that connects local job discovery with candidate applications and employer hiring workflows.",
    stack: ["Vue", "Laravel", "PostgreSQL", "Redis", "Docker"],
    repository: "https://github.com/flegardev/DeloHubSI",
    image: "/projects/delohub-si/home-desktop.png", imageAlt: "The DeloHubSI homepage with job search and regional filters",
    status: "CI verified · staging rehearsal pending",
    verification: "The December post-merge run passed the repository contracts, backend and frontend suites, browser tests, and production image smoke. Hosted worker, mail, private storage and recovery still require a staging rehearsal.",
    problem: "Candidates need to find jobs using Slovenian regions and municipalities, manage applications, and control access to their resumes. Employers need a workflow for publishing listings and reviewing applicants.",
    solution: "A Vue frontend uses a Laravel API for regional job search, candidate profiles, job publishing, applicant review and administrator moderation. PostgreSQL holds marketplace records. Queue workers handle background work and the API controls access to the private resume store.",
    decisions: ["Enforce candidate, employer and administrator permissions in Laravel policies.", "Keep resumes private and scope access to the relevant application.", "Use synthetic accounts and documents in browser tests and isolated release rehearsals.", "Run the production container startup and worker checks in CI before staging."],
    architecture: ["Vue frontend", "Laravel API + Sanctum", "PostgreSQL + private storage", "Redis + queue worker"]
  },
  {
    slug: "borza", name: "Borza Academy", category: "Learning & simulation",
    summary: "Finance education built around decisions, risk, and practice before real money is involved.",
    stack: ["Next.js", "FastAPI", "SQLAlchemy", "PostgreSQL"],
    repository: "https://github.com/flegardev/Borza",
    image: "/projects/borza/audited-home.webp", imageAlt: "Borza Academy German landing page captured from its current public deployment",
    demo: "https://borza-pi.vercel.app", demoLabel: "Explore the public site",
    status: "Public site · backend unavailable", verification: "Verified on 14 October 2026: the frontend deploys reviewed main with the corrected Render API origin. The backend security fix passes CI and its Render image builds; API startup remains blocked by the unavailable existing database connection secret. Account-backed features remain unverified.",
    problem: "Financial learning often separates theory from the decisions beginners actually face. Trading practice also needs clear boundaries around risk and simulated results.",
    solution: "A multilingual Next.js frontend joins authored curriculum, quizzes, calculators and deterministic practice scenarios. FastAPI owns learner state, with SQLAlchemy and Alembic providing the database boundary.",
    decisions: ["Keep authored learning material in version-controlled content.", "Score process and risk discipline separately from profit and loss.", "Separate public learning/demo flows from authenticated learner records.", "Use database migrations; never create or drop production tables during application startup."],
    architecture: ["Next.js on Vercel", "FastAPI on Render", "SQLAlchemy + Alembic", "Supabase PostgreSQL"]
  },
  {
    "slug": "youtube-focus",
    "name": "YouTube Focus",
    "category": "Browser extension",
    "stack": [
      "JavaScript",
      "Chrome Extensions"
    ],
    "repository": "https://github.com/flegardev/YouTube-focus",
    "image": "/projects/youtube-focus/focused-home.webp",
    "summary": "Hide distractions on YouTube and set a timed viewing limit.",
    "status": "Chrome extension",
    "verification": "The repository documents a released package. The newer controls are separate from that release.",
    "problem": "A quick visit for one video can turn into an open-ended browsing session.",
    "solution": "Browser controls hide selected distractions and apply a timed soft lock.",
    "decisions": [
      "Keep the lock temporary.",
      "Store viewing preferences locally."
    ],
    "architecture": [
      "Preferences",
      "Extension storage",
      "Page controls"
    ],
    "imageAlt": "YouTube homepage with distractions hidden"
  },
  {
    "slug": "recepti",
    "name": "Nana’s Recipes",
    "category": "Household software",
    "stack": [
      "Vite",
      "TypeScript",
      "Supabase Auth"
    ],
    "repository": "https://github.com/flegardev/Recepti",
    "image": "/projects/recepti/vite-cookbook.png",
    "summary": "A household cookbook with recipes, photos and an offline cache.",
    "status": "Vite PWA",
    "verification": "In a local Chromium test of the Vite candidate, the index and a recipe reopened offline after the service worker took control. Household access and photo synchronization remain unverified.",
    "problem": "Home cooks need a recipe at the counter even when connectivity drops.",
    "solution": "The app combines a recipe collection with photo handling, authentication and a service worker.",
    "decisions": [
      "Ship a recipe collection with the app.",
      "Separate sign-in from photo handling."
    ],
    "architecture": [
      "Vite + TypeScript",
      "Recipe data",
      "Service worker",
      "Supabase Auth"
    ],
    "imageAlt": "Slovenian recipe search, category filters and recipe photographs",
    "imageCaption": "The Vite cookbook running locally in Chromium."
  }
];
export function findWork(slug: string) { return selectedWork.find((work) => work.slug === slug); }
