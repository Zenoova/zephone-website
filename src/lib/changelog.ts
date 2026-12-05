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
 * The versions of the changelog, newest first, from the raw file (GitHub serves it from a cache of five minutes). Empty before the
 * first release, `null` when GitHub does not answer.
 */
export async function fetchChangelog(): Promise<ChangelogEntry[] | null> {
  for (const branch of branches) {
    try {
      const res = await fetch(`https://raw.githubusercontent.com/${site.repo}/${branch}/CHANGELOG.md`);
      if (res.status === 404) continue;
      if (!res.ok) return null;
      const entries = parseChangelog(await res.text());
      if (entries.length > 0) return entries;
    } catch {
      return null;
    }
  }
  return [];
}
