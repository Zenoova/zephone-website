import type { Metadata } from "next";

import { Markdown } from "@/components/site/markdown";
import { Section, SectionHeading } from "@/components/site/section";
import { getReleases } from "@/lib/github";
import { site } from "@/lib/site";
import { pageMetadata, pages } from "@/lib/pages";
import { JsonLd } from "@/components/site/json-ld";
import { webPage } from "@/lib/jsonld";

export const metadata: Metadata = pageMetadata(pages.changelog);

const formatDate = (iso: string) => (iso ? new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(iso)) : "");

export default async function Changelog() {
  const releases = await getReleases();
  return (
    <>
      <JsonLd nodes={webPage(pages.changelog, { type: "CollectionPage", about: true })} />
      <Section crosses={false} className="border-t-0">
        <div className="halo pointer-events-none absolute inset-x-0 top-0 h-72" aria-hidden="true" />
        <div className="relative px-6 pt-20 pb-14 sm:px-12 md:pt-28">
          <SectionHeading label="Changelog" title={<>What changed, <em className="text-muted-foreground">version by version.</em></>}>
            New features, fixes and improvements, written when each version is published.
          </SectionHeading>
        </div>
      </Section>
      <Section>
        {releases.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-6 py-24 text-center">
            <p className="font-serif text-3xl">The first version is on its way.</p>
            <p className="max-w-md text-muted-foreground">Its notes will appear here as soon as it is published. In the meantime, the source and its history are on GitHub.</p>
            <a href={site.repoUrl} className="mt-2 text-sm text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-foreground">
              Open the repository
            </a>
          </div>
        ) : (
          <ol className="divide-y divide-line">
            {releases.map((release) => (
              <li key={release.tag} className="grid gap-6 px-6 py-12 sm:px-12 md:grid-cols-[14rem_1fr] md:gap-12">
                <div className="md:sticky md:top-24 md:self-start">
                  <p className="font-mono text-sm">{release.tag}</p>
                  <p className="text-sm text-muted-foreground">{formatDate(release.date)}</p>
                  {release.prerelease ? <p className="mt-2 w-fit rounded-md border border-line-strong px-2 py-0.5 text-xs text-muted-foreground">Pre-release</p> : null}
                  <a href={release.url} className="mt-3 inline-block text-xs text-muted-foreground underline decoration-line-strong underline-offset-4 hover:text-foreground">
                    On GitHub
                  </a>
                </div>
                <Markdown className="max-w-3xl [&>*:first-child]:mt-0">{release.body || "No notes for this version."}</Markdown>
              </li>
            ))}
          </ol>
        )}
      </Section>
    </>
  );
}
