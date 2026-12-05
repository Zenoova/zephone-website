import type { Metadata } from "next";

import { DownloadPicker } from "@/components/download/download-picker";
import { JsonLd } from "@/components/site/json-ld";
import { fetchReleases, latestRelease } from "@/lib/github";
import { software, webPage } from "@/lib/jsonld";
import { pageMetadata, pages } from "@/lib/pages";

export const metadata: Metadata = pageMetadata(pages.download);

export default async function DownloadPage() {
  const releases = (await fetchReleases()) ?? [];
  const release = latestRelease(releases);
  return (
    <>
      <JsonLd nodes={[...webPage(pages.download, { type: "CollectionPage", about: true }), software({ version: release?.tag.replace(/^v/, "") })]} />
      <DownloadPicker releases={releases} />
    </>
  );
}
