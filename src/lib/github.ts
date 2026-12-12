import "server-only";
import { unstable_cache } from "next/cache";
import snapshot from "@/data/github-snapshot.json";
import { githubOwner, parsePublicRepositories, parseRelease, type RepositoryName } from "./github-data";

const day = 86400;

async function github(path: string) {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "FlegarDev-portfolio",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return fetch(`https://api.github.com/${path}`, { headers, cache: "no-store", signal: AbortSignal.timeout(2500) });
}

const fetchRepositories = unstable_cache(async () => {
  const response = await github(`users/${githubOwner}/repos?type=owner&per_page=100`);
  if (!response.ok) throw new Error("GitHub metadata unavailable");
  const repositories = parsePublicRepositories(await response.json());
  if (!repositories.length) throw new Error("No recognized public repositories");
  return { repositories, checkedAt: new Date().toISOString().slice(0, 10) };
}, ["flegardev-public-repository-metadata"], { revalidate: day });

export async function getRepositoryMetadata() {
  if (process.env.PORTFOLIO_GITHUB_OFFLINE === "1") return snapshot;
  try {
    return await fetchRepositories();
  } catch {
    // Includes GitHub rate limiting. Retrying during the render would delay every visitor.
    return snapshot;
  }
}

const fetchLatestRelease = unstable_cache(async (name: RepositoryName) => {
  const response = await github(`repos/${githubOwner}/${name}/releases/latest`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("GitHub release unavailable");
  return parseRelease(await response.json(), name);
}, ["flegardev-public-latest-release"], { revalidate: day });

export async function getLatestRelease(name: RepositoryName | undefined) {
  if (!name || process.env.PORTFOLIO_GITHUB_OFFLINE === "1") return null;
  try {
    return await fetchLatestRelease(name);
  } catch {
    return null;
  }
}
