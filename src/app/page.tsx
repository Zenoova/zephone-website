import type { Metadata } from "next";

import { Bento, Stats } from "@/components/landing/bento";
import { Cta } from "@/components/landing/cta";
import { Everywhere } from "@/components/landing/everywhere";
import { Faq, faqItems } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { PrivateByDesign } from "@/components/landing/private";
import { Servers } from "@/components/landing/servers";
import { JsonLd } from "@/components/site/json-ld";
import { faqPage, software, webPage } from "@/lib/jsonld";
import { getReleases } from "@/lib/github";
import { pageMetadata, pages } from "@/lib/pages";

export const metadata: Metadata = pageMetadata(pages.home);

export default async function Home() {
  const releases = await getReleases();
  const release = releases.find((r) => !r.prerelease) ?? releases[0];
  return (
    <>
      <JsonLd nodes={[...webPage(pages.home, { about: true }), software({ version: release?.tag.replace(/^v/, "") }), faqPage(faqItems)]} />
      <Hero />
      <Servers />
      <Features />
      <Bento />
      <Everywhere />
      <PrivateByDesign />
      <Stats />
      <Faq />
      <Cta />
    </>
  );
}
