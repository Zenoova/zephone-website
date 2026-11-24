import { cacheLife } from "next/cache";

import { site } from "@/lib/site";

export type ReleaseAsset = { name: string; url: string; size: number };
export type Release = { tag: string; name: string; date: string; body: string; prerelease: boolean; url: string; assets: ReleaseAsset[] };

const headers = (): HeadersInit => ({
  Accept: "application/vnd.github+json",
  // optional: a token only raises the rate limit; it is never needed
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
});

/** The stars of the repository, kept for an hour. `null` when GitHub does not answer: the counter then just hides its number. */
export async function getStars(): Promise<number | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://api.github.com/repos/${site.repo}`, { headers: headers() });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

/**
 * The published releases, newest first, kept for five minutes: the download links point at the assets of the latest one, so a new release
 * reaches the page quickly (the GitHub API allows 60 requests an hour without a token). Empty before the first release.
 */
export async function getReleases(): Promise<Release[]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  try {
    const res = await fetch(`https://api.github.com/repos/${site.repo}/releases?per_page=30`, { headers: headers() });
    if (!res.ok) return [];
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
    return [];
  }
}

/** The link to an asset of the newest release whose name matches, or the releases page when there is none yet. */
export function assetUrl(release: Release | undefined, pattern: RegExp): string {
  return release?.assets.find((a) => pattern.test(a.name))?.url ?? `${site.repoUrl}/releases/latest`;
}
