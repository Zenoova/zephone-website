import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { Markdown } from "@/components/site/markdown";
import { readContent } from "@/lib/content";

export const metadata: Metadata = { title: "Support", description: "Set up a SIP account in ZePhone, fix common problems, and reach us." };

export default async function Page() {
  return (
    <DocumentPage updated="November 23, 2026">
      <Markdown>{await readContent("support")}</Markdown>
    </DocumentPage>
  );
}
