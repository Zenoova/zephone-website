import assert from "node:assert/strict";
import { test } from "node:test";

import { parseChangelog } from "./changelog-parse.ts";

// The file that the release workflow of ZePhone writes: the newest release goes right under the title.
const generated = `# Changelog

## v1.1.0 (2026-12-02)

### Features

- **calls:** add transfer (\`abc1234\`)

### Fixes

- crash on hang up (\`def5678\`)

**Full changelog**: https://github.com/Zenoova/ZePhone/compare/v1.0.0...v1.1.0

## v1.0.0 (2026-11-24)

First release of ZePhone, version 1.0.0.
`;

test("reads the versions the release workflow writes, newest first", () => {
  const entries = parseChangelog(generated);
  assert.deepEqual(
    entries.map((e) => [e.tag, e.version, e.date, e.prerelease]),
    [
      ["v1.1.0", "1.1.0", "2026-12-02", false],
      ["v1.0.0", "1.0.0", "2026-11-24", false],
    ],
  );
  assert.match(entries[0].body, /^### Features/);
  assert.match(entries[0].body, /Full changelog/);
  assert.equal(entries[1].body, "First release of ZePhone, version 1.0.0.");
});

test("reads the Keep a Changelog headings too", () => {
  const entries = parseChangelog("# Changelog\n\nIntro.\n\n## [Unreleased]\n\n- soon\n\n## [0.9.0-beta.1] - 2026-01-05\n\n- beta\n");
  assert.deepEqual(
    entries.map((e) => [e.tag, e.version, e.date, e.prerelease]),
    [
      ["Unreleased", null, "", false],
      ["v0.9.0-beta.1", "0.9.0-beta.1", "2026-01-05", true],
    ],
  );
});

test("a heading inside a code fence is not a version, and a file without versions is empty", () => {
  const entries = parseChangelog("# Changelog\n\n## v2.0.0 (2027-01-01)\n\n```md\n## v9.9.9 (fake)\n```\n");
  assert.equal(entries.length, 1);
  assert.match(entries[0].body, /v9\.9\.9/);
  assert.deepEqual(parseChangelog("# Changelog\n\nNothing yet.\n"), []);
});
