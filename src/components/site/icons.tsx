import {
  siAndroid,
  siApple,
  siArchlinux,
  siChocolatey,
  siDebian,
  siFedora,
  siGithub,
  siGoogleplay,
  siHomebrew,
  siHuawei,
  siLinux,
  siNixos,
  siOpensuse,
  siSamsung,
  siSnapcraft,
  siUbuntu,
} from "simple-icons";

import type { Platform } from "@/lib/device";

const brands = {
  apple: siApple,
  android: siAndroid,
  archlinux: siArchlinux,
  chocolatey: siChocolatey,
  debian: siDebian,
  fedora: siFedora,
  github: siGithub,
  googleplay: siGoogleplay,
  homebrew: siHomebrew,
  huawei: siHuawei,
  linux: siLinux,
  nixos: siNixos,
  opensuse: siOpensuse,
  samsung: siSamsung,
  snapcraft: siSnapcraft,
  ubuntu: siUbuntu,
} as const;

export type BrandName = keyof typeof brands | "windows";

/** A brand mark (Simple Icons, CC0), drawn in the current text colour. Windows is a plain four-pane glyph: Simple Icons does not carry it. */
export function Brand({ name, className = "size-4" }: { name: BrandName; className?: string }) {
  if (name === "windows") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M2 4.6 10.2 3.5v7.6H2V4.6Zm9.4-1.3L22 2v9.1H11.4V3.3ZM2 12.3h8.2v7.6L2 18.8v-6.5Zm9.4 0H22V22l-10.6-1.5v-8.2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={brands[name].path} />
    </svg>
  );
}

const byPlatform: Record<Platform, BrandName> = { macos: "apple", ios: "apple", android: "android", huawei: "huawei", windows: "windows", linux: "linux" };

export function PlatformIcon({ platform, className }: { platform: Platform; className?: string }) {
  return <Brand name={byPlatform[platform]} className={className} />;
}
