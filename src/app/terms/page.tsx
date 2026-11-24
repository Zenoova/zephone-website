import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { Markdown } from "@/components/site/markdown";
import { readContent } from "@/lib/content";
import { pages, pageMetadata } from "@/lib/pages";

export const metadata: Metadata = pageMetadata(pages.terms);

export default async function Page() {
  return (
    <DocumentPage page={pages.terms} updated="November 23, 2026">
      <Markdown>{await readContent("terms")}</Markdown>
    </DocumentPage>
  );
}
