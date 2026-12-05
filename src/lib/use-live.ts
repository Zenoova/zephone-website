"use client";

import { useEffect, useState } from "react";

/** How long an answer is reused in a tab: the GitHub API only allows 60 requests an hour to each visitor. */
const MAX_AGE = 5 * 60_000;

const pending = new Map<string, Promise<unknown>>();

function stored<T>(key: string): T | undefined {
  try {
    const entry = JSON.parse(sessionStorage.getItem(key) ?? "null") as { at: number; value: T } | null;
    return entry && Date.now() - entry.at < MAX_AGE ? entry.value : undefined;
  } catch {
    return undefined;
  }
}

function load<T>(key: string, read: () => Promise<T | null>): Promise<T | null> {
  const known = stored<T>(key);
  if (known !== undefined) return Promise.resolve(known);
  let request = pending.get(key) as Promise<T | null> | undefined;
  if (!request) {
    request = read()
      .then((value) => {
        try {
          if (value !== null) sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), value }));
        } catch {
          /* no storage: the next page asks again */
        }
        return value;
      })
      .finally(() => pending.delete(key));
    pending.set(key, request);
  }
  return request;
}

/**
 * What `read` answers in the browser. Until then, and when it answers `null`, `initial`: what the site was built with. `read` must be
 * the same function from one render to the next.
 */
export function useLive<T>(key: string, read: () => Promise<T | null>, initial: T): T {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    let mounted = true;
    load(key, read).then((fresh) => {
      if (mounted && fresh !== null) setValue(fresh);
    });
    return () => {
      mounted = false;
    };
  }, [key, read]);
  return value;
}
