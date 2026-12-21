import type { PortfolioRepository } from "@/lib/github";

export function createFallbackRepositories(githubUsername: string): PortfolioRepository[] {
  const githubBase = `https://github.com/${githubUsername}`;

  return [
  {
    id: "borza",
    name: "Borza Academy",
    description: "A multilingual financial-literacy academy with structured learning, market simulation and classroom tools.",
    url: `${githubBase}/Borza`,
    homepage: null,
    language: "TypeScript",
    stars: 0,
    forks: 0,
    topics: ["fintech", "education", "nextjs"],
    categories: ["Finance", "Fullstack"],
    updatedAt: null,
    source: "curated",
  },
  {
    id: "delohub-si",
    name: "DeloHub SI",
    description: "A Slovenian jobs marketplace with typed search, candidate workflows, employer analytics and operational tooling.",
    url: `${githubBase}/DeloHubSI`,
    homepage: null,
    language: "PHP",
    stars: 0,
    forks: 0,
    topics: ["marketplace", "vue", "laravel", "fullstack"],
    categories: ["Fullstack", "Backend"],
    updatedAt: null,
    source: "curated",
  },
  {
    id: "recepti",
    name: "Nana's Recipes",
    description: "A private household cookbook PWA with pantry matching, shared ownership, grocery lists and offline support.",
    url: `${githubBase}/Recepti`,
    homepage: "https://recepti-rho.vercel.app",
    language: "TypeScript",
    stars: 0,
    forks: 0,
    topics: ["pwa", "supabase", "nextjs"],
    categories: ["Fullstack", "Frontend"],
    updatedAt: null,
    source: "curated",
  },
  {
    id: "youtube-focus",
    name: "YouTube Focus",
    description: "A browser extension that soft-locks distracting surfaces and keeps intentional viewing at the center.",
    url: `${githubBase}/YouTube-focus`,
    homepage: null,
    language: "JavaScript",
    stars: 0,
    forks: 0,
    topics: ["browser-extension", "productivity", "frontend"],
    categories: ["Tools", "Frontend"],
    updatedAt: null,
    source: "curated",
  },
  ];
}
