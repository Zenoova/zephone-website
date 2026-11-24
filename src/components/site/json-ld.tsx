import type { JsonLdNode } from "@/lib/jsonld";

/** Structured data for the search engines: the nodes are joined into one `@graph`. `<` is escaped so that no text can close the script. */
export function JsonLd({ nodes }: { nodes: JsonLdNode[] }) {
  const data = { "@context": "https://schema.org", "@graph": nodes };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
