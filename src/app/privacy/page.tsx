import type { Metadata } from "next";

import { DocumentPage } from "@/components/site/document-page";
import { Markdown } from "@/components/site/markdown";
import { readContent } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy policy", description: "What ZePhone and this website do with your information: your calls stay between you and your SIP server." };

export default async function Page() {
  return (
    <DocumentPage updated="November 23, 2026">
      <Markdown>{await readContent("privacy")}</Markdown>
    </DocumentPage>
  );
}
