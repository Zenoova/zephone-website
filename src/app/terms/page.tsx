import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { Markdown } from "@/components/site/markdown";
import { readContent } from "@/lib/content";

export const metadata: Metadata = { title: "Terms of use", description: "The terms of use of ZePhone and of this website." };

export default async function Page() {
  return (
    <DocumentPage updated="November 23, 2026">
      <Markdown>{await readContent("terms")}</Markdown>
    </DocumentPage>
  );
}
