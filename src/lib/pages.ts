import type { Metadata } from "next";

import { platformNames, platforms, type Platform } from "@/lib/device";
import { site } from "@/lib/site";

/** The card of a page (its Open Graph image): which block of `components/og` draws it, and what it says. */
export type OgCard = { kind: "home" | "simple" | "changelog" | "doc"; label?: string; title: string; description: string };

/** What a page says about itself to the search engines and to the social networks. One place, so that the title, the description, the card and the sitemap agree. */
export type PageInfo = { slug: string; path: string; title: string; description: string; card: OgCard };

export const pages = {
  home: {
    slug: "home",
    path: "/",
    title: `${site.name}: a SIP softphone for every device`,
    description: site.description,
    card: { kind: "home", title: site.name, description: site.tagline },
  },
  download: {
    slug: "download",
    path: "/download",
    title: "Download",
    description: "Download ZePhone for macOS, Windows, Linux, iPhone, iPad, Android and Huawei.",
    card: { kind: "simple", label: "Download", title: "ZePhone on every device", description: "macOS, Windows, Linux, iPhone, iPad, Android and Huawei: stores, package managers and direct downloads." },
  },
  changelog: {
    slug: "changelog",
    path: "/changelog",
    title: "Changelog",
    description: "What changed in each version of ZePhone.",
    card: { kind: "changelog", title: "Changelog", description: "What changed in each version of ZePhone." },
  },
  support: {
    slug: "support",
    path: "/support",
    title: "Support",
    description: "Set up a SIP account in ZePhone, fix common problems, and reach us.",
    card: { kind: "doc", title: "Support", description: "Set up a SIP account, fix the usual problems, and reach us." },
  },
  privacy: {
    slug: "privacy",
    path: "/privacy",
    title: "Privacy policy",
    description: "What ZePhone and this website do with your information: your calls stay between you and your SIP server.",
    card: { kind: "doc", title: "Privacy policy", description: "Your calls stay between you and your SIP server." },
  },
  terms: {
    slug: "terms",
    path: "/terms",
    title: "Terms of use",
    description: "The terms of use of ZePhone and of this website.",
    card: { kind: "doc", title: "Terms of use", description: "The terms of use of ZePhone and of this website." },
  },
  legal: {
    slug: "legal",
    path: "/legal",
    title: "Legal notice",
    description: "Who publishes this website and the ZePhone application.",
    card: { kind: "doc", title: "Legal notice", description: "Who publishes this website and the ZePhone application." },
  },
  licenses: {
    slug: "licenses",
    path: "/licenses",
    title: "Open-source licences",
    description: "The open-source components ZePhone is built on, and their licences.",
    card: { kind: "doc", title: "Open-source licences", description: "The open-source components ZePhone is built on, and their licences." },
  },
} as const satisfies Record<string, PageInfo>;

export type PageKey = keyof typeof pages;

/** The download page of a platform. */
export function platformPageInfo(platform: Platform): PageInfo {
  const name = platformNames[platform];
  return {
    slug: `download-${platform}`,
    path: `/download/${platform}`,
    title: `Download for ${name}`,
    description: `Every way to install ZePhone on ${name}, with the commands to run.`,
    card: { kind: "simple", label: "Download", title: `ZePhone for ${name}`, description: `Every way to install ZePhone on ${name}: stores, package managers and direct downloads.` },
  };
}

const all: PageInfo[] = [...Object.values<PageInfo>(pages), ...platforms.map(platformPageInfo)];

/** Every page of the site: the sitemap lists them, and each one has a card at `/og/<slug>.png`. */
export const allPages = all;

export const ogSlugs = all.map((p) => p.slug);

export const ogPage = (slug: string): PageInfo | undefined => all.find((p) => p.slug === slug);

/** The card of a page. It is a file with an extension, so that a static host serves it as a picture. */
export const ogImage = (slug: string) => `/og/${slug}.png`;

/** The public address of a path. Pages end with a slash, as the static files are served; files do not. */
export function address(path: string): string {
  const isPage = path !== "/" && !path.includes(".");
  return new URL(isPage ? `${path}/` : path, site.url).toString();
}

/** The size of the cards. */
export const ogSize = { width: 1200, height: 630 } as const;

/** The metadata of a page: title, description, canonical URL, and the Open Graph and Twitter cards. */
export function pageMetadata(info: PageInfo): Metadata {
  const isHome = info.path === "/";
  const full = isHome ? info.title : `${info.title} · ${site.name}`;
  const alt = info.card.kind === "home" ? `${site.name}: ${info.card.description}` : info.card.title.includes(site.name) ? info.card.title : `${info.card.title} · ${site.name}`;
  const image = { url: ogImage(info.slug), ...ogSize, alt };
  return {
    title: isHome ? { absolute: info.title } : info.title,
    description: info.description,
    alternates: { canonical: info.path },
    openGraph: { type: "website", siteName: site.name, locale: "en_US", url: info.path, title: full, description: info.description, images: [image] },
    twitter: { card: "summary_large_image", title: full, description: info.description, images: [{ url: image.url, alt: image.alt }] },
  };
}
