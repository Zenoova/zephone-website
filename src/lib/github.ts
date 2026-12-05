import { site } from "@/lib/site";

// GitHub is read twice: while the site is built, for what the pages show at first, then by the browser of the visitor, so that they
// show what is there now without the site being built again.

export type ReleaseAsset = { name: string; url: string; size: number };
export type Release = { tag: string; name: string; date: string; body: string; prerelease: boolean; url: string; assets: ReleaseAsset[] };

const headers = (): HeadersInit => ({
  Accept: "application/vnd.github+json",
  // Only while building, where a token raises the rate limit: the browser never has one.
  ...(typeof window === "undefined" && process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
});

/** The stars of the repository. `null` when GitHub does not answer. */
export async function fetchStars(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${site.repo}`, { headers: headers() });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

/** The published releases, newest first: empty before the first one, `null` when GitHub does not answer. */
export async function fetchReleases(): Promise<Release[] | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${site.repo}/releases?per_page=30`, { headers: headers() });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{
      tag_name: string;
      name: string | null;
      published_at: string | null;
      body: string | null;
      draft: boolean;
      prerelease: boolean;
      html_url: string;
      assets: Array<{ name: string; browser_download_url: string; size: number }>;
    }>;
    return data
      .filter((r) => !r.draft)
      .map((r) => ({
        tag: r.tag_name,
        name: r.name || r.tag_name,
        date: r.published_at ?? "",
        body: r.body ?? "",
        prerelease: r.prerelease,
        url: r.html_url,
        assets: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })),
      }));
  } catch {
    return null;
  }
}

/** The release that the download links point at: the newest final one, else the newest of all. */
export const latestRelease = (releases: Release[]): Release | undefined => releases.find((r) => !r.prerelease) ?? releases[0];

/** The link to an asset of the newest release whose name matches, or the releases page when there is none yet. */
export function assetUrl(release: Release | undefined, pattern: RegExp): string {
  return release?.assets.find((a) => pattern.test(a.name))?.url ?? `${site.repoUrl}/releases/latest`;
}
