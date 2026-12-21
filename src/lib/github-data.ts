export type RepositoryMetadata = {
  name: string;
  language: string | null;
  pushedAt: string | null;
};

export type RepositoryRelease = { tag: string; url: string; publishedAt: string };

export const githubOwner = "flegardev";
export const publicNames = ["WTFCode","Avtonet-garage","DeloHubSI","Borza","YouTube-focus","Recepti"] as const;
export type RepositoryName = (typeof publicNames)[number];

const allowed = new Set<string>(publicNames);

function object(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null ? value as Record<string, unknown> : undefined;
}

function verifiedDate(value: unknown) {
  return typeof value === "string" && Number.isFinite(Date.parse(value)) ? value : null;
}

export function parsePublicRepositories(data: unknown): RepositoryMetadata[] {
  if (!Array.isArray(data)) throw new Error("Unrecognized GitHub repository response");
  return data.flatMap((entry) => {
    const row = object(entry);
    const owner = object(row?.owner);
    if (!row || row.archived === true || row.private !== false || owner?.login !== githubOwner || typeof row.name !== "string" || !allowed.has(row.name)) return [];
    return [{
      name: row.name,
      language: typeof row.language === "string" ? row.language : null,
      pushedAt: verifiedDate(row.pushed_at),
    }];
  });
}

export function parseRelease(data: unknown, name: RepositoryName): RepositoryRelease | null {
  const row = object(data);
  const publishedAt = verifiedDate(row?.published_at);
  if (!row || row.draft !== false || row.prerelease !== false || !publishedAt ||
      typeof row.tag_name !== "string" || typeof row.html_url !== "string" ||
      !row.html_url.startsWith(`https://github.com/${githubOwner}/${name}/releases/tag/`)) return null;
  return { tag: row.tag_name, url: row.html_url, publishedAt };
}

export function repositoryName(url: string): RepositoryName | undefined {
  const base = `https://github.com/${githubOwner}/`;
  return publicNames.find((name) => url === `${base}${name}`);
}
