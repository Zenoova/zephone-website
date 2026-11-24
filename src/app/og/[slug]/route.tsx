import { cacheLife } from "next/cache";
import type { ReactElement } from "react";

import { Changelog } from "@/components/og/changelog";
import { Logo } from "@/components/og/logo";
import { ShadcnRegistry6 } from "@/components/og/shadcn-registry-6";
import { Simple } from "@/components/og/simple";
import { getReleases } from "@/lib/github";
import { logoDataUri, renderCard } from "@/lib/og";
import { ogPage, ogSlugs } from "@/lib/pages";
import { site } from "@/lib/site";

// The cards of the Open Graph and Twitter previews: `/og/<slug>`, one per page (see `lib/pages.ts`), drawn at build time.

export function generateStaticParams() {
  return ogSlugs.map((slug) => ({ slug }));
}

const fallbackItems = ["Every version of ZePhone, with its notes", "Signed builds for every platform", "Straight from the GitHub releases"];

/** The bullet points of the notes of a release, without their markdown. */
function highlights(body: string): string[] {
  const items = body
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^[-*] /.test(line))
    .map((line) => line.replace(/^[-*] /, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, ""))
    .map((line) => (line.length > 52 ? `${line.slice(0, 51).trimEnd()}…` : line))
    .slice(0, 3);
  return items.length > 0 ? items : fallbackItems;
}

/**
 * The PNG of a card. Cached, so that it is drawn at build time (reading the fonts is a file access, which would otherwise defer the route to
 * request time), and again every hour or so, which keeps the version and the notes of the changelog card current.
 */
async function card(slug: string): Promise<Uint8Array> {
  "use cache";
  cacheLife("hours");

  const { card } = ogPage(slug)!;
  const wordmark = await logoDataUri("zephone-wordmark");
  let element: ReactElement;
  if (card.kind === "home") {
    element = <Logo background="#09090b" brand={site.name} tagline={card.description} wordmark={wordmark} />;
  } else if (card.kind === "changelog") {
    const [latest] = await getReleases();
    const date = latest?.date ? new Date(latest.date).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }) : "";
    element = <Changelog brand={site.name} date={date} items={latest ? highlights(latest.body) : fallbackItems} title={card.title} version={latest?.tag ?? "Releases"} wordmark={wordmark} />;
  } else if (card.kind === "simple") {
    element = <Simple brand={site.name} description={card.description} label={card.label ?? ""} title={card.title} wordmark={wordmark} />;
  } else {
    element = <ShadcnRegistry6 brand={site.name} description={card.description} title={card.title} wordmark={wordmark} />;
  }
  const image = await renderCard(element);
  return new Uint8Array(await image.arrayBuffer());
}

export async function GET(_request: Request, ctx: RouteContext<"/og/[slug]">) {
  const { slug } = await ctx.params;
  // Checked before the cache, so that a made-up slug never becomes a key of it.
  if (!ogPage(slug)) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(await card(slug)), {
    headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
  });
}
