"use client";

import { PlatformIcon } from "@/components/site/icons";
import { DownloadButton } from "@/components/site/download-button";
import { platformNames } from "@/lib/device";
import { usePlatform } from "@/lib/use-platform";

/** "We detected your device": its name and the button to its page. Nothing is shown while the device is not known yet. */
export function Detected() {
  const platform = usePlatform();
  if (!platform) return <div className="h-28" aria-hidden="true" />;
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-line-strong bg-surface/60 px-6 py-6 text-center sm:flex-row sm:text-left">
      <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-background">
        <PlatformIcon platform={platform} className="size-6" />
      </span>
      <div className="flex-1">
        <p className="font-medium">It looks like you are on {platformNames[platform]}.</p>
        <p className="text-sm text-muted-foreground">Here is the quickest way to get ZePhone on this device.</p>
      </div>
      <DownloadButton size="lg" />
    </div>
  );
}
