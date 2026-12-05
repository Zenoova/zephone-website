"use client";

import { GitHubStars } from "@/components/github-stars";
import { fetchStars } from "@/lib/github";
import { site } from "@/lib/site";
import { useLive } from "@/lib/use-live";

/** The star counter, with the number of the moment. */
export function LiveStars({ initial }: { initial: number | null }) {
  const stars = useLive("zephone:stars", fetchStars, initial);
  return <GitHubStars repo={site.repo} stargazersCount={stars} />;
}
