import type { Metadata } from "next";

import { ChangelogList } from "@/components/site/changelog-list";
import { Section, SectionHeading } from "@/components/site/section";
import { fetchChangelog } from "@/lib/changelog";
import { pageMetadata, pages } from "@/lib/pages";
import { JsonLd } from "@/components/site/json-ld";
import { webPage } from "@/lib/jsonld";

export const metadata: Metadata = pageMetadata(pages.changelog);

export default async function Changelog() {
  const entries = (await fetchChangelog()) ?? [];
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
        <ChangelogList initial={entries} />
      </Section>
    </>
  );
}
