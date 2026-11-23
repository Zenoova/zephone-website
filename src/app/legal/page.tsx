import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { publisher } from "@/lib/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Legal notice", description: "Who publishes this website and the ZePhone application." };

export default function LegalNotice() {
  const rows: [string, string | undefined][] = [
    ["Publisher", `${publisher.name}, the business of ${publisher.owner}`],
    ["Publication director", publisher.owner],
    ["Address", publisher.address],
    ["Registration", publisher.registration],
    ["VAT number", publisher.vat],
    ["Contact", publisher.email],
    ["Host of the website", publisher.host ? [publisher.host.name, publisher.host.address, publisher.host.website].filter(Boolean).join(", ") : undefined],
  ];
  return (
    <DocumentPage updated="November 23, 2026">
      <h1 className="mb-6 font-serif text-4xl tracking-tight sm:text-5xl">Legal notice</h1>
      <p className="my-4 leading-relaxed text-foreground/80">
        This website, <a className="text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-foreground" href={site.url}>{site.url.replace("https://", "")}</a>, and the ZePhone application are published by {publisher.name}.
      </p>
      <dl className="my-8 divide-y divide-line overflow-hidden rounded-xl border border-line">
        {rows
          .filter((row): row is [string, string] => Boolean(row[1]))
          .map(([term, value]) => (
            <div key={term} className="grid gap-1 px-4 py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-4">
              <dt className="text-sm text-muted-foreground">{term}</dt>
              <dd className="text-foreground/90">{value}</dd>
            </div>
          ))}
      </dl>
      <h2 className="mt-12 mb-4 text-2xl font-medium tracking-tight">Intellectual property</h2>
      <p className="my-4 leading-relaxed text-foreground/80">
        The name ZePhone, its logo and the pictures of this website belong to {publisher.name}. The source code of the application is published on GitHub, and the open-source
        components it uses keep their own licences (see the open-source licences page). The names and marks of the stores and platforms belong to their owners.
      </p>
      <h2 className="mt-12 mb-4 text-2xl font-medium tracking-tight">Personal data</h2>
      <p className="my-4 leading-relaxed text-foreground/80">What the application and this website do with your information is described in the privacy policy.</p>
    </DocumentPage>
  );
}
