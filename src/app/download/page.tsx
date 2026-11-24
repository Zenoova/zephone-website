import type { Metadata } from "next";

import { DownloadPicker } from "@/components/download/download-picker";
import { JsonLd } from "@/components/site/json-ld";
import { allPlatformPages } from "@/lib/channels";
import { getReleases } from "@/lib/github";
import { software, webPage } from "@/lib/jsonld";
import { pageMetadata, pages } from "@/lib/pages";

export const metadata: Metadata = pageMetadata(pages.download);

export default async function DownloadPage() {
  const releases = await getReleases();
  const release = releases.find((r) => !r.prerelease) ?? releases[0];
  return (
    <>
      <JsonLd nodes={[...webPage(pages.download, { type: "CollectionPage", about: true }), software({ version: release?.tag.replace(/^v/, "") })]} />
      <DownloadPicker pages={allPlatformPages(release)} />
    </>
  );
}
