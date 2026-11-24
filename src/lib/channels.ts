import { assetUrl, type Release } from "@/lib/github";
import { platforms, type Platform } from "@/lib/device";
import { site } from "@/lib/site";

/** One thing to do on a download page: open a link, or run a command. */
export type Action =
  | { type: "link"; label: string; href: string; external?: boolean }
  | { type: "command"; label?: string; lines: string[] };

export type ChannelKind = "store" | "manager" | "direct";

export type Channel = {
  id: string;
  name: string;
  /** What the tab says, when the name is too long for it. */
  short?: string;
  kind: ChannelKind;
  summary: string;
  /** `soon`: shown, but not offered yet (the store listing or the repository does not exist yet). */
  state: "live" | "soon";
  actions: Action[];
  note?: string;
};

/** A group of channels on a page: the distributions of Linux, for example. */
export type Group = { id: string; label: string; description?: string; channels: Channel[] };

export type PlatformPage = { platform: Platform; title: string; intro: string; groups: Group[] };

/**
 * The stores of the applications. Flip `live` to true when a listing is approved and public: the page then offers the store.
 * (The App Store record already exists; the others are created and filled in, and wait for their first version.)
 */
export const stores = {
  appStore: { live: false, url: "https://apps.apple.com/app/id6837528117" },
  macAppStore: { live: false, url: "https://apps.apple.com/app/id6837528117" },
  googlePlay: { live: false, url: "https://play.google.com/store/apps/details?id=com.zenoova.zephone" },
  appGallery: { live: false, url: "https://appgallery.huawei.com/app/C119951951" },
  galaxyStore: { live: false, url: "" },
  aptoide: { live: false, url: "" },
  microsoftStore: { live: false, url: "" },
} as const;

const releases = `${site.repoUrl}/releases`;

function store(id: string, name: string, summary: string, s: { live: boolean; url: string }, label: string, note?: string): Channel {
  const live = s.live && s.url !== "";
  return { id, name, kind: "store", summary, state: live ? "live" : "soon", actions: [{ type: "link", label, href: s.url, external: true }], note };
}

/** A channel that is fed by the GitHub releases: it exists as soon as the first release does. */
function fromRelease(release: Release | undefined, c: Omit<Channel, "state">): Channel {
  return { ...c, state: release ? "live" : "soon" };
}

const direct = (release: Release | undefined, label: string, pattern: RegExp): Action => ({ type: "link", label, href: assetUrl(release, pattern), external: true });

export function platformPage(platform: Platform, release: Release | undefined): PlatformPage {
  switch (platform) {
    case "macos":
      return {
        platform,
        title: "ZePhone for Mac",
        intro: "macOS 13 or later, on Apple silicon and Intel. Pick the way you like to install your software.",
        groups: [
          {
            id: "mac",
            label: "Install on your Mac",
            channels: [
              store("mac-app-store", "Mac App Store", "Updates by Apple, sandboxed.", stores.macAppStore, "Open the Mac App Store"),
              fromRelease(release, {
                id: "homebrew",
                name: "Homebrew",
                kind: "manager",
                summary: "One command, and `brew upgrade` keeps it current.",
                actions: [{ type: "command", lines: ["brew tap zenoova/zephone", "brew trust zenoova/zephone", "brew install --cask zephone"] }],
                note: "Recent versions of Homebrew refuse a third-party tap until it is trusted, which is what the second line does.",
              }),
              fromRelease(release, {
                id: "dmg",
                name: "Disk image (.dmg)",
                short: ".dmg",
                kind: "direct",
                summary: "Signed with a Developer ID and notarized by Apple.",
                actions: [direct(release, "Apple silicon (.dmg)", /_aarch64\.dmg$/), direct(release, "Intel (.dmg)", /_x64\.dmg$/)],
              }),
            ],
          },
        ],
      };
    case "windows":
      return {
        platform,
        title: "ZePhone for Windows",
        intro: "Windows 10 or later, 64-bit. Use a package manager, the Store, or the installer.",
        groups: [
          {
            id: "windows",
            label: "Install on Windows",
            channels: [
              store("microsoft-store", "Microsoft Store", "Updates by Windows, no SmartScreen prompt.", stores.microsoftStore, "Open the Microsoft Store"),
              { id: "winget", name: "winget", kind: "manager", summary: "The package manager that comes with Windows.", state: "soon", actions: [{ type: "command", lines: ["winget install Zenoova.ZePhone"] }] },
              fromRelease(release, {
                id: "scoop",
                name: "Scoop",
                kind: "manager",
                summary: "A bucket kept by ZePhone, updated with every release.",
                actions: [{ type: "command", lines: ["scoop bucket add zephone https://github.com/Zenoova/scoop-zephone", "scoop install zephone"] }],
              }),
              { id: "chocolatey", name: "Chocolatey", kind: "manager", summary: "For machines already managed with Chocolatey.", state: "soon", actions: [{ type: "command", lines: ["choco install zephone"] }] },
              fromRelease(release, {
                id: "installer",
                name: "Installer",
                kind: "direct",
                summary: "An .msi for managed fleets, or a setup .exe.",
                actions: [direct(release, "Installer (.exe)", /_x64-setup\.exe$/), direct(release, "Windows Installer (.msi)", /_x64_en-US\.msi$/)],
                note: "The installers are not signed yet: Windows SmartScreen may ask for confirmation (More info, then Run anyway).",
              }),
            ],
          },
        ],
      };
    case "linux":
      return {
        platform,
        title: "ZePhone for Linux",
        intro: "Pick your distribution. Every repository is signed, and every package has the same application.",
        groups: [
          {
            id: "debian",
            label: "Debian, Ubuntu and derivatives",
            description: "Linux Mint, Pop!_OS, elementary OS, Raspberry Pi OS…",
            channels: [
              fromRelease(release, {
                id: "apt",
                name: "apt repository",
                short: "apt",
                kind: "manager",
                summary: "Updates with the rest of the system.",
                actions: [
                  {
                    type: "command",
                    lines: [
                      "sudo curl -fsSL https://zenoova.github.io/ZePhone/zephone.gpg -o /usr/share/keyrings/zephone.gpg",
                      'echo "deb [signed-by=/usr/share/keyrings/zephone.gpg] https://zenoova.github.io/ZePhone/apt ./" | sudo tee /etc/apt/sources.list.d/zephone.list',
                      "sudo apt update && sudo apt install ze-phone",
                    ],
                  },
                ],
              }),
              fromRelease(release, {
                id: "deb",
                name: "Package (.deb)",
                short: ".deb",
                kind: "direct",
                summary: "Install it once, without the repository.",
                actions: [direct(release, "x86_64 (.deb)", /_amd64\.deb$/), direct(release, "arm64 (.deb)", /_arm64\.deb$/)],
              }),
            ],
          },
          {
            id: "fedora",
            label: "Fedora, RHEL, openSUSE and derivatives",
            description: "Rocky Linux, AlmaLinux, CentOS Stream, Nobara…",
            channels: [
              fromRelease(release, {
                id: "dnf",
                name: "dnf repository",
                short: "dnf",
                kind: "manager",
                summary: "Updates with the rest of the system.",
                actions: [{ type: "command", lines: ["sudo curl -fsSL https://zenoova.github.io/ZePhone/zephone.repo -o /etc/yum.repos.d/zephone.repo", "sudo dnf install ze-phone"] }],
              }),
              fromRelease(release, {
                id: "rpm",
                name: "Package (.rpm)",
                short: ".rpm",
                kind: "direct",
                summary: "Install it once, without the repository.",
                actions: [direct(release, "x86_64 (.rpm)", /\.x86_64\.rpm$/), direct(release, "aarch64 (.rpm)", /\.aarch64\.rpm$/)],
              }),
            ],
          },
          {
            id: "arch",
            label: "Arch Linux, Manjaro and derivatives",
            description: "EndeavourOS, Garuda, CachyOS… (x86_64)",
            channels: [
              { id: "aur", name: "AUR", kind: "manager", summary: "The `zephone-bin` package of the Arch User Repository.", state: "soon", actions: [{ type: "command", lines: ["yay -S zephone-bin"] }] },
              fromRelease(release, {
                id: "pacman",
                name: "pacman repository",
                short: "pacman",
                kind: "manager",
                summary: "Our own signed repository, for `pacman -Syu`.",
                actions: [
                  {
                    type: "command",
                    lines: [
                      "curl -fsSL https://zenoova.github.io/ZePhone/zephone.asc | sudo pacman-key --add -",
                      "sudo pacman-key --lsign-key DD585D98B36BF3D081DFC775F5A2444E9D273B53",
                      "printf '[zephone]\\nSigLevel = Required DatabaseRequired\\nServer = https://zenoova.github.io/ZePhone/pacman/$arch\\n' | sudo tee -a /etc/pacman.conf",
                      "sudo pacman -Sy zephone",
                    ],
                  },
                ],
              }),
            ],
          },
          {
            id: "any",
            label: "Any other distribution",
            description: "Alpine, NixOS, Void, Gentoo, or anything with snap or a recent glibc.",
            channels: [
              { id: "snap", name: "Snap", kind: "manager", summary: "Ubuntu App Center, and any system with snapd.", state: "soon", actions: [{ type: "command", lines: ["sudo snap install zephone"] }] },
              fromRelease(release, {
                id: "appimage",
                name: "AppImage",
                kind: "direct",
                summary: "One file, no installation: make it executable and run it.",
                actions: [
                  direct(release, "x86_64 (.AppImage)", /_amd64\.AppImage$/),
                  direct(release, "aarch64 (.AppImage)", /_aarch64\.AppImage$/),
                  { type: "command", label: "Then", lines: ["chmod +x ZePhone_*.AppImage", "./ZePhone_*.AppImage"] },
                ],
              }),
            ],
          },
        ],
      };
    case "ios":
      return {
        platform,
        title: "ZePhone for iPhone and iPad",
        intro: "iOS 17 or later. The App Store keeps it up to date.",
        groups: [{ id: "ios", label: "Install on iPhone and iPad", channels: [store("app-store", "App Store", "The native tab bar, in Liquid Glass.", stores.appStore, "Open the App Store")] }],
      };
    case "android":
      return {
        platform,
        title: "ZePhone for Android",
        intro: "Android 8 or later. Use a store, or the APK.",
        groups: [
          {
            id: "android",
            label: "Install on Android",
            channels: [
              store("google-play", "Google Play", "Updates by Google Play.", stores.googlePlay, "Open Google Play"),
              store("galaxy-store", "Samsung Galaxy Store", "For Samsung Galaxy phones and tablets.", stores.galaxyStore, "Open the Galaxy Store"),
              store("aptoide", "Aptoide", "An independent store, with no Google account needed.", stores.aptoide, "Open Aptoide"),
              fromRelease(release, {
                id: "apk",
                name: "APK",
                kind: "direct",
                summary: "Signed with the key of the Play listing.",
                actions: [direct(release, "Download the APK", /_android\.apk$/)],
                note: "Android asks you to allow installs from your browser or file manager the first time.",
              }),
            ],
          },
        ],
      };
    case "huawei":
      return {
        platform,
        title: "ZePhone for Huawei",
        intro: "HarmonyOS and EMUI phones, with no Google services needed.",
        groups: [
          {
            id: "huawei",
            label: "Install on a Huawei phone",
            channels: [
              store("app-gallery", "Huawei AppGallery", "The store of your phone.", stores.appGallery, "Open AppGallery"),
              fromRelease(release, {
                id: "apk",
                name: "APK",
                kind: "direct",
                summary: "Works without Google services.",
                actions: [direct(release, "Download the APK", /_android\.apk$/)],
                note: "Android asks you to allow installs from your browser or file manager the first time.",
              }),
            ],
          },
        ],
      };
  }
}

/** Every platform page, for the picker of the download section: the links of the direct downloads come from the assets of the release. */
export function allPlatformPages(release: Release | undefined): Record<Platform, PlatformPage> {
  return Object.fromEntries(platforms.map((platform) => [platform, platformPage(platform, release)])) as Record<Platform, PlatformPage>;
}

export const releasesPage = releases;
