import { expect, test } from "@playwright/test";
import { parsePublicRepositories, parseRelease, repositoryName } from "../src/lib/github-data";
import { filterProjects, type CatalogEntry } from "../src/lib/project-search";
import { projectCount } from "../src/data/copy";
import { projects } from "../src/data/work-content";

test("the public GitHub parser excludes data from unrelated and private repositories", () => {
  const valid = { owner: { login: "flegardev" }, name: "Avtonet-garage", private: false, language: "TypeScript", pushed_at: "2026-12-02T00:00:00Z" };
  expect(parsePublicRepositories([valid, { ...valid, archived: true }, { ...valid, name: "Other" }, { ...valid, private: true }, { ...valid, owner: { login: "other" } }])).toEqual([
    { name: "Avtonet-garage", language: "TypeScript", pushedAt: "2026-12-02T00:00:00Z" },
  ]);
  expect(() => parsePublicRepositories({ message: "rate limited" })).toThrow();
  expect(repositoryName("https://example.com/flegardev/Avtonet-garage")).toBeUndefined();
});

test("release links require a published tag in the public project", () => {
  const release = { draft: false, prerelease: false, published_at: "2026-12-02T00:00:00Z", tag_name: "v1", html_url: "https://github.com/flegardev/Avtonet-garage/releases/tag/v1" };
  expect(parseRelease(release, "Avtonet-garage")?.tag).toBe("v1");
  expect(parseRelease({ ...release, draft: true }, "Avtonet-garage")).toBeNull();
  expect(parseRelease({ ...release, html_url: "https://example.com/v1" }, "Avtonet-garage")).toBeNull();
});

test("localized project search handles accents and maintains six equivalent cases", () => {
  const sl = projects("sl");
  expect(sl.map(p => p.slug)).toEqual(["wtfcode","avtonet-garage","delohub-si","borza","youtube-focus","recepti"]);
  const rows: CatalogEntry[] = sl;
  expect(projects("en").map((project) => project.slug)).toEqual(sl.map((project) => project.slug));
  expect(filterProjects(rows, "marketplace", "SLOVENSKI zaposlitev", "sl").map((project) => project.slug)).toEqual(["delohub-si"]);
  expect(filterProjects(rows, "household", "gospodinjstvo linux", "sl")).toEqual([]);
  expect(projectCount("sl", 2)).toBe("2 projekta");
});
