import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Detected } from "@/components/download/detected";
import { PlatformIcon } from "@/components/site/icons";
import { Section, SectionHeading } from "@/components/site/section";
import { platformNames, platforms, type Platform } from "@/lib/device";
import { pageMetadata, pages } from "@/lib/pages";
import { JsonLd } from "@/components/site/json-ld";
import { software, webPage } from "@/lib/jsonld";

export const metadata: Metadata = pageMetadata(pages.download);

const ways: Record<Platform, string> = {
  macos: "Mac App Store, Homebrew, disk image",
  ios: "App Store",
  android: "Google Play, Galaxy Store, Aptoide, APK",
  huawei: "AppGallery, APK",
  windows: "Microsoft Store, winget, Scoop, Chocolatey, installer",
  linux: "apt, dnf, pacman, AUR, Snap, AppImage",
};

export default function DownloadPage() {
  return (
    <>
      <JsonLd nodes={[...webPage(pages.download, { type: "CollectionPage", about: true }), software()]} />
      <Section crosses={false} className="border-t-0">
        <div className="halo pointer-events-none absolute inset-x-0 top-0 h-80" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-10 px-6 pt-20 pb-16 sm:px-12 md:pt-28">
          <SectionHeading label="Download" title={<>Get ZePhone <em className="text-muted-foreground">on every device.</em></>}>
            Free, with nothing to sign up for. Pick your platform: each page has every way to install it, with the commands to run.
          </SectionHeading>
          <div className="w-full max-w-2xl">
            <Detected />
          </div>
        </div>
      </Section>
      <Section>
        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform) => (
            <li key={platform} className="bg-background">
              <Link href={`/download/${platform}`} className="group flex h-full flex-col gap-4 p-6 transition-colors hover:bg-surface sm:p-8">
                <PlatformIcon platform={platform} className="size-7 text-muted-foreground transition-colors group-hover:text-foreground" />
                <div className="mt-6 flex flex-col gap-1">
                  <h2 className="flex items-center gap-2 text-lg font-medium tracking-tight">
                    {platformNames[platform]}
                    <ArrowRight className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                  </h2>
                  <p className="text-sm text-muted-foreground">{ways[platform]}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
