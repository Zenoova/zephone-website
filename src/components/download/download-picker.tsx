"use client";

import { useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/arc/tabs/tabs";
import { ChannelPanel } from "@/components/download/channel-panel";
import { PlatformIcon } from "@/components/site/icons";
import { Section } from "@/components/site/section";
import { allPlatformPages, type Channel, type Group, type PlatformPage } from "@/lib/channels";
import { platformNames, type Platform } from "@/lib/device";
import { fetchReleases, latestRelease, type Release } from "@/lib/github";
import { useLive } from "@/lib/use-live";
import { usePlatform } from "@/lib/use-platform";

// The way to install ZePhone, as on bun.com: the platforms in a row of tabs, then under them the ways to install it on that platform in a
// second row of tabs, and the command or the button of the one that is picked. Everything is centred on the screen.

const order: Platform[] = ["macos", "windows", "linux", "ios", "android", "huawei"];
const tabNames: Record<Platform, string> = { macos: "macOS", windows: "Windows", linux: "Linux", ios: "iPhone & iPad", android: "Android", huawei: "Huawei" };

type Method = { channel: Channel; group: Group | null };

/** The ways to install on a platform, in a flat list: the distributions of Linux are named under the way that belongs to them. */
function methodsOf(page: PlatformPage): Method[] {
  const grouped = page.groups.length > 1;
  return page.groups.flatMap((group) => group.channels.map((channel) => ({ channel, group: grouped ? group : null })));
}

function Methods({ page }: { page: PlatformPage }) {
  const methods = methodsOf(page);
  const [picked, setPicked] = useState<string | null>(null);
  // Open on the first way that works today. Before the first release none does: it opens on the first one that is not a store listing (a
  // command to see, rather than a "coming soon").
  const first = methods.find((method) => method.channel.state === "live") ?? methods.find((method) => method.channel.kind !== "store") ?? methods[0];
  if (methods.length === 1) return <ChannelPanel channel={first.channel} />;
  return (
    <Tabs value={picked ?? first.channel.id} onValueChange={setPicked} className="flex w-full flex-col items-center gap-8">
      <TabsList aria-label={`Ways to install on ${platformNames[page.platform]}`}>
        {methods.map(({ channel }) => (
          <TabsTrigger key={channel.id} value={channel.id}>
            {channel.short ?? channel.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {methods.map(({ channel, group }) => (
        <TabsContent key={channel.id} value={channel.id} className="w-full">
          <ChannelPanel channel={channel} group={group} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

/**
 * The download section. `initial` is the platform of a platform page (`/download/linux`): it is open on it, with its title as the heading.
 * On `/download` it opens on the device of the visitor. Picking another platform swaps the content at once and the address with it, so that
 * the page can be shared. `releases` are those the site was built with: the links of the direct downloads follow the ones of GitHub.
 */
export function DownloadPicker({ releases, initial }: { releases: Release[]; initial?: Platform }) {
  const pages = allPlatformPages(latestRelease(useLive("zephone:releases", fetchReleases, releases)));
  const detected = usePlatform();
  const [chosen, setChosen] = useState<Platform | null>(null);
  const platform = chosen ?? initial ?? detected ?? "macos";
  const page = pages[platform];

  function choose(next: string) {
    setChosen(next as Platform);
    window.history.replaceState(null, "", `/download/${next}/`);
  }

  return (
    <Section crosses={false} className="border-t-0" innerClassName="flex min-h-[calc(100dvh-var(--nav))] flex-col justify-center">
      <div className="halo pointer-events-none absolute inset-x-0 top-0 h-80" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-7 px-6 py-16 text-center sm:px-12">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Download</p>
        <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl">
          {initial ? page.title : <>Get ZePhone <em className="text-muted-foreground">on every device.</em></>}
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {initial ? page.intro : "Free, with nothing to sign up for. Pick your platform, then the way you like to install it."}
        </p>
        <Tabs value={platform} onValueChange={choose} className="mt-3 flex w-full flex-col items-center gap-8">
          <TabsList aria-label="Platform">
            {order.map((p) => (
              <TabsTrigger key={p} value={p}>
                <span className="flex items-center gap-2">
                  <PlatformIcon platform={p} className="size-4" />
                  {tabNames[p]}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={platform} className="w-full">
            <Methods key={platform} page={page} />
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
}
