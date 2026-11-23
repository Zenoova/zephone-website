import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { Markdown } from "@/components/site/markdown";
import { readContent } from "@/lib/content";

export const metadata: Metadata = { title: "Open-source licences", description: "The open-source components ZePhone is built on, and their licences." };

export default async function Page() {
  return (
    <DocumentPage>
      <Markdown>{await readContent("licenses")}</Markdown>
    </DocumentPage>
  );
}
