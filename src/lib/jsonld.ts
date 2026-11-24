import { platformNames, type Platform } from "@/lib/device";
import type { PageInfo } from "@/lib/pages";
import { site } from "@/lib/site";

// The structured data (JSON-LD, schema.org) of the site. The nodes have stable `@id`s, so that the page, the website, the application and
// the company refer to each other, and a search engine reads them as one graph.

export type JsonLdNode = Record<string, unknown>;

const abs = (path: string) => new URL(path, site.url).toString();

export const ids = {
  organization: `${site.company.url}/#organization`,
  website: `${site.url}/#website`,
  software: `${site.url}/#software`,
};

/** The facts about the application that the structured data repeats: they are the ones of the landing page. */
const featureList = [
  "Several SIP accounts registered at the same time",
  "UDP, TCP or TLS transport per account, with SRTP encryption",
  "Opus and G.711 codecs",
  "Local contacts, LDAP, Active Directory and Microsoft 365 directories",
  "Call statistics in plain words: jitter, round trip and a diagnosis",
  "Recordings that stay on the device",
];

const screenshots = ["/shots/mac-dialer.webp", "/shots/mac-directory.webp", "/shots/call-active.webp", "/shots/ios-dialer.webp"];

export const organization: JsonLdNode = {
  "@type": "Organization",
  "@id": ids.organization,
  name: site.company.name,
  url: site.company.url,
  sameAs: ["https://github.com/Zenoova"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, url: abs("/support") },
};

export const website: JsonLdNode = {
  "@type": "WebSite",
  "@id": ids.website,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": ids.organization },
};

/** ZePhone as a software application. `platform` narrows it to the system of a download page. */
export function software({ version, platform }: { version?: string; platform?: Platform } = {}): JsonLdNode {
  return {
    "@type": "SoftwareApplication",
    "@id": ids.software,
    name: site.name,
    description: site.description,
    url: site.url,
    applicationCategory: "CommunicationApplication",
    applicationSubCategory: "SIP softphone",
    operatingSystem: platform ? platformNames[platform] : "macOS, Windows, Linux, iOS, iPadOS, Android",
    ...(version ? { softwareVersion: version } : {}),
    downloadUrl: abs(platform ? `/download/${platform}` : "/download"),
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    featureList,
    screenshot: screenshots.map(abs),
    image: abs("/og/home"),
    sameAs: [site.repoUrl],
    publisher: { "@id": ids.organization },
    author: { "@id": ids.organization },
  };
}

/** The questions of the landing page, as the FAQ rich result wants them. */
export function faqPage(items: ReadonlyArray<{ title: string; content: string }>): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.title, acceptedAnswer: { "@type": "Answer", text: item.content } })),
  };
}

/** Home > page. */
export function breadcrumb(info: PageInfo, parent?: PageInfo): JsonLdNode {
  const trail = [{ name: site.name, path: "/" }, ...(parent ? [{ name: parent.title, path: parent.path }] : []), { name: info.title, path: info.path }];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(info.path)}#breadcrumb`,
    itemListElement: trail.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: abs(step.path) })),
  };
}

/** A page of the site: its type, its breadcrumb, and what it is about. */
export function webPage(info: PageInfo, { type = "WebPage", parent, about }: { type?: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage"; parent?: PageInfo; about?: boolean } = {}): JsonLdNode[] {
  return [
    {
      "@type": type,
      "@id": `${abs(info.path)}#webpage`,
      url: abs(info.path),
      name: info.path === "/" ? info.title : `${info.title} · ${site.name}`,
      description: info.description,
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      publisher: { "@id": ids.organization },
      breadcrumb: { "@id": `${abs(info.path)}#breadcrumb` },
      primaryImageOfPage: { "@type": "ImageObject", url: abs(`/og/${info.slug}`), width: 1200, height: 630 },
      ...(about ? { about: { "@id": ids.software } } : {}),
    },
    breadcrumb(info, parent),
  ];
}
