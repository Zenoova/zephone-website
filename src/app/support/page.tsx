import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { Markdown } from "@/components/site/markdown";
import { readContent } from "@/lib/content";
import { pages, pageMetadata } from "@/lib/pages";

export const metadata: Metadata = pageMetadata(pages.support);

export default async function Page() {
  return (
    <DocumentPage page={pages.support} type="ContactPage" updated="November 23, 2026">
      <Markdown>{await readContent("support")}</Markdown>
    </DocumentPage>
  );
}
