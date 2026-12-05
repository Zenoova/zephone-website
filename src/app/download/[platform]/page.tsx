import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DownloadPicker } from "@/components/download/download-picker";
import { StoreRedirect } from "@/components/download/store-redirect";
import { JsonLd } from "@/components/site/json-ld";
import { allPlatformPages, stores } from "@/lib/channels";
import { isPlatform, platforms } from "@/lib/device";
import { getReleases } from "@/lib/github";
import { software, webPage } from "@/lib/jsonld";
import { pageMetadata, pages, platformPageInfo } from "@/lib/pages";

export function generateStaticParams() {
  return platforms.map((platform) => ({ platform }));
}

export async function generateMetadata({ params }: PageProps<"/download/[platform]">): Promise<Metadata> {
  const { platform } = await params;
  if (!isPlatform(platform)) return {};
  return pageMetadata(platformPageInfo(platform));
}

export const dynamicParams = false;

export default async function PlatformDownload({ params }: PageProps<"/download/[platform]">) {
  const { platform } = await params;
  if (!isPlatform(platform)) notFound();

  const releases = await getReleases();
  const release = releases.find((r) => !r.prerelease) ?? releases[0];

  return (
    <>
      {/* On an iPhone or an iPad the store is the only way: once the listing is public, the page sends the visitor straight to it. */}
      {platform === "ios" && stores.appStore.live ? <StoreRedirect url={stores.appStore.url} /> : null}
      <JsonLd nodes={[...webPage(platformPageInfo(platform), { type: "CollectionPage", parent: pages.download, about: true }), software({ platform, version: release?.tag.replace(/^v/, "") })]} />
      <DownloadPicker pages={allPlatformPages(release)} initial={platform} />
    </>
  );
}
