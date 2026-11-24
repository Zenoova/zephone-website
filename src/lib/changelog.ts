import { cacheLife } from "next/cache";

import { parseChangelog, type ChangelogEntry } from "@/lib/changelog-parse";
import { site } from "@/lib/site";

export type { ChangelogEntry };

/**
 * Where the changelog is read from: the `CHANGELOG.md` of the ZePhone repository, straight from GitHub. The release workflow adds each
 * version to it on `stable`, so that is the first place to look; `main` is the fallback.
 */
const branches = ["stable", "main"];

export const changelogUrl = (branch = branches[0]) => `${site.repoUrl}/blob/${branch}/CHANGELOG.md`;

/**
 * The versions of the changelog, newest first, read live from the raw file and kept for a minute (GitHub itself serves it from a cache of
 * five). Empty before the first release, or when GitHub does not answer: the page then says the first version is on its way.
 */
export async function getChangelog(): Promise<ChangelogEntry[]> {
  "use cache";
  cacheLife("minutes");
  for (const branch of branches) {
    try {
      const res = await fetch(`https://raw.githubusercontent.com/${site.repo}/${branch}/CHANGELOG.md`);
      if (!res.ok) continue;
      const entries = parseChangelog(await res.text());
      if (entries.length > 0) return entries;
    } catch {
      /* try the next branch */
    }
  }
  return [];
}
