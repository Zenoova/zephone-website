"use client";

import { ArrowRight } from "lucide-react";

import { PlatformIcon } from "@/components/site/icons";
import { LinkButton } from "@/components/site/link-button";
import { platformLabels, platformNames } from "@/lib/device";
import { usePlatform } from "@/lib/use-platform";

type Props = { size?: "sm" | "md" | "lg"; variant?: "primary" | "secondary" | "ghost"; className?: string; short?: boolean };

/**
 * The download button: it names the device of the visitor and leads to the page of that device (`/download/macos`, `/download/ios`...).
 * Before the page knows the device, it is a plain "Download" to the overview of every platform.
 */
export function DownloadButton({ size = "md", variant = "primary", className, short = false }: Props) {
  const platform = usePlatform();
  return (
    <LinkButton
      href={platform ? `/download/${platform}` : "/download"}
      size={size}
      variant={variant}
      className={className}
      aria-label={platform ? `${platformLabels[platform]} (${platformNames[platform]})` : "Download ZePhone"}
    >
      {platform ? <PlatformIcon platform={platform} className="size-4" /> : null}
      {platform && !short ? (
        <>
          <span className="max-sm:hidden">{platformLabels[platform]}</span>
          <span className="sm:hidden">Download</span>
        </>
      ) : (
        <span>Download</span>
      )}
      {size === "lg" ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
    </LinkButton>
  );
}
