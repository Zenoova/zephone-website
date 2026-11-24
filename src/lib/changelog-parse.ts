/** One version of the changelog: its heading (`## v1.2.0 (2026-11-24)`) and the notes under it. */
export type ChangelogEntry = {
  /** What the heading calls the version: `v1.2.0`, or the heading as it is (`Unreleased`). */
  tag: string;
  /** `1.2.0`, or null when the heading names no version. */
  version: string | null;
  /** `2026-11-24`, or an empty string. */
  date: string;
  prerelease: boolean;
  /** The notes, in Markdown. */
  body: string;
};

const SEMVER = /\bv?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)/;
const DATE = /(\d{4}-\d{2}-\d{2})/;

function toEntry(title: string, lines: string[]): ChangelogEntry {
  const version = SEMVER.exec(title)?.[1] ?? null;
  return {
    tag: version ? `v${version}` : title.replace(/[[\]]/g, ""),
    version,
    date: DATE.exec(title)?.[1] ?? "",
    prerelease: version !== null && version.includes("-"),
    body: lines.join("\n").trim(),
  };
}

/**
 * The versions of a CHANGELOG.md, newest first as the file has them: every level-2 heading (`## v1.2.0 (2026-11-24)`, or
 * `## [1.2.0] - 2026-11-24`) starts one, and what comes before the first heading (the title, an introduction) is dropped.
 * Headings inside a code fence are not headings.
 */
export function parseChangelog(text: string): ChangelogEntry[] {
  const entries: ChangelogEntry[] = [];
  let current: { title: string; lines: string[] } | null = null;
  let fenced = false;
  for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    const heading = fenced ? null : /^## (\S.*)$/.exec(line);
    if (heading) {
      if (current) entries.push(toEntry(current.title, current.lines));
      current = { title: heading[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) entries.push(toEntry(current.title, current.lines));
  return entries;
}
