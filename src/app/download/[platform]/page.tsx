import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

import { ChannelCard } from "@/components/download/channel-card";
import { GroupTabs } from "@/components/download/group-tabs";
import { PlatformIcon } from "@/components/site/icons";
import { Section } from "@/components/site/section";
import { platformPage, stores } from "@/lib/channels";
import { isPlatform, platformNames, platforms } from "@/lib/device";
import { getReleases } from "@/lib/github";
import { cn } from "@/lib/utils";
import { pageMetadata, pages, platformPageInfo } from "@/lib/pages";
import { JsonLd } from "@/components/site/json-ld";
import { software, webPage } from "@/lib/jsonld";

export function generateStaticParams() {
  return platforms.map((platform) => ({ platform }));
}

export async function generateMetadata({ params }: PageProps<"/download/[platform]">): Promise<Metadata> {
  const { platform } = await params;
  if (!isPlatform(platform)) return {};
  return pageMetadata(platformPageInfo(platform));
}

export default function PlatformDownload({ params }: PageProps<"/download/[platform]">) {
  return (
    <Suspense fallback={<div className="h-[60vh]" aria-hidden="true" />}>
      <PlatformContent params={params} />
    </Suspense>
  );
}

async function PlatformContent({ params }: { params: PageProps<"/download/[platform]">["params"] }) {
  const { platform } = await params;
  if (!isPlatform(platform)) notFound();
  // On an iPhone or an iPad the store is the only way: once the listing is public, the page sends the visitor straight to it.
  if (platform === "ios" && stores.appStore.live) redirect(stores.appStore.url);

  const releases = await getReleases();
  const release = releases.find((r) => !r.prerelease) ?? releases[0];
  const page = platformPage(platform, release);

  return (
    <>
      <JsonLd nodes={[...webPage(platformPageInfo(platform), { type: "CollectionPage", parent: pages.download, about: true }), software({ platform, version: release?.tag.replace(/^v/, "") })]} />
      <Section crosses={false} className="border-t-0">
        <div className="halo pointer-events-none absolute inset-x-0 top-0 h-72" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 px-6 pt-16 pb-10 sm:px-12 md:pt-24">
          <Link href="/download" className="w-fit text-sm text-muted-foreground transition-colors hover:text-foreground">
            ← All platforms
          </Link>
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl border border-line-strong bg-surface">
              <PlatformIcon platform={platform} className="size-7" />
            </span>
            <div>
              <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">{page.title}</h1>
              {release ? <p className="mt-1 font-mono text-xs text-muted-foreground">Version {release.tag.replace(/^v/, "")}</p> : null}
            </div>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{page.intro}</p>
          <nav aria-label="Platforms" className="flex flex-wrap gap-1.5">
            {platforms.map((other) => (
              <Link
                key={other}
                href={`/download/${other}`}
                aria-current={other === platform ? "page" : undefined}
                className={cn("flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-colors", other === platform ? "border-line-strong bg-surface text-foreground" : "border-line text-muted-foreground hover:bg-surface hover:text-foreground")}
              >
                <PlatformIcon platform={other} className="size-3.5" />
                {platformNames[other]}
              </Link>
            ))}
          </nav>
        </div>
      </Section>
      <Section>
        <div className="px-6 py-12 sm:px-12 md:py-16">
          {page.groups.length > 1 ? (
            <GroupTabs
              items={page.groups.map((group) => ({
                id: group.id,
                label: group.label,
                description: group.description,
                content: group.channels.map((channel) => <ChannelCard key={channel.id} channel={channel} />),
              }))}
            />
          ) : (
            <div className="flex flex-col gap-4">
              {page.groups[0].channels.map((channel) => (
                <ChannelCard key={channel.id} channel={channel} />
              ))}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
